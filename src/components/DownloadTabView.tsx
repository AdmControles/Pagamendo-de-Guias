import { useMemo, useState } from 'react';
import { AlertCircle, Check, Copy, Download, RefreshCw, Search } from 'lucide-react';
import type {
  ConsultaGuiaResponse,
  ConsultaMunicipioResponse,
  LancamentoItem,
} from '../types/tributos.ts';
import { formatBRL, formatCpfCnpj, formatDateBR } from '../utils/formatters.ts';

interface DownloadTabViewProps {
  data: ConsultaGuiaResponse | null;
  liveMunicipios?: Record<string, ConsultaMunicipioResponse | undefined>;
  loading: boolean;
  error: string | null;
  globalSearch: string;
  onRefresh: () => void;
}

type CategoriaFiltro = 'TODAS' | 'IPTU' | 'TAXAS';

interface StandardizedRow {
  rowKey: string;
  cidade: string;
  uf: string;
  categoria: 'IPTU' | 'Taxas';
  tributo: string;
  descricao: string;
  inscricao: string;
  cib: string;
  matricula: string;
  contribuinte: string;
  cpfCnpj: string;
  endereco: string;
  exercicio: number;
  parcela: string;
  vencimentoIso: string;
  vencimentoBr: string;
  valorLancado: number;
  descontoPercentual: number;
  valorDesconto: number;
  encargosAtraso: number;
  valorFinal: number;
  situacao: string;
}

function toStandardizedRow(
  item: LancamentoItem,
  categoria: 'IPTU' | 'Taxas',
  data: ConsultaGuiaResponse,
): StandardizedRow {
  return {
    rowKey: `${data.imovel.inscricaoImobiliariaFormatada}-${item.id}`,
    cidade: 'Florianópolis',
    uf: 'SC',
    categoria,
    tributo: item.abreviatura,
    descricao: item.descricaoCredito,
    inscricao: data.imovel.inscricaoImobiliariaFormatada,
    cib: data.imovel.cib || '—',
    matricula: data.imovel.matricula || '—',
    contribuinte: data.imovel.nomeContribuinte || '—',
    cpfCnpj: formatCpfCnpj(data.imovel.cpfCnpjContribuinte),
    endereco: data.imovel.enderecoFormatado.replace(/\s+/g, ' ').trim() || '—',
    exercicio: item.ano,
    parcela: item.parcela,
    vencimentoIso: item.dataVencimento,
    vencimentoBr: formatDateBR(item.dataVencimento),
    valorLancado: item.valorLancado,
    descontoPercentual: item.descontoPercentual ?? 0,
    valorDesconto: item.valorDesconto,
    encargosAtraso: 0,
    valorFinal: item.valorFinal,
    situacao: item.statusVencimento === 'VENCIDO' ? 'Vencida' : 'A vencer',
  };
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (str.includes(';') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatDecimalBR(value: number): string {
  return value.toFixed(2).replace('.', ',');
}

function buildCsvContent(rows: StandardizedRow[]): string {
  const headers = [
    'Cidade',
    'UF',
    'Categoria',
    'Tributo',
    'Descricao',
    'Inscricao_Imobiliaria',
    'CIB',
    'Matricula',
    'Contribuinte',
    'CPF_CNPJ',
    'Endereco',
    'Exercicio',
    'Parcela',
    'Vencimento',
    'Valor_Original',
    'Desconto_Percentual',
    'Valor_Desconto',
    'Multa_Juros_Atraso',
    'Valor_Guia',
    'Situacao',
  ];

  const lines = [
    headers.join(';'),
    ...rows.map((r) =>
      [
        r.cidade,
        r.uf,
        r.categoria,
        r.tributo,
        r.descricao,
        r.inscricao,
        r.cib,
        r.matricula,
        r.contribuinte,
        r.cpfCnpj,
        r.endereco,
        r.exercicio,
        r.parcela,
        r.vencimentoBr,
        formatDecimalBR(r.valorLancado),
        r.descontoPercentual > 0 ? `${String(r.descontoPercentual).replace('.', ',')}%` : '0%',
        formatDecimalBR(r.valorDesconto),
        formatDecimalBR(r.encargosAtraso),
        formatDecimalBR(r.valorFinal),
        r.situacao,
      ]
        .map(escapeCsvCell)
        .join(';'),
    ),
  ];

  // BOM UTF-8 para abertura correta de acentos no Excel em pt-BR
  return `\uFEFF${lines.join('\r\n')}`;
}

export function DownloadTabView({
  data,
  liveMunicipios = {},
  loading,
  error,
  globalSearch,
  onRefresh,
}: DownloadTabViewProps) {
  const [categoriaFiltro, setCategoriaFiltro] = useState<CategoriaFiltro>('TODAS');
  const [localSearch, setLocalSearch] = useState('');
  const [copiedCsv, setCopiedCsv] = useState(false);

  const allRows = useMemo<StandardizedRow[]>(() => {
    const list: StandardizedRow[] = [];
    if (data) {
      if (data.guiaIptu) {
        list.push(toStandardizedRow(data.guiaIptu, 'IPTU', data));
      }
      if (data.guiaTcrs) {
        list.push(toStandardizedRow(data.guiaTcrs, 'Taxas', data));
      }
    }
    for (const [cityId, res] of Object.entries(liveMunicipios)) {
      if (!res || res.status !== 'COM_GUIAS' || res.guias.length === 0) continue;
      const [cidadePart, ufPart] = res.cityNomeUf.split('/');
      for (let i = 0; i < res.guias.length; i++) {
        const g = res.guias[i];
        const descTotal = g.valorDesconto ?? 0;
        const lancado = g.valorLancado ?? g.valor;
        const pctDesc =
          lancado > 0 && descTotal > 0 ? Math.round((descTotal / lancado) * 1000) / 10 : 0;
        list.push({
          rowKey: `${cityId}-${g.cadastro || res.cadastroRetornado || 'cad'}-${g.guiaRecolhimento || i}-${i}`,
          cidade: cidadePart || res.cityNomeUf,
          uf: ufPart || '—',
          categoria: g.categoria || (/\biptu\b/i.test(g.tributo) ? 'IPTU' : 'Taxas'),
          tributo: g.tributo,
          descricao: g.descricao || g.tributo,
          inscricao: g.cadastro || res.cadastroRetornado || res.identificadorConsultado,
          cib: '—',
          matricula: '—',
          contribuinte: g.contribuinte || res.contribuinte || '—',
          cpfCnpj: g.cpfCnpj || '—',
          endereco: (g.endereco || res.endereco || '—').replace(/\s+/g, ' ').trim(),
          exercicio: g.exercicio ?? new Date().getFullYear(),
          parcela: g.parcela,
          vencimentoIso: g.vencimentoIso || '',
          vencimentoBr: g.vencimento,
          valorLancado: lancado,
          descontoPercentual: pctDesc,
          valorDesconto: descTotal,
          encargosAtraso: Math.max(0, g.jurosMultaCorrecao ?? 0),
          valorFinal: g.valor,
          situacao: g.situacao,
        });
      }
    }
    return list;
  }, [data, liveMunicipios]);

  const filteredRows = useMemo(() => {
    const query = (localSearch || globalSearch).trim().toLowerCase();
    return allRows.filter((row) => {
      if (categoriaFiltro === 'IPTU' && row.categoria !== 'IPTU') return false;
      if (categoriaFiltro === 'TAXAS' && row.categoria !== 'Taxas') return false;
      if (query) {
        const text =
          `${row.cidade} ${row.categoria} ${row.tributo} ${row.descricao} ${row.inscricao} ${row.cib} ${row.contribuinte} ${row.endereco} ${row.parcela} ${row.vencimentoBr}`.toLowerCase();
        if (!text.includes(query)) return false;
      }
      return true;
    });
  }, [allRows, categoriaFiltro, localSearch, globalSearch]);

  function handleDownloadCsv() {
    if (filteredRows.length === 0) return;
    const csv = buildCsvContent(filteredRows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const suffix =
      categoriaFiltro === 'IPTU' ? 'iptu' : categoriaFiltro === 'TAXAS' ? 'taxas' : 'todas-guias';
    link.href = url;
    link.download = `guias-padronizadas-${suffix}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  async function handleCopyCsv() {
    if (filteredRows.length === 0) return;
    try {
      const csv = buildCsvContent(filteredRows).replace(/^\uFEFF/, '');
      await navigator.clipboard.writeText(csv);
      setCopiedCsv(true);
      setTimeout(() => setCopiedCsv(false), 1800);
    } catch {
      // Clipboard blocked in restricted frames
    }
  }

  return (
    <div className="portal-scroll-panel h-full overflow-y-auto p-5 sm:p-8">
      <div className="mx-auto max-w-[1280px] space-y-5">
        {/* Cabeçalho */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 lg:flex-row lg:items-end">
          <div className="space-y-1">
            <p className="text-[12px] text-[var(--muted)]">
              Estrutura padronizada · Uma linha por guia (IPTU e Taxas separados)
            </p>
            <h1 className="text-[22px] font-semibold tracking-tight text-[var(--text)]">
              Download de Guias
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[12px] font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[var(--muted)] ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Atualizando...' : 'Atualizar dados'}</span>
            </button>

            <button
              type="button"
              onClick={() => void handleCopyCsv()}
              disabled={filteredRows.length === 0 || loading}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[12px] font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {copiedCsv ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--emerald)]" />
                  <span>Tabela copiada</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[var(--muted)]" />
                  <span>Copiar CSV</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadCsv}
              disabled={filteredRows.length === 0 || loading}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Baixar CSV ({filteredRows.length})</span>
            </button>
          </div>
        </div>

        {/* Barra de filtros (Todas / IPTU / Taxas + busca) */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filtrar por tipo de guia"
              className="inline-flex items-center gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5"
            >
              {(
                [
                  { id: 'TODAS', label: 'Todas (IPTU + Taxas)' },
                  { id: 'IPTU', label: 'Somente IPTU' },
                  { id: 'TAXAS', label: 'Somente Taxas' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoriaFiltro(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    categoriaFiltro === tab.id
                      ? 'bg-[var(--blue-bg)] text-[var(--blue)]'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="font-mono text-[12px] tabular-nums text-[var(--muted)]">
              {filteredRows.length} {filteredRows.length === 1 ? 'linha' : 'linhas'}
            </span>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Filtrar colunas..."
              aria-label="Filtrar tabela padronizada"
              className="h-8 w-full rounded-[7px] border border-[var(--border)] bg-[var(--surface)] pl-8 pr-3 text-[12px] text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--blue)] focus:outline-none sm:w-56"
            />
          </div>
        </div>

        {/* Erro */}
        {error && (
          <div
            role="alert"
            className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]" />
              <div className="space-y-0.5">
                <p className="text-[13px] font-medium text-[var(--text)]">
                  Não foi possível carregar as guias para download
                </p>
                <p className="text-[12px] text-[var(--muted)]">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRefresh}
              className="h-8 rounded-md border border-[var(--border)] bg-[var(--surface-raised)] px-3 text-[12px] text-[var(--text)] hover:bg-[var(--surface-hover)] whitespace-nowrap shrink-0"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="animate-pulse space-y-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-9 rounded bg-[var(--surface-raised)]" />
              ))}
            </div>
          </div>
        )}

        {/* Tabela padronizada única (1 linha por guia, sem somar IPTU + Taxas) */}
        {!loading && !error && (
          <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
            {filteredRows.length === 0 ? (
              <div className="px-6 py-10 text-center text-[13px] text-[var(--muted)]">
                Nenhuma guia disponível para os filtros selecionados.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[12px]">
                  <thead>
                    <tr className="bg-[var(--table-head)] text-[11px] font-semibold tracking-[0.03em] text-white uppercase">
                      <th className="px-3.5 py-2.5 whitespace-nowrap">Cidade</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Categoria</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Tributo</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Descrição</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Inscrição</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">CIB</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Matrícula</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Contribuinte</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">CPF / CNPJ</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Endereço</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Exercício</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Parcela</th>
                      <th className="px-3 py-2.5 whitespace-nowrap">Vencimento</th>
                      <th className="px-3 py-2.5 text-right whitespace-nowrap">Original</th>
                      <th className="px-3 py-2.5 text-right whitespace-nowrap">Desconto</th>
                      <th className="px-3 py-2.5 text-right whitespace-nowrap">Multa / Juros</th>
                      <th className="px-3.5 py-2.5 text-right whitespace-nowrap">Valor da Guia</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {filteredRows.map((row) => (
                      <tr
                        key={row.rowKey}
                        className="transition-colors hover:bg-[var(--surface-hover)]"
                      >
                        <td className="px-3.5 py-3 font-medium text-[var(--text)] whitespace-nowrap">
                          {row.cidade} · {row.uf}
                        </td>
                        <td className="px-3 py-3 text-[var(--text)] whitespace-nowrap">
                          {row.categoria}
                        </td>
                        <td className="px-3 py-3 font-medium text-[var(--blue)] whitespace-nowrap">
                          {row.tributo}
                        </td>
                        <td className="px-3 py-3 text-[var(--muted)] whitespace-nowrap">
                          {row.descricao}
                        </td>
                        <td className="px-3 py-3 font-mono tabular-nums text-[var(--text)] whitespace-nowrap">
                          {row.inscricao}
                        </td>
                        <td className="px-3 py-3 font-mono text-[var(--muted)] whitespace-nowrap">
                          {row.cib}
                        </td>
                        <td className="px-3 py-3 font-mono tabular-nums text-[var(--muted)] whitespace-nowrap">
                          {row.matricula}
                        </td>
                        <td className="px-3 py-3 text-[var(--text)] whitespace-nowrap">
                          {row.contribuinte}
                        </td>
                        <td className="px-3 py-3 font-mono tabular-nums text-[var(--muted)] whitespace-nowrap">
                          {row.cpfCnpj}
                        </td>
                        <td
                          title={row.endereco}
                          className="max-w-[260px] truncate px-3 py-3 text-[var(--muted)]"
                        >
                          {row.endereco}
                        </td>
                        <td className="px-3 py-3 font-mono tabular-nums text-[var(--muted)] whitespace-nowrap">
                          {row.exercicio}
                        </td>
                        <td className="px-3 py-3 text-[var(--text)] whitespace-nowrap">
                          {row.parcela}
                        </td>
                        <td className="px-3 py-3 font-mono tabular-nums text-[var(--text)] whitespace-nowrap">
                          {row.vencimentoBr}
                        </td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums text-[var(--muted)] whitespace-nowrap">
                          {formatBRL(row.valorLancado)}
                        </td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums text-[var(--emerald)] whitespace-nowrap">
                          {row.valorDesconto > 0
                            ? `- ${formatBRL(row.valorDesconto)} (${row.descontoPercentual}%)`
                            : '—'}
                        </td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums text-[var(--orange)] whitespace-nowrap">
                          {row.encargosAtraso > 0 ? `+ ${formatBRL(row.encargosAtraso)}` : '—'}
                        </td>
                        <td className="px-3.5 py-3 text-right font-mono font-semibold tabular-nums text-[var(--text)] whitespace-nowrap">
                          {formatBRL(row.valorFinal)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Nota de validação do esquema unificado */}
        <p className="text-[12px] leading-relaxed text-[var(--muted)]">
          IPTU e Taxas compartilham exatamente as mesmas 17 colunas descritivas e financeiras
          nesta tabela padronizada (incluindo Valor Original, Desconto e Multa/Juros por atraso),
          mantendo cada guia em uma linha separada.
        </p>
      </div>
    </div>
  );
}

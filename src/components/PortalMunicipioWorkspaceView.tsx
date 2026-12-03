import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileX2,
  RefreshCw,
  Search,
} from 'lucide-react';
import type { CityEntry } from '../data/cities.ts';
import { getCityBlockerReason } from '../data/consultasFalhas.ts';
import type { ConsultaMunicipioResponse } from '../types/tributos.ts';
import { formatBRL } from '../utils/formatters.ts';

interface PortalMunicipioWorkspaceViewProps {
  city: CityEntry;
  liveData: ConsultaMunicipioResponse | null;
  loading: boolean;
  error: string | null;
  onConsultar: (identificador: string) => void;
}

export function PortalMunicipioWorkspaceView({
  city,
  liveData,
  loading,
  error,
  onConsultar,
}: PortalMunicipioWorkspaceViewProps) {
  const defaultIdent =
    city.connectorId === 'gaurama'
      ? city.titulares[0]?.documento || city.inscricaoPadrao || ''
      : city.inscricaoPadrao || city.titulares[0]?.documento || '';

  const [identInput, setIdentInput] = useState(defaultIdent);
  const blocker = getCityBlockerReason(city);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!identInput.trim()) return;
    onConsultar(identInput.trim());
  }

  return (
    <div className="h-full overflow-y-auto p-5 sm:p-8">
      <div className="mx-auto max-w-[960px] space-y-5">
        {/* Cabeçalho */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <p className="text-[12px] text-[var(--muted)]">
              {city.uf} ·{' '}
              {city.connectorId
                ? 'Conector ao vivo integrado ao portal municipal'
                : 'Portal municipal sem acesso automático'}
            </p>
            <h1 className="text-[22px] font-semibold tracking-tight text-[var(--text)]">
              {city.nome}/{city.uf}
            </h1>
            {liveData?.contribuinte && (
              <p className="text-[13px] text-[var(--muted)]">
                Contribuinte:{' '}
                <span className="font-medium text-[var(--text)]">{liveData.contribuinte}</span>
              </p>
            )}
          </div>

          {city.connectorId && (
            <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row sm:items-end">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="municipio-identificador"
                  className="text-[11px] font-medium text-[var(--muted)]"
                >
                  {city.connectorId === 'gaurama'
                    ? 'CNPJ / CPF do Contribuinte'
                    : 'Cadastro Prefeitura ou CNPJ/CPF'}
                </label>
                <input
                  id="municipio-identificador"
                  type="text"
                  value={identInput}
                  onChange={(e) => setIdentInput(e.target.value)}
                  placeholder="Informe cadastro ou CNPJ"
                  className="h-9 w-full rounded-[7px] border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-[13px] tabular-nums text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--blue)] focus:outline-none sm:w-56"
                />
              </div>
              <button
                type="submit"
                disabled={loading || !identInput.trim()}
                className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-raised)] px-3.5 text-[13px] font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                {loading ? (
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-[var(--muted)]" />
                ) : (
                  <Search className="h-3.5 w-3.5 text-[var(--muted)]" />
                )}
                <span>{loading ? 'Consultando...' : 'Consultar'}</span>
              </button>
            </form>
          )}
        </div>

        {/* Estado ao vivo para cidades conectadas */}
        {city.connectorId ? (
          <>
            {error && (
              <div
                role="alert"
                className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <div className="space-y-0.5">
                    <p className="text-[13px] font-medium text-[var(--text)]">
                      Não foi possível consultar {city.nome}/{city.uf}
                    </p>
                    <p className="text-[12px] text-[var(--muted)]">{error}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => identInput.trim() && onConsultar(identInput.trim())}
                  className="h-8 rounded-md border border-[var(--border)] bg-[var(--surface-raised)] px-3 text-[12px] text-[var(--text)] hover:bg-[var(--surface-hover)] whitespace-nowrap shrink-0"
                >
                  Tentar novamente
                </button>
              </div>
            )}

            {loading && !liveData && (
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="animate-pulse space-y-3">
                  <div className="h-4 w-48 rounded bg-[var(--surface-raised)]" />
                  <div className="h-8 w-36 rounded bg-[var(--surface-raised)]" />
                  <div className="h-4 w-full rounded bg-[var(--surface-raised)]" />
                </div>
              </div>
            )}

            {liveData && (
              <section
                aria-label="Retorno ao vivo do portal municipal"
                className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
              >
                <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-3">
                  <div className="space-y-1">
                    <p className="text-[12px] text-[var(--muted)]">Situação no Portal</p>
                    <div className="flex items-center gap-2 pt-0.5">
                      {liveData.status === 'COM_GUIAS' ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--emerald)]" />
                      ) : liveData.status === 'SEM_GUIAS' ? (
                        <FileX2 className="h-4 w-4 shrink-0 text-[var(--muted)]" />
                      ) : (
                        <AlertCircle className="h-4 w-4 shrink-0 text-[var(--orange)]" />
                      )}
                      <p className="text-[16px] font-semibold text-[var(--text)]">
                        {liveData.status === 'COM_GUIAS'
                          ? 'Guias localizadas'
                          : liveData.status === 'SEM_GUIAS'
                            ? 'Sem guias em aberto'
                            : 'Emissão restrita sem login'}
                      </p>
                    </div>
                    <p className="text-[12px] text-[var(--muted)]">{liveData.sistema}</p>
                  </div>

                  <div className="space-y-1 sm:border-l sm:border-[var(--border)] sm:pl-6">
                    <p className="text-[12px] text-[var(--muted)]">Saldo Devido Identificado</p>
                    <p className="font-mono text-[22px] font-medium tabular-nums text-[var(--text)]">
                      {formatBRL(liveData.valorDevidoTotal)}
                    </p>
                    <p className="font-mono text-[12px] tabular-nums text-[var(--muted)]">
                      {liveData.qtdGuias} {liveData.qtdGuias === 1 ? 'guia' : 'guias'}
                    </p>
                  </div>

                  <div className="space-y-1 sm:border-l sm:border-[var(--border)] sm:pl-6">
                    <p className="text-[12px] text-[var(--muted)]">Liberado para Pagamento</p>
                    <p className="font-mono text-[22px] font-medium tabular-nums text-[var(--text)]">
                      {formatBRL(liveData.valorAPagar)}
                    </p>
                    <p className="font-mono text-[12px] tabular-nums text-[var(--muted)]">
                      Consulta: {liveData.identificadorConsultado}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface-raised)]/60 px-6 py-4 sm:flex-row sm:items-center">
                  <div className="space-y-1 text-[12px] text-[var(--muted)]">
                    <p className="text-[var(--text)]">{liveData.mensagemPortal}</p>
                    {liveData.cadastroRetornado && (
                      <p className="font-mono text-[11px] tabular-nums">
                        Cód. Cadastro no portal: {liveData.cadastroRetornado}
                        {liveData.endereco ? ` · ${liveData.endereco}` : ''}
                      </p>
                    )}
                  </div>

                  <a
                    href={liveData.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-[12px] text-[var(--text)] hover:bg-[var(--surface-hover)] whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--muted)]" />
                    <span>Abrir portal oficial</span>
                  </a>
                </div>
              </section>
            )}
          </>
        ) : (
          <section
            aria-label="Motivo de indisponibilidade automática"
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--orange)]" />
              <div className="space-y-1">
                <p className="text-[13px] font-semibold text-[var(--orange)]">
                  Sem acesso — {blocker.motivoCategoria}
                </p>
                <p className="text-[12px] leading-relaxed text-[var(--muted)]">
                  {blocker.motivoDetalhado}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-3 text-[12px] sm:grid-cols-2">
              <div>
                <p className="text-[11px] text-[var(--muted)]">Portal oficial</p>
                <p className="mt-0.5 font-medium text-[var(--text)]">{blocker.portalReferencia}</p>
              </div>
              <div>
                <p className="text-[11px] text-[var(--muted)]">Requisito para liberar</p>
                <p className="mt-0.5 font-medium text-[var(--text)]">
                  {blocker.requisitoParaLiberar}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Imóveis importados da planilha (Nº Cadastro Prefeitura) */}
        {city.imoveis.length > 0 && (
          <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5">
              <h2 className="text-[12px] font-semibold text-[var(--text)]">
                Imóveis e Cadastros da Prefeitura (Planilha)
              </h2>
              <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                {city.imoveis.length}{' '}
                {city.imoveis.length === 1 ? 'imóvel' : 'imóveis'}
              </span>
            </div>

            <div className="max-h-96 overflow-x-auto overflow-y-auto">
              <table className="w-full border-collapse text-left text-[12px]">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface-raised)]/50 text-[11px] font-semibold text-[var(--muted)]">
                    <th className="px-4 py-2 whitespace-nowrap">Nº Cadastro Prefeitura</th>
                    <th className="px-3 py-2 whitespace-nowrap">Nome do Imóvel</th>
                    <th className="px-3 py-2 whitespace-nowrap">Matrícula</th>
                    <th className="px-3 py-2 whitespace-nowrap">Situação na Planilha</th>
                    <th className="px-3 py-2 whitespace-nowrap">Destinação</th>
                    {city.connectorId && city.connectorId !== 'gaurama' && (
                      <th className="px-4 py-2 text-right whitespace-nowrap">Ação</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {city.imoveis.map((im, idx) => (
                    <tr
                      key={`${im.cadastroPrefeitura || 'sem'}-${im.matricula}-${idx}`}
                      className="hover:bg-[var(--surface-hover)]"
                    >
                      <td className="px-4 py-2.5 font-mono font-medium tabular-nums text-[var(--text)] whitespace-nowrap">
                        {im.cadastroPrefeitura || '—'}
                      </td>
                      <td className="max-w-[260px] truncate px-3 py-2.5 text-[var(--text)]" title={im.nomeImovel}>
                        {im.nomeImovel}
                      </td>
                      <td className="px-3 py-2.5 font-mono tabular-nums text-[var(--muted)] whitespace-nowrap">
                        {im.matricula || '—'}
                      </td>
                      <td
                        className={`px-3 py-2.5 whitespace-nowrap ${
                          im.situacao === 'Efetuar Pagamento'
                            ? 'font-medium text-[var(--orange)]'
                            : 'text-[var(--muted)]'
                        }`}
                      >
                        {im.situacao || '—'}
                      </td>
                      <td className="px-3 py-2.5 text-[var(--muted)] whitespace-nowrap">
                        {im.destinacao || '—'}
                      </td>
                      {city.connectorId && city.connectorId !== 'gaurama' && (
                        <td className="px-4 py-2 text-right whitespace-nowrap">
                          {im.cadastroPrefeitura ? (
                            <button
                              type="button"
                              disabled={loading}
                              onClick={() => {
                                setIdentInput(im.cadastroPrefeitura);
                                onConsultar(im.cadastroPrefeitura);
                              }}
                              className="rounded border border-[var(--border)] bg-[var(--surface-raised)] px-2.5 py-1 text-[11px] font-medium text-[var(--blue)] hover:bg-[var(--blue-bg)] disabled:opacity-50"
                            >
                              Consultar
                            </button>
                          ) : (
                            <span className="text-[11px] text-[var(--muted)]">—</span>
                          )}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* CNPJs / CPFs vinculados */}
        {city.titulares.length > 0 && (
          <section className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5">
              <h2 className="text-[12px] font-semibold text-[var(--text)]">
                CNPJs / CPFs e Titulares cadastrados
              </h2>
              <span className="font-mono text-[11px] tabular-nums text-[var(--muted)]">
                {city.titulares.length}{' '}
                {city.titulares.length === 1 ? 'registro' : 'registros'}
              </span>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {city.titulares.map((item, idx) => (
                <div
                  key={`${item.documento}-${idx}`}
                  className="flex flex-col justify-between gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4"
                >
                  <span className="text-[13px] font-medium text-[var(--text)]">
                    {item.titular}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[12px] tabular-nums text-[var(--muted)] whitespace-nowrap">
                      {item.documento}
                    </span>
                    {city.connectorId && (
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => {
                          setIdentInput(item.documento);
                          onConsultar(item.documento);
                        }}
                        className="rounded border border-[var(--border)] bg-[var(--surface-raised)] px-2 py-0.5 text-[11px] font-medium text-[var(--blue)] hover:bg-[var(--blue-bg)] disabled:opacity-50"
                      >
                        Consultar
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

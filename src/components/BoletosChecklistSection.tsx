import { useMemo, useState } from 'react';
import { Check, Copy, Download, ExternalLink, QrCode, RefreshCw } from 'lucide-react';
import { formatBRL } from '../utils/formatters.ts';

export interface BoletoEmissaoResult {
  pdfProxyUrl: string | null;
  fallbackUrl?: string | null;
  linhaDigitavel?: string | null;
  qrCodePix?: string | null;
}

export interface BoletoOptionItem {
  key: string;
  categoria: 'IPTU' | 'Taxas' | 'Unificado';
  titulo: string;
  detalhe: string;
  valor: number;
  filename: string;
  onEmitir: () => Promise<BoletoEmissaoResult>;
}

interface BoletosChecklistSectionProps {
  items: BoletoOptionItem[];
}

async function fetchAndSavePdf(pdfUrl: string, filename: string): Promise<void> {
  const separator = pdfUrl.includes('?') ? '&' : '?';
  const urlWithName = `${pdfUrl}${separator}filename=${encodeURIComponent(filename)}`;
  const response = await fetch(urlWithName);
  if (!response.ok) {
    let message = 'Não foi possível baixar o boleto PDF oficial.';
    try {
      const payload = (await response.json()) as { error?: string };
      if (payload?.error) message = payload.error;
    } catch {
      // Ignore parse errors
    }
    throw new Error(message);
  }

  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 2500);
}

export function BoletosChecklistSection({ items }: BoletosChecklistSectionProps) {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);
  const [batchRunning, setBatchRunning] = useState(false);
  const [batchStatus, setBatchStatus] = useState<{ done: number; total: number } | null>(null);
  const [emittedByKey, setEmittedByKey] = useState<Record<string, BoletoEmissaoResult>>({});
  const [downloadedKeys, setDownloadedKeys] = useState<Record<string, boolean>>({});
  const [errorByKey, setErrorByKey] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const validKeys = useMemo(() => new Set(items.map((item) => item.key)), [items]);
  const activeSelectedKeys = useMemo(
    () => selectedKeys.filter((k) => validKeys.has(k)),
    [selectedKeys, validKeys],
  );

  if (items.length === 0) return null;

  const allSelected = activeSelectedKeys.length === items.length && items.length > 0;

  function toggleOne(key: string) {
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  }

  function toggleAll() {
    if (allSelected) {
      setSelectedKeys([]);
    } else {
      setSelectedKeys(items.map((item) => item.key));
    }
  }

  async function processSingleItem(item: BoletoOptionItem): Promise<void> {
    setErrorByKey((prev) => {
      const next = { ...prev };
      delete next[item.key];
      return next;
    });

    const cached = emittedByKey[item.key];
    const emitted = cached ?? (await item.onEmitir());
    if (!cached) {
      setEmittedByKey((prev) => ({ ...prev, [item.key]: emitted }));
    }

    if (!emitted.pdfProxyUrl) {
      throw new Error('Link direto de PDF indisponível para esta guia no momento.');
    }

    await fetchAndSavePdf(emitted.pdfProxyUrl, item.filename);
    setDownloadedKeys((prev) => ({ ...prev, [item.key]: true }));
  }

  async function handleDownloadOne(item: BoletoOptionItem) {
    if (downloadingKey || batchRunning) return;
    setDownloadingKey(item.key);
    try {
      await processSingleItem(item);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao baixar boleto PDF.';
      setErrorByKey((prev) => ({ ...prev, [item.key]: message }));
    } finally {
      setDownloadingKey(null);
    }
  }

  async function handleDownloadList(targetItems: BoletoOptionItem[]) {
    if (targetItems.length === 0 || batchRunning || downloadingKey) return;
    setBatchRunning(true);
    setBatchStatus({ done: 0, total: targetItems.length });

    let done = 0;
    for (const item of targetItems) {
      setDownloadingKey(item.key);
      try {
        await processSingleItem(item);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Erro ao baixar boleto PDF.';
        setErrorByKey((prev) => ({ ...prev, [item.key]: message }));
      } finally {
        done += 1;
        setBatchStatus({ done, total: targetItems.length });
      }
      if (done < targetItems.length) {
        await new Promise((resolve) => window.setTimeout(resolve, 300));
      }
    }

    setDownloadingKey(null);
    setBatchRunning(false);
    setBatchStatus(null);
  }

  async function handleCopyText(copyKey: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(copyKey);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  const selectedItems = items.filter((item) => activeSelectedKeys.includes(item.key));

  return (
    <section
      aria-label="Boletos disponíveis para baixar"
      className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
    >
      {/* Cabeçalho simples da listinha */}
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-raised)]/60 px-6 py-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="space-y-0.5">
            <h2 className="text-[14px] font-semibold text-[var(--text)]">Boletos para baixar</h2>
            <p className="text-[12px] text-[var(--muted)]">
              {items.length} {items.length === 1 ? 'opção disponível' : 'opções disponíveis'} ·
              Selecione quais deseja baixar
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-[12px] font-medium text-[var(--text)] hover:bg-[var(--surface-hover)] whitespace-nowrap shrink-0">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={toggleAll}
              disabled={batchRunning}
              className="h-3.5 w-3.5 cursor-pointer rounded border-[var(--border-primary)] accent-[var(--accent-primary)]"
            />
            <span>Selecionar todos</span>
          </label>

          {activeSelectedKeys.length > 0 && (
            <button
              type="button"
              disabled={batchRunning || Boolean(downloadingKey)}
              onClick={() => void handleDownloadList(selectedItems)}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--blue-border)] bg-[var(--blue-bg)] px-3 text-[12px] font-medium text-[var(--blue)] transition-colors hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {batchRunning ? (
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>
                {batchRunning && batchStatus
                  ? `Baixando ${batchStatus.done}/${batchStatus.total}...`
                  : `Baixar selecionados (${activeSelectedKeys.length})`}
              </span>
            </button>
          )}

          {items.length > 1 && (
            <button
              type="button"
              disabled={batchRunning || Boolean(downloadingKey)}
              onClick={() => {
                setSelectedKeys(items.map((item) => item.key));
                void handleDownloadList(items);
              }}
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {batchRunning ? (
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>
                {batchRunning && batchStatus
                  ? `Baixando ${batchStatus.done}/${batchStatus.total}...`
                  : 'Baixar todos de uma vez'}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Lista de opções */}
      <div className="divide-y divide-[var(--border)]">
        {items.map((item) => {
          const isChecked = activeSelectedKeys.includes(item.key);
          const isDownloading = downloadingKey === item.key;
          const isDownloaded = Boolean(downloadedKeys[item.key]);
          const emitted = emittedByKey[item.key];
          const rowError = errorByKey[item.key];

          return (
            <div key={item.key} className="px-6 py-3.5 transition-colors hover:bg-[var(--surface-hover)]/60">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3 sm:items-center">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleOne(item.key)}
                    disabled={batchRunning}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[var(--border-primary)] accent-[var(--accent-primary)] sm:mt-0"
                  />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="text-[13px] font-medium text-[var(--text)]">{item.titulo}</p>
                    <p className="text-[12px] text-[var(--muted)]">
                      <span>{item.categoria}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>{item.detalhe}</span>
                    </p>
                  </div>
                </label>

                <div className="flex items-center justify-between gap-4 pl-7 sm:justify-end sm:pl-0 shrink-0">
                  <span className="font-mono text-[14px] font-semibold tabular-nums text-[var(--text)]">
                    {formatBRL(item.valor)}
                  </span>

                  <button
                    type="button"
                    disabled={batchRunning || Boolean(downloadingKey)}
                    onClick={() => void handleDownloadOne(item)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-raised)] px-3 text-[12px] font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
                  >
                    {isDownloading ? (
                      <RefreshCw className="h-3.5 w-3.5 animate-spin text-[var(--blue)]" />
                    ) : isDownloaded ? (
                      <Check className="h-3.5 w-3.5 text-[var(--emerald)]" />
                    ) : (
                      <Download className="h-3.5 w-3.5 text-[var(--muted)]" />
                    )}
                    <span>
                      {isDownloading ? 'Baixando...' : isDownloaded ? 'Baixado' : 'Baixar PDF'}
                    </span>
                  </button>
                </div>
              </div>

              {rowError && (
                <p className="mt-2 pl-7 text-[12px] text-[var(--danger)]">{rowError}</p>
              )}

              {emitted && (emitted.linhaDigitavel || emitted.qrCodePix || emitted.fallbackUrl) && (
                <div className="mt-2.5 flex flex-wrap items-center gap-2 pl-7 text-[11px]">
                  {emitted.linhaDigitavel && (
                    <button
                      type="button"
                      onClick={() =>
                        void handleCopyText(`${item.key}-linha`, emitted.linhaDigitavel!)
                      }
                      className="inline-flex h-7 items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[var(--text)] hover:bg-[var(--surface-hover)]"
                    >
                      {copiedId === `${item.key}-linha` ? (
                        <Check className="h-3 w-3 text-[var(--emerald)]" />
                      ) : (
                        <Copy className="h-3 w-3 text-[var(--muted)]" />
                      )}
                      <span>
                        {copiedId === `${item.key}-linha`
                          ? 'Código de barras copiado'
                          : 'Copiar linha digitável'}
                      </span>
                    </button>
                  )}

                  {emitted.qrCodePix && (
                    <button
                      type="button"
                      onClick={() => void handleCopyText(`${item.key}-pix`, emitted.qrCodePix!)}
                      className="inline-flex h-7 items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[var(--text)] hover:bg-[var(--surface-hover)]"
                    >
                      {copiedId === `${item.key}-pix` ? (
                        <Check className="h-3 w-3 text-[var(--emerald)]" />
                      ) : (
                        <QrCode className="h-3 w-3 text-[var(--muted)]" />
                      )}
                      <span>
                        {copiedId === `${item.key}-pix` ? 'PIX copiado' : 'Copiar PIX'}
                      </span>
                    </button>
                  )}

                  {emitted.fallbackUrl && (
                    <a
                      href={emitted.fallbackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-7 items-center gap-1 text-[var(--blue)] hover:underline"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>Visualizar no portal</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

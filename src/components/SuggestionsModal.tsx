import { useEffect } from 'react';

interface SuggestionsModalProps {
  open: boolean;
  onClose: () => void;
}

export function SuggestionsModal({ open, onClose }: SuggestionsModalProps) {
  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="animate-panel-fade fixed inset-0 z-40 grid place-items-center bg-slate-950/50 p-5"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="suggestions-modal-title"
        className="w-full max-w-[440px] rounded-xl border border-[var(--border-primary)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]"
      >
        <h2 id="suggestions-modal-title" className="mb-2 text-[17px] font-semibold text-[var(--text)]">
          Sugestões e Melhorias
        </h2>
        <p className="mb-4 text-[13px] leading-relaxed text-[var(--muted)]">
          Este espaço pode ser conectado ao formulário de sugestões do seu programa para receber
          novos municípios e melhorias no fluxo de guias.
        </p>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-[34px] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)]"
          >
            Fechar
          </button>
        </div>
      </section>
    </div>
  );
}

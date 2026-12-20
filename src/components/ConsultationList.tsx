import { useState } from 'react';
import { Check, ClipboardCopy, Printer, Trash2, UserRoundCheck, X } from 'lucide-react';
import type { ConsultaItem } from '../types/calculation';
import { fmtEntrada } from '../engine/format';

interface ConsultationListProps {
  items: ConsultaItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onPrint: () => void;
  onAnnounce: (msg: string) => void;
}

async function copyPlain(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function ConsultationList({ items, onRemove, onClear, onPrint, onAnnounce }: ConsultationListProps) {
  const [copiado, setCopiado] = useState<'none' | 'clinico' | 'familia'>('none');

  if (items.length === 0) return null;

  async function copiarTodosClinico() {
    const txt = items.map((it, i) => `${i + 1}. ${it.resumen}`).join('\n\n');
    const ok = await copyPlain(txt);
    if (ok) {
      setCopiado('clinico');
      onAnnounce('Lista clínica completa copiada al portapapeles.');
      setTimeout(() => setCopiado('none'), 2000);
    }
  }

  async function copiarTodosFamilia() {
    const seguros = items.filter((it) => !it.alertaTope && it.pautaFamilia);
    if (seguros.length === 0) return;
    const txt = seguros.map((it) => `• ${it.pautaFamilia}`).join('\n');
    const ok = await copyPlain(txt);
    if (ok) {
      setCopiado('familia');
      onAnnounce('Pautas para familia copiadas al portapapeles.');
      setTimeout(() => setCopiado('none'), 2000);
    }
  }

  const haySegurosFamilia = items.some((it) => !it.alertaTope && it.pautaFamilia);

  return (
    <section className="clinical-card mt-3 p-4" aria-labelledby="h-consulta">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 id="h-consulta" className="m-0 text-sm font-bold">
            Lista de esta consulta ({items.length})
          </h3>
          <p className="m-0 text-xs text-[var(--muted)]">
            Solo en memoria RAM: se borra automáticamente al recargar la página.
          </p>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 text-xs font-semibold text-[var(--muted)] hover:border-[var(--danger-border)] hover:text-[var(--danger)]"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Vaciar lista
        </button>
      </div>

      <ul className="m-0 grid list-none gap-2 p-0">
        {items.map((item) => (
          <li
            key={item.id}
            className={`rounded-xl border p-2.5 text-xs ${
              item.alertaTope
                ? 'border-[var(--danger-border)] bg-[var(--danger-bg)]'
                : 'border-[var(--border)] bg-[var(--surface-2)]'
            }`}
          >
            <div className="mb-1 flex items-start justify-between gap-2">
              <div className="font-bold text-[var(--text)]">
                {item.titulo}{' '}
                <span className="font-normal text-[var(--muted)]">
                  · {fmtEntrada(item.pesoKg)} kg · {item.hora}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--danger)]"
                aria-label={`Quitar ${item.titulo}`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <pre className="m-0 whitespace-pre-wrap break-words font-mono text-[11px] leading-snug text-[var(--text)]">
              {item.resumen}
            </pre>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => void copiarTodosClinico()}
          className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--primary)] bg-[var(--primary)] px-3 py-1.5 text-xs font-bold text-[var(--primary-text)] hover:bg-[var(--primary-hover)]"
        >
          {copiado === 'clinico' ? <Check className="h-3.5 w-3.5" /> : <ClipboardCopy className="h-3.5 w-3.5" />}
          {copiado === 'clinico' ? 'Consulta copiada' : 'Copiar toda la consulta'}
        </button>
        <button
          type="button"
          disabled={!haySegurosFamilia}
          onClick={() => void copiarTodosFamilia()}
          className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--text)] hover:border-[var(--primary)] disabled:opacity-50"
        >
          {copiado === 'familia' ? <Check className="h-3.5 w-3.5" /> : <UserRoundCheck className="h-3.5 w-3.5" />}
          {copiado === 'familia' ? 'Pautas copiadas' : 'Copiar pautas familia'}
        </button>
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--text)] hover:border-[var(--primary)]"
        >
          <Printer className="h-3.5 w-3.5" />
          Imprimir hoja
        </button>
      </div>
    </section>
  );
}

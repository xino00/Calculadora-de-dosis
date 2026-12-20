import { useRef, useState } from 'react';
import { Download, FileSpreadsheet, RotateCcw, Upload, X } from 'lucide-react';
import type { CatalogMeta, Drug } from '../types/drug';
import { exportarCatalogoCsv, validarCatalogoJson } from '../data/validateCatalog';

interface CatalogModalProps {
  open: boolean;
  onClose: () => void;
  drugs: Drug[];
  meta: CatalogMeta;
  onImport: (drugs: Drug[], nombreOrigen: string) => Promise<void>;
  onReset: () => Promise<void>;
}

export function CatalogModal({ open, onClose, drugs, meta, onImport, onReset }: CatalogModalProps) {
  const [jsonText, setJsonText] = useState('');
  const [nombreOrigen, setNombreOrigen] = useState('Catálogo externo importado');
  const [errores, setErrores] = useState<string[]>([]);
  const [okMsg, setOkMsg] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  async function procesarTexto(raw: string, origen: string) {
    setErrores([]);
    setOkMsg('');
    try {
      const parsed = JSON.parse(raw);
      const valid = validarCatalogoJson(parsed);
      if (!valid.valido) {
        setErrores(valid.errores.slice(0, 10));
        return;
      }
      await onImport(valid.drugs, origen.trim() || 'Catálogo JSON importado');
      setOkMsg(`Catálogo cargado correctamente (${valid.drugs.length} fármacos).`);
      setJsonText('');
    } catch (err) {
      setErrores([err instanceof Error ? `JSON no válido: ${err.message}` : 'Error al leer el JSON.']);
    }
  }

  function handleFile(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const origen = file.name.replace(/\.json$/i, '');
      setNombreOrigen(origen);
      void procesarTexto(text, origen);
    };
    reader.readAsText(file, 'utf-8');
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify({ drugs }, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vademecum-pediatrico.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleExportCsv() {
    const csv = exportarCatalogoCsv(drugs);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vademecum-pediatrico-auditoria.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleReset() {
    setErrores([]);
    await onReset();
    setOkMsg('Catálogo inicial de demostración restaurado.');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-catalogo-titulo"
    >
      <div className="clinical-card max-h-[90vh] w-full max-w-2xl overflow-y-auto p-5">
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div>
            <h2 id="modal-catalogo-titulo" className="text-lg font-bold">
              Catálogo / Base de datos del vademécum
            </h2>
            <p className="mt-0.5 text-sm text-[var(--muted)]">
              Origen actual: <strong className="text-[var(--text)]">{meta.nombreOrigen}</strong> ({meta.totalFarmacos}{' '}
              fármacos)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--primary)]"
            aria-label="Cerrar ventana"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--info-bg)] p-3">
            <p className="m-0">
              <strong>Privacidad:</strong> aquí solo se guarda localmente el catálogo de fármacos (caché offline). Nunca
              se almacenan pesos ni datos de pacientes. También puedes exportar el esquema actual como plantilla JSON
              para conectar tu webApp o Supabase.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[var(--primary)] bg-[var(--primary)] px-4 py-2 font-bold text-[var(--primary-text)] hover:bg-[var(--primary-hover)]"
            >
              <Upload className="h-4 w-4" />
              Cargar archivo JSON
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(ev) => {
                handleFile(ev.target.files?.[0]);
                ev.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2 font-semibold text-[var(--text)] hover:border-[var(--primary)]"
            >
              <Download className="h-4 w-4" />
              Exportar plantilla JSON
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2 font-semibold text-[var(--text)] hover:border-[var(--primary)]"
            >
              <FileSpreadsheet className="h-4 w-4" />
              Exportar CSV auditoría (Excel)
            </button>
            {meta.origen === 'local-import' && (
              <button
                type="button"
                onClick={() => void handleReset()}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[var(--warn-border)] bg-[var(--warn-bg)] px-4 py-2 font-semibold text-[var(--warn)]"
              >
                <RotateCcw className="h-4 w-4" />
                Restaurar catálogo inicial
              </button>
            )}
          </div>

          <div className="space-y-2 border-t border-[var(--border)] pt-4">
            <label htmlFor="cat-origen" className="block font-semibold">
              O pega directamente el JSON del catálogo
            </label>
            <input
              id="cat-origen"
              type="text"
              value={nombreOrigen}
              onChange={(e) => setNombreOrigen(e.target.value)}
              placeholder="Nombre del origen (p. ej., Protocolo Pediatría 2026)"
              className="clinical-input"
            />
            <textarea
              rows={6}
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              placeholder='[ { "id": "...", "nombre": "...", "indicaciones": [...], "presentaciones": [...] } ]'
              className="clinical-input font-mono text-xs"
            />
            <button
              type="button"
              disabled={!jsonText.trim()}
              onClick={() => void procesarTexto(jsonText, nombreOrigen)}
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-[var(--primary)] bg-[var(--surface)] px-4 py-2 font-bold text-[var(--primary)] hover:bg-[var(--info-bg)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Validar e importar JSON pegado
            </button>
          </div>

          {errores.length > 0 && (
            <div className="rounded-xl border-2 border-[var(--danger-border)] bg-[var(--danger-bg)] p-3 text-[var(--danger)]">
              <p className="m-0 font-bold">Errores de validación:</p>
              <ul className="mt-1 list-disc pl-5">
                {errores.map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          {okMsg && (
            <div className="rounded-xl border border-[var(--ok-border)] bg-[var(--ok-bg)] p-3 font-semibold text-[var(--ok)]">
              {okMsg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

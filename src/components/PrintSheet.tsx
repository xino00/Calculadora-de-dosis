import type { ConsultaItem, ResultadoCalculo } from '../types/calculation';
import { fmtEntrada } from '../engine/format';

interface PrintSheetProps {
  res: ResultadoCalculo;
  consulta: ConsultaItem[];
}

export function PrintSheet({ res, consulta }: PrintSheetProps) {
  const fecha = new Date().toLocaleString('es-ES', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  const usarLista = consulta.length > 0;
  const r = res.r;

  return (
    <div className="print-only hidden p-6 text-black">
      <header className="mb-4 border-b-2 border-black pb-3">
        <h1 className="m-0 text-xl font-extrabold">Hoja de cálculo de dosis pediátricas</h1>
        <p className="mt-1 mb-0 text-xs text-gray-700">
          Generada el {fecha} · Herramienta de apoyo aritmético (verifique siempre ficha técnica vigente CIMA-AEMPS)
        </p>
      </header>

      {usarLista ? (
        <div className="space-y-4">
          <h2 className="m-0 text-base font-bold">Resumen de la consulta ({consulta.length} fármacos)</h2>
          {consulta.map((it, idx) => (
            <div key={it.id} className="rounded border border-gray-400 p-3">
              <div className="mb-1 flex justify-between text-sm font-bold">
                <span>
                  {idx + 1}. {it.titulo}
                </span>
                <span>Peso: {fmtEntrada(it.pesoKg)} kg</span>
              </div>
              <pre className="m-0 whitespace-pre-wrap font-mono text-xs">{it.resumen}</pre>
              {!it.alertaTope && it.pautaFamilia && (
                <div className="mt-2 border-t border-gray-300 pt-2 text-sm">
                  <strong>Instrucción para la familia:</strong> {it.pautaFamilia}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        r && (
          <div className="space-y-4">
            <div className="rounded border border-gray-400 p-3">
              <h2 className="m-0 mb-2 text-base font-bold">
                {r.farmaco || 'Cálculo de dosis'} · Peso: {fmtEntrada(r.peso)} kg
              </h2>
              <pre className="m-0 whitespace-pre-wrap font-mono text-xs">{res.resumen}</pre>
            </div>

            {res.pautaFamilia && !res.pautaFamilia.bloqueadoPorTope && res.pautaFamilia.texto && (
              <div className="rounded border-2 border-black p-3">
                <h2 className="m-0 mb-1 text-base font-bold">Instrucción para la familia</h2>
                <p className="m-0 text-base">{res.pautaFamilia.texto}</p>
              </div>
            )}

            <div>
              <h3 className="m-0 mb-2 text-sm font-bold">Desarrollo paso a paso</h3>
              <ol className="m-0 space-y-1 pl-5 text-xs">
                {res.pasos.map((p, i) => (
                  <li key={i}>
                    <strong>{p.t}:</strong> <span className="font-mono">{p.f}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )
      )}

      <footer className="mt-6 border-t border-gray-400 pt-2 text-[11px] text-gray-700">
        Documento de apoyo aritmético sin datos identificativos del paciente. No sustituye la prescripción médica ni la
        ficha técnica oficial.
      </footer>
    </div>
  );
}

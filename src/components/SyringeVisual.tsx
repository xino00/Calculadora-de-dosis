import type { EspecificacionJeringa } from '../types/calculation';
import { fmtNum, fmtVol } from '../engine/format';

interface SyringeVisualProps {
  jeringa: EspecificacionJeringa;
  alerta?: boolean;
  etiquetaExtra?: string;
}

/**
 * Ilustración SVG accesible de una jeringa oral dosificadora graduada.
 * Ayuda a prevenir errores visuales de 10× (p. ej. 0,5 mL vs 5 mL).
 */
export function SyringeVisual({ jeringa, alerta = false, etiquetaExtra }: SyringeVisualProps) {
  if (jeringa.exceso || !jeringa.capacidad) {
    return (
      <div
        className="mt-3 rounded-xl border border-[var(--warn-border)] bg-[var(--warn-bg)] px-3 py-2 text-sm"
        role="note"
      >
        <strong className="text-[var(--warn)]">Volumen &gt; 20 mL ({fmtVol(jeringa.vol)} mL):</strong>{' '}
        supera una jeringa oral estándar de 20 mL; requiere más de una carga o un vaso dosificador.
      </div>
    );
  }

  const cap = jeringa.capacidad;
  const barrelX = 62;
  const barrelW = 290;
  const barrelY = 24;
  const barrelH = 44;
  const fillW = Math.max(2, (jeringa.pct / 100) * barrelW);
  const plungerX = barrelX + fillW;

  const ticks: { val: number; major: boolean }[] = [];
  const totalMinor = Math.round(cap / jeringa.pasoMenor);
  for (let i = 0; i <= totalMinor; i++) {
    const val = Number((i * jeringa.pasoMenor).toFixed(4));
    const ratio = val / jeringa.pasoMayor;
    const major = Math.abs(ratio - Math.round(ratio)) < 1e-4;
    ticks.push({ val, major });
  }

  const fillColor = alerta ? 'var(--danger-border)' : 'var(--primary)';

  return (
    <div className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--muted)]">
        <span>
          Referencia visual · Jeringa oral de <strong className="text-[var(--text)]">{cap} mL</strong>
        </span>
        <span className="tabular-nums text-[var(--text)]">
          Marca: <strong>{fmtVol(jeringa.vol)} mL</strong>
          {etiquetaExtra ? ` (${etiquetaExtra})` : ''}
        </span>
      </div>

      <svg
        viewBox="0 0 430 104"
        className="h-auto w-full select-none"
        role="img"
        aria-label={`Jeringa oral de ${cap} mililitros cargada hasta ${fmtVol(jeringa.vol)} mililitros`}
      >
        {/* Punta / boquilla izquierda */}
        <rect
          x="16"
          y="40"
          width="28"
          height="12"
          rx="3"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="2"
        />
        <rect
          x="44"
          y="34"
          width="18"
          height="24"
          rx="3"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="2"
        />

        {/* Cuerpo de la jeringa */}
        <rect
          x={barrelX}
          y={barrelY}
          width={barrelW}
          height={barrelH}
          rx="4"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="2"
        />

        {/* Fluido medido */}
        <rect
          x={barrelX + 1}
          y={barrelY + 2}
          width={Math.max(1, fillW - 1)}
          height={barrelH - 4}
          rx="2"
          fill={fillColor}
          fillOpacity="0.28"
        />
        <rect
          x={barrelX + 1}
          y={barrelY + barrelH - 7}
          width={Math.max(1, fillW - 1)}
          height="5"
          fill={fillColor}
          fillOpacity="0.55"
        />

        {/* Tope / goma del émbolo */}
        <rect
          x={plungerX - 5}
          y={barrelY + 2}
          width="8"
          height={barrelH - 4}
          rx="2"
          fill={fillColor}
        />

        {/* Vástago del émbolo */}
        <rect
          x={plungerX + 3}
          y={barrelY + 15}
          width={Math.max(18, 398 - (plungerX + 3))}
          height="14"
          rx="2"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.8"
        />
        {/* Aleta derecha del cuerpo */}
        <rect
          x={barrelX + barrelW}
          y={barrelY - 10}
          width="7"
          height={barrelH + 20}
          rx="3"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="2"
        />
        {/* Empuñadura del émbolo */}
        <rect
          x="398"
          y={barrelY + 4}
          width="10"
          height={barrelH - 8}
          rx="3"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="2"
        />

        {/* Graduaciones */}
        {ticks.map((t, idx) => {
          const x = barrelX + (t.val / cap) * barrelW;
          const h = t.major ? 14 : 7;
          return (
            <g key={idx}>
              <line
                x1={x}
                y1={barrelY}
                x2={x}
                y2={barrelY + h}
                stroke="var(--text)"
                strokeWidth={t.major ? '1.6' : '1'}
                strokeOpacity={t.major ? 0.85 : 0.45}
              />
              {t.major && (
                <text
                  x={x}
                  y={barrelY + barrelH + 17}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="var(--muted)"
                  className="tabular-nums"
                >
                  {fmtNum(t.val, 1, 0)}
                </text>
              )}
            </g>
          );
        })}

        {/* Indicador superior de volumen exacto */}
        <polygon
          points={`${plungerX},${barrelY - 2} ${plungerX - 5},${barrelY - 10} ${plungerX + 5},${barrelY - 10}`}
          fill={fillColor}
        />
        <text
          x={Math.min(Math.max(plungerX, barrelX + 26), barrelX + barrelW - 22)}
          y="11"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="800"
          fill={fillColor}
          className="tabular-nums"
        >
          {fmtVol(jeringa.vol)} mL
        </text>
      </svg>
    </div>
  );
}

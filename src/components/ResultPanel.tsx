import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCopy,
  ListPlus,
  Printer,
  RefreshCw,
  ShieldAlert,
  Trash2,
  UserRoundCheck
} from 'lucide-react';
import type { ResultadoCalculo, ResultadoNumerico } from '../types/calculation';
import { CONFIG, FORMAS, FRECUENCIAS } from '../engine/constants';
import {
  fmtCantidadForma,
  fmtDosis,
  fmtEntrada,
  fmtGotas,
  fmtNum,
  fmtPaso,
  fmtPct,
  fmtPorKg,
  fmtSolido,
  fmtVol,
  fmtVolPaso,
  redondear
} from '../engine/index';
import { SyringeVisual } from './SyringeVisual';

interface ResultPanelProps {
  res: ResultadoCalculo;
  onAddToConsultation: (r: ResultadoNumerico, resumen: string, pautaFamilia: string) => void;
  onSameWeightNewDrug: () => void;
  onClearAll: () => void;
  onPrint: () => void;
  onAnnounce: (msg: string) => void;
}

async function copiarTexto(texto: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
      return true;
    }
  } catch {
    // fallback debajo
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = texto;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function ResultPanel({
  res,
  onAddToConsultation,
  onSameWeightNewDrug,
  onClearAll,
  onPrint,
  onAnnounce
}: ResultPanelProps) {
  const [copiadoClinico, setCopiadoClinico] = useState<'idle' | 'ok' | 'err'>('idle');
  const [copiadoFamilia, setCopiadoFamilia] = useState<'idle' | 'ok' | 'err'>('idle');
  const [anadidoFlash, setAnadidoFlash] = useState(false);
  const [abrirTexto, setAbrirTexto] = useState(false);

  const ok = res.estado === 'ok' && res.r !== null;
  const r = res.r;

  async function handleCopiarClinico() {
    if (!ok) return;
    const exito = await copiarTexto(res.resumen);
    setCopiadoClinico(exito ? 'ok' : 'err');
    if (!exito) setAbrirTexto(true);
    onAnnounce(exito ? 'Resumen clínico copiado al portapapeles.' : 'No se pudo copiar automáticamente.');
    setTimeout(() => setCopiadoClinico('idle'), 2000);
  }

  async function handleCopiarFamilia() {
    if (!ok || !res.pautaFamilia || !res.pautaFamilia.texto) return;
    const exito = await copiarTexto(res.pautaFamilia.texto);
    setCopiadoFamilia(exito ? 'ok' : 'err');
    if (!exito) setAbrirTexto(true);
    onAnnounce(exito ? 'Pauta para familia copiada al portapapeles.' : 'No se pudo copiar automáticamente.');
    setTimeout(() => setCopiadoFamilia('idle'), 2000);
  }

  function handleAdd() {
    if (!ok || !r) return;
    onAddToConsultation(r, res.resumen, res.pautaFamilia?.texto || '');
    setAnadidoFlash(true);
    onAnnounce('Cálculo añadido a la lista de esta consulta (solo en memoria).');
    setTimeout(() => setAnadidoFlash(false), 1800);
  }

  const superaTope = Boolean(r && (r.topes.toma?.supera || r.topes.dia?.supera));

  return (
    <div className="space-y-3" aria-live="polite">
      {/* Errores bloqueantes */}
      {res.errores.length > 0 && (
        <div className="rounded-xl border-2 border-[var(--danger-border)] bg-[var(--danger-bg)] p-3.5">
          <p className="m-0 mb-1 font-extrabold text-[var(--danger)]">No se puede calcular</p>
          <ul className="m-0 list-disc pl-5 text-sm">
            {res.errores.map((e, i) => (
              <li key={i}>{e.msg}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Campos pendientes */}
      {!ok && res.faltan.length > 0 && (
        <div className="rounded-xl border-2 border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-4 text-[var(--muted)]">
          <p className="m-0 mb-1 font-bold text-[var(--text)]">Complete los datos para calcular</p>
          <p className="m-0 text-sm">Falta: {res.faltan.join(' · ')}</p>
        </div>
      )}

      {/* Resultados completos */}
      {ok && r && (
        <>
          {/* BANNER DE FÁRMACO DE ALTO RIESGO (ISMP) */}
          {r.altoRiesgo && (
            <div
              className="rounded-xl border-2 border-[var(--danger-border)] bg-[var(--danger-bg)] px-3.5 py-2.5 text-sm"
              role="alert"
            >
              <p className="m-0 flex items-center gap-2 font-extrabold text-[var(--danger)]">
                <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
                MEDICAMENTO DE ALTO RIESGO (ISMP) — Realice doble verificación
              </p>
              <p className="mt-1 mb-0 text-xs text-[var(--text)]">
                Compruebe concentración, unidad ({r.unidad}), vía ({r.via}), peso ({fmtEntrada(r.peso)} kg) y velocidad de
                administración antes de preparar o administrar.
              </p>
            </div>
          )}

          {/* ALERTAS DE TOPES MÁXIMOS */}
          {r.topes.dia?.supera && (
            <div className="rounded-xl border-[3px] border-[var(--danger-border)] bg-[var(--danger-bg)] p-3.5 text-sm">
              <h3 className="m-0 mb-1.5 flex items-center gap-1.5 text-base font-extrabold text-[var(--danger)]">
                <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
                Supera la dosis máxima DIARIA
              </h3>
              <p className="my-1">
                <strong className="tabular-nums">
                  {fmtDosis(r.dosisDia)} {r.unidad}/día
                </strong>{' '}
                supera el tope de{' '}
                <strong className="tabular-nums">
                  {fmtDosis(r.topes.dia.max)} {r.unidad}/día
                </strong>
                {r.topes.dia.origenTope === 'por-kg' && r.topes.dia.maxPorKg ? (
                  <span className="text-xs font-semibold">
                    {' '}
                    (límite por peso: {fmtEntrada(r.topes.dia.maxPorKg)} {r.unidad}/kg/día)
                  </span>
                ) : null}{' '}
                (exceso: {fmtDosis(r.topes.dia.exceso!)} {r.unidad}/día; {fmtPct(r.topes.dia.excesoPct!)}).
              </p>
              <p className="my-1">
                Referencia al tope:{' '}
                <strong className="tabular-nums">{fmtCantidadForma(r.topes.dia.volDia, r.forma)}/día</strong> (
                {fmtDosis(r.topes.dia.max)} {r.unidad}/día; {fmtPorKg(r.topes.dia.kg)} {r.unidad}/kg/día)
                {!r.unica && (
                  <>
                    {' '}
                    → <strong className="tabular-nums">{fmtCantidadForma(r.topes.dia.volToma, r.forma)}/toma</strong>{' '}
                    {r.frecEtiqueta} ({fmtDosis(r.topes.dia.tomaMax)} {r.unidad}/toma)
                  </>
                )}
                .
              </p>
              {r.topes.dia.abajo.vol > 0 && (
                <p className="my-1">
                  Redondeado a la baja para no superar el tope:{' '}
                  <strong className="tabular-nums">
                    {fmtCantidadForma(r.topes.dia.abajo.vol, r.forma, { paso: r.topes.dia.abajo.paso })}/toma
                  </strong>{' '}
                  (= {fmtDosis(r.topes.dia.abajo.dosisToma)} {r.unidad}/toma · {fmtDosis(r.topes.dia.abajo.dosisDia)}{' '}
                  {r.unidad}/día).
                </p>
              )}
              <p className="mt-1.5 mb-0 text-xs text-[var(--muted)]">
                El cálculo original se mantiene sin modificar. Decida la pauta con criterio clínico.
              </p>
            </div>
          )}

          {r.topes.toma?.supera && (
            <div className="rounded-xl border-[3px] border-[var(--danger-border)] bg-[var(--danger-bg)] p-3.5 text-sm">
              <h3 className="m-0 mb-1.5 flex items-center gap-1.5 text-base font-extrabold text-[var(--danger)]">
                <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
                Supera la dosis máxima POR TOMA
              </h3>
              <p className="my-1">
                <strong className="tabular-nums">
                  {fmtDosis(r.dosisToma)} {r.unidad}/toma
                </strong>{' '}
                supera el tope de{' '}
                <strong className="tabular-nums">
                  {fmtDosis(r.topes.toma.max)} {r.unidad}/toma
                </strong>{' '}
                (exceso: {fmtDosis(r.topes.toma.exceso!)} {r.unidad}; {fmtPct(r.topes.toma.excesoPct!)}).
              </p>
              <p className="my-1">
                Referencia al tope:{' '}
                <strong className="tabular-nums">{fmtCantidadForma(r.topes.toma.vol, r.forma)}/toma</strong> (
                {fmtDosis(r.topes.toma.max)} {r.unidad}; {fmtPorKg(r.topes.toma.kg)} {r.unidad}/kg/toma).
              </p>
              {r.topes.toma.abajo.vol > 0 && (
                <p className="my-1">
                  Redondeado a la baja:{' '}
                  <strong className="tabular-nums">
                    {fmtCantidadForma(r.topes.toma.abajo.vol, r.forma, { paso: r.topes.toma.abajo.paso })}/toma
                  </strong>{' '}
                  (= {fmtDosis(r.topes.toma.abajo.dosisToma)} {r.unidad}/toma).
                </p>
              )}
              <p className="mt-1.5 mb-0 text-xs text-[var(--muted)]">
                El cálculo original se mantiene sin modificar. Decida la pauta con criterio clínico.
              </p>
            </div>
          )}

          {r.topes.toma?.superaRedondeo && (
            <div className="rounded-xl border-2 border-[var(--warn-border)] bg-[var(--warn-bg)] p-3.5 text-sm">
              <h3 className="m-0 mb-1 text-sm font-extrabold text-[var(--warn)]">
                El redondeo supera el tope por toma
              </h3>
              <p className="m-0">
                {fmtCantidadForma(r.red.cantidadToma!, r.forma, { paso: r.red.paso })} = {fmtDosis(r.red.realToma!)}{' '}
                {r.unidad} &gt; {fmtDosis(r.topes.toma.max)} {r.unidad}.{' '}
                {r.topes.toma.abajo.vol > 0 ? (
                  <>
                    Redondeando a la baja:{' '}
                    <strong className="tabular-nums">
                      {fmtCantidadForma(r.topes.toma.abajo.vol, r.forma, { paso: r.topes.toma.abajo.paso })}/toma
                    </strong>{' '}
                    (= {fmtDosis(r.topes.toma.abajo.dosisToma)} {r.unidad}).
                  </>
                ) : (
                  'El redondeo a la baja daría 0: elija un paso menor.'
                )}
              </p>
            </div>
          )}

          {r.topes.dia?.superaRedondeo && (
            <div className="rounded-xl border-2 border-[var(--warn-border)] bg-[var(--warn-bg)] p-3.5 text-sm">
              <h3 className="m-0 mb-1 text-sm font-extrabold text-[var(--warn)]">
                El redondeo supera el tope diario
              </h3>
              <p className="m-0">
                {fmtDosis(r.red.realDia!)} {r.unidad}/día &gt; {fmtDosis(r.topes.dia.max)} {r.unidad}/día.{' '}
                {r.topes.dia.abajo.vol > 0 ? (
                  <>
                    Redondeando a la baja:{' '}
                    <strong className="tabular-nums">
                      {fmtCantidadForma(r.topes.dia.abajo.vol, r.forma, { paso: r.topes.dia.abajo.paso })}/toma
                    </strong>{' '}
                    (= {fmtDosis(r.topes.dia.abajo.dosisDia)} {r.unidad}/día).
                  </>
                ) : (
                  'El redondeo a la baja daría 0: elija un paso menor.'
                )}
              </p>
            </div>
          )}

          {/* BARRA DE RANGO TERAPÉUTICO DEL VADEMÉCUM */}
          {r.rango && (
            <div
              className={`rounded-xl border-2 p-3 text-sm ${
                r.rango.estado === 'ok'
                  ? 'border-[var(--ok-border)] bg-[var(--ok-bg)]'
                  : r.rango.estado === 'bajo'
                    ? 'border-[var(--warn-border)] bg-[var(--warn-bg)]'
                    : 'border-[var(--danger-border)] bg-[var(--danger-bg)]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold">
                  {r.rango.estado === 'ok'
                    ? '✓ Dentro del rango de referencia'
                    : r.rango.estado === 'bajo'
                      ? '↓ Por debajo del rango de referencia'
                      : '↑ Por encima del rango de referencia'}
                </span>
                <span className="tabular-nums text-xs font-bold">
                  Actual: {fmtPorKg(r.rango.valorEvaluado)} vs.{' '}
                  {r.rango.min === r.rango.max
                    ? fmtEntrada(r.rango.min)
                    : `${fmtEntrada(r.rango.min)}–${fmtEntrada(r.rango.max)}`}{' '}
                  {r.rango.unidad}/kg/{r.rango.base === 'dia' ? 'día' : 'toma'}
                </span>
              </div>
            </div>
          )}

          {/* TARJETA RESULTADO PRINCIPAL */}
          <div
            className={`clinical-card border-2 p-4 ${
              superaTope ? 'border-[var(--danger-border)]' : 'border-[var(--primary)]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-[var(--muted)]">
              <span>
                {r.modo === 'comprobar'
                  ? 'Dosis equivalente verificada'
                  : r.forma === 'liquido'
                    ? r.unica
                      ? 'Volumen a administrar'
                      : 'Volumen por toma'
                    : r.forma === 'gotas'
                      ? r.unica
                        ? 'Gotas a administrar'
                        : 'Gotas por toma'
                      : r.unica
                        ? 'Cantidad a administrar'
                        : 'Cantidad por toma'}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`rounded-full border px-2 py-0.5 text-xs font-extrabold ${
                    r.via !== 'VO'
                      ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger)]'
                      : 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)]'
                  }`}
                >
                  Vía {r.via}
                </span>
                {r.modo === 'calcular' ? (
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-extrabold ${
                      r.base === 'dia'
                        ? 'border-[var(--dia-border)] bg-[var(--dia-bg)] text-[var(--dia)]'
                        : 'border-[var(--toma-border)] bg-[var(--toma-bg)] text-[var(--toma)]'
                    }`}
                  >
                    {r.base === 'dia' ? 'por kg y DÍA' : 'por kg y TOMA'}
                  </span>
                ) : (
                  <span className="rounded-full border border-[var(--primary)] bg-[var(--info-bg)] px-2.5 py-0.5 text-xs font-extrabold text-[var(--primary)]">
                    Modo comprobación
                  </span>
                )}
              </div>
            </div>

            {/* Gran lectura principal */}
            {r.modo === 'comprobar' ? (
              <div className="my-2">
                <p className="tabular-nums m-0 text-3xl font-extrabold leading-tight sm:text-4xl">
                  {fmtPorKg(r.porKgToma)}{' '}
                  <span className="text-lg font-bold text-[var(--muted)]">
                    {r.unidad}/kg/{r.unica ? 'dosis' : 'toma'}
                  </span>
                </p>
                {!r.unica && (
                  <p className="tabular-nums mt-1 mb-0 text-lg font-bold text-[var(--primary)]">
                    = {fmtPorKg(r.porKgDia)} {r.unidad}/kg/día · {r.frecEtiqueta}
                  </p>
                )}
              </div>
            ) : (
              <p className="tabular-nums my-1.5 text-3xl font-extrabold leading-tight sm:text-4xl">
                {r.forma === 'liquido' ? (
                  <>
                    {fmtVol(r.volToma)} <span className="text-xl font-bold">mL{r.unica ? '' : '/toma'}</span>
                  </>
                ) : r.forma === 'gotas' ? (
                  <>
                    {fmtNum(r.cantidadToma, 1, 0)}{' '}
                    <span className="text-xl font-bold">gotas{r.unica ? '' : '/toma'}</span>
                  </>
                ) : (
                  <>
                    {fmtNum(r.cantidadToma, 2, 0)}{' '}
                    <span className="text-xl font-bold">
                      {FORMAS[r.forma].plural}
                      {r.unica ? '' : '/toma'}
                    </span>
                  </>
                )}
                <span className="mx-1.5 font-normal text-[var(--muted)]" aria-hidden="true">
                  ·
                </span>
                <span className="text-2xl font-extrabold text-[var(--primary)]">
                  {r.unica ? 'Dosis única' : r.frecEtiqueta}
                </span>
                <span className="sr-only">
                  , {r.unica ? 'dosis única' : FRECUENCIAS[r.frecuencia]?.larga || r.frecEtiqueta}
                </span>
              </p>
            )}

            <p className="mt-0 mb-3 text-sm text-[var(--muted)]">
              {[
                r.farmaco || null,
                r.indicacionNombre || null,
                `${fmtEntrada(r.peso)} kg${r.unidadPeso === 'g' ? ` (${fmtEntrada(r.pesoEntrada)} g)` : ''}`,
                `${fmtDosis(r.conc.porUnidadBase)} ${r.unidad}/${FORMAS[r.forma].esSolido ? FORMAS[r.forma].singular : 'mL'}`
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>

            {/* Grid de métricas clave */}
            <dl className="m-0 grid grid-cols-2 gap-2">
              {r.modo === 'comprobar' ? (
                <>
                  <KvItem label="Dosis por toma" value={`${fmtDosis(r.dosisToma)} ${r.unidad}`} />
                  {!r.unica && <KvItem label="Dosis diaria" value={`${fmtDosis(r.dosisDia)} ${r.unidad}/día`} />}
                  <KvItem
                    label="Pauta comprobada"
                    value={fmtCantidadForma(r.cantidadToma, r.forma, { minDec: 0 })}
                  />
                  {!r.unica && (
                    <KvItem
                      label="Total diario"
                      value={`${fmtCantidadForma(r.cantidadDia, r.forma, { minDec: 0 })}/día`}
                    />
                  )}
                </>
              ) : r.unica ? (
                <>
                  <KvItem label="Dosis" value={`${fmtDosis(r.dosisToma)} ${r.unidad}`} />
                  <KvItem
                    label="Prescrita"
                    value={`${fmtEntrada(r.dosisEntrada)} ${r.unidad}/kg${r.base === 'dia' ? '/día' : ''}`}
                  />
                  {r.forma === 'gotas' && (
                    <KvItem label="Volumen equivalente" value={`${fmtVol(r.volToma)} mL`} />
                  )}
                </>
              ) : (
                <>
                  <KvItem
                    label={FORMAS[r.forma].esSolido ? 'Cantidad diaria' : 'Volumen diario'}
                    value={
                      r.forma === 'gotas'
                        ? `${fmtNum(r.cantidadDia, 1, 0)} gotas (${fmtVol(r.volDia)} mL)`
                        : `${fmtCantidadForma(r.cantidadDia, r.forma)}/día`
                    }
                  />
                  <KvItem label="Dosis por toma" value={`${fmtDosis(r.dosisToma)} ${r.unidad}/toma`} />
                  <KvItem label="Dosis diaria" value={`${fmtDosis(r.dosisDia)} ${r.unidad}/día`} />
                  <KvItem
                    label="Prescrita"
                    value={`${fmtEntrada(r.dosisEntrada)} ${r.unidad}/kg/${r.base === 'dia' ? 'día' : 'toma'}`}
                  />
                  <KvItem
                    label="Equivale a"
                    value={
                      r.base === 'dia'
                        ? `${fmtPorKg(r.porKgToma)} ${r.unidad}/kg/toma`
                        : `${fmtPorKg(r.porKgDia)} ${r.unidad}/kg/día`
                    }
                  />
                  <KvItem label="Tomas al día" value={String(r.n)} />
                </>
              )}
            </dl>

            {r.modo === 'comprobar' && r.jeringa && (
              <SyringeVisual
                jeringa={r.jeringa}
                alerta={superaTope}
                etiquetaExtra={r.forma === 'gotas' ? fmtGotas(r.cantidadToma) : undefined}
              />
            )}
          </div>

          {/* TARJETA REDONDEO PRÁCTICO + JERINGA VISUAL (modo calcular) */}
          {r.modo === 'calcular' && (
            <div className="clinical-card border-[var(--border-strong)] p-4">
              <h3 className="m-0 text-sm font-bold">
                Redondeo práctico{' '}
                <span className="font-normal text-[var(--muted)]">
                  ·{' '}
                  {r.forma === 'liquido'
                    ? `jeringa, paso ${fmtPaso(r.red.paso)} mL (${r.red.auto ? 'automático' : 'manual'})`
                    : r.forma === 'gotas'
                      ? 'gotas enteras'
                      : `fracción ${fmtNum(r.red.paso, 2, 0)}`}
                </span>
              </h3>

              {r.red.cero ? (
                <p className="mt-2 mb-0 text-sm font-semibold text-[var(--danger)]">
                  El cálculo exacto es menor que medio paso: el redondeo daría 0. Elija un paso menor o una
                  presentación más adecuada.
                </p>
              ) : (
                <>
                  <p className="tabular-nums my-1.5 text-2xl font-extrabold">
                    {r.forma === 'liquido' ? (
                      <>
                        {fmtVolPaso(r.red.volToma!, r.red.paso)}{' '}
                        <span className="text-base font-bold">mL{r.unica ? '' : '/toma'}</span>
                      </>
                    ) : r.forma === 'gotas' ? (
                      <>
                        {fmtGotas(r.red.cantidadToma!)}{' '}
                        <span className="text-sm font-semibold text-[var(--muted)]">
                          (≈ {fmtVol(r.red.volEqMlToma!)} mL)
                        </span>
                      </>
                    ) : (
                      <>{fmtSolido(r.red.cantidadToma!, r.forma)}</>
                    )}
                    {!r.unica && (
                      <span className="ml-2 text-lg font-bold text-[var(--primary)]">· {r.frecEtiqueta}</span>
                    )}
                  </p>

                  <dl className="m-0 grid grid-cols-2 gap-2">
                    <KvItem
                      label={r.unica ? 'Dosis real' : 'Dosis real por toma'}
                      value={`${fmtDosis(r.red.realToma!)} ${r.unidad}`}
                    />
                    {!r.unica && (
                      <KvItem label="Dosis real diaria" value={`${fmtDosis(r.red.realDia!)} ${r.unidad}/día`} />
                    )}
                    <KvItem
                      label={r.unica ? 'Real por kg' : 'Real por kg y día'}
                      value={
                        r.unica
                          ? `${fmtPorKg(r.red.realKgToma!)} ${r.unidad}/kg`
                          : `${fmtPorKg(r.red.realKgDia!)} ${r.unidad}/kg/día`
                      }
                    />
                    {!r.unica && (
                      <KvItem
                        label="Real por kg y toma"
                        value={`${fmtPorKg(r.red.realKgToma!)} ${r.unidad}/kg/toma`}
                      />
                    )}
                    {!r.unica && (
                      <KvItem
                        label={FORMAS[r.forma].esSolido ? 'Cantidad diaria real' : 'Volumen diario real'}
                        value={
                          r.forma === 'liquido'
                            ? `${fmtVolPaso(r.red.volDia!, r.red.paso)} mL/día`
                            : r.forma === 'gotas'
                              ? `${fmtGotas(r.red.cantidadDia!)}/día`
                              : `${fmtSolido(r.red.cantidadDia!, r.forma)}/día`
                        }
                      />
                    )}
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-2">
                      <dt className="text-xs font-semibold text-[var(--muted)]">Desviación vs. objetivo</dt>
                      <dd className="tabular-nums mt-0.5 mb-0 text-base font-bold">
                        <DesviacionBadge desv={r.red.desv!} />
                      </dd>
                    </div>
                  </dl>

                  {r.jeringa && (
                    <SyringeVisual
                      jeringa={r.jeringa}
                      alerta={superaTope}
                      etiquetaExtra={r.forma === 'gotas' ? fmtGotas(r.red.cantidadToma!) : undefined}
                    />
                  )}
                </>
              )}
            </div>
          )}

          {/* TARJETA DURACIÓN Y ENVASES */}
          {r.duracion && (
            <div className="clinical-card p-3.5 text-sm">
              <h3 className="m-0 mb-2 text-sm font-bold">
                Duración del tratamiento · {r.duracion.dias} días ({r.duracion.totalTomas} tomas)
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <KvItem
                  label="Total necesario"
                  value={
                    r.forma === 'gotas' && r.duracion.volMlReferencia
                      ? `${fmtGotas(r.duracion.cantidadReferencia)} (≈ ${fmtVol(r.duracion.volMlReferencia)} mL)`
                      : fmtCantidadForma(r.duracion.cantidadReferencia, r.forma, { minDec: 0 })
                  }
                />
                {r.duracion.envase && (
                  <KvItem
                    label={`Envases de ${fmtEntrada(r.duracion.envase.tamano)} ${
                      FORMAS[r.forma].esSolido ? FORMAS[r.forma].plural : 'mL'
                    }`}
                    value={`${r.duracion.envase.unidadesEnvase} ${
                      r.duracion.envase.unidadesEnvase === 1
                        ? FORMAS[r.forma].envaseSingular
                        : FORMAS[r.forma].envasePlural
                    }`}
                  />
                )}
              </div>
              {r.duracion.envase && (
                <p
                  className={`mt-2 mb-0 text-xs ${
                    r.duracion.envase.justo ? 'font-bold text-[var(--warn)]' : 'text-[var(--muted)]'
                  }`}
                >
                  Total en envases: {fmtEntrada(r.duracion.envase.cantidadTotalComprada)}{' '}
                  {FORMAS[r.forma].esSolido ? FORMAS[r.forma].plural : 'mL'} · sobrante estimado:{' '}
                  {fmtNum(r.duracion.envase.sobrante, 1, 0)}{' '}
                  {FORMAS[r.forma].esSolido ? FORMAS[r.forma].plural : 'mL'}
                  {r.duracion.envase.justo
                    ? ' (margen muy justo: tenga en cuenta el espacio muerto o posibles derrames).'
                    : '.'}
                </p>
              )}
            </div>
          )}

          {/* NOTA DE DILUCIÓN / EDAD MÍNIMA */}
          {(r.dilucionNota || r.edadMinima) && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--info-bg)] px-3.5 py-2.5 text-xs">
              {r.dilucionNota && (
                <p className="m-0">
                  <strong>Administración / dilución:</strong> {r.dilucionNota}
                </p>
              )}
              {r.edadMinima && (
                <p className={`${r.dilucionNota ? 'mt-1' : 'm-0'} mb-0 text-[var(--muted)]`}>
                  <strong>Edad mínima orientativa:</strong> {r.edadMinima}
                </p>
              )}
            </div>
          )}

          {/* LÍMITES OK */}
          {((r.topes.toma && !r.topes.toma.supera) || (r.topes.dia && !r.topes.dia.supera)) && (
            <div className="rounded-xl border border-[var(--ok-border)] bg-[var(--ok-bg)] px-3.5 py-2.5 text-sm">
              <p className="m-0 mb-1 flex items-center gap-1.5 font-bold text-[var(--ok)]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Dentro de los límites configurados
              </p>
              {r.topes.toma && !r.topes.toma.supera && (
                <p className="tabular-nums my-0.5">
                  ✓ Por toma: {fmtDosis(r.dosisToma)} {r.unidad} ≤ {fmtDosis(r.topes.toma.max)} {r.unidad} (
                  {fmtNum(r.topes.toma.pct, 0, 0)} % del tope).
                </p>
              )}
              {r.topes.dia && !r.topes.dia.supera && (
                <p className="tabular-nums my-0.5">
                  ✓ Diaria: {fmtDosis(r.dosisDia)} {r.unidad}/día ≤ {fmtDosis(r.topes.dia.max)} {r.unidad}/día (
                  {fmtNum(r.topes.dia.pct, 0, 0)} % del tope)
                  {r.topes.dia.origenTope === 'por-kg' && r.topes.dia.maxPorKg
                    ? ` · tope/kg: ${fmtEntrada(r.topes.dia.maxPorKg)} ${r.unidad}/kg/d`
                    : ''}
                  .
                </p>
              )}
            </div>
          )}

          {/* AVISOS ORIENTATIVOS */}
          {res.avisos.length > 0 && (
            <ul className="m-0 grid list-none gap-2 p-0 text-sm">
              {res.avisos.map((a, i) => (
                <li
                  key={i}
                  className={`rounded-xl border px-3 py-2 ${
                    a.nivel === 'alto'
                      ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] font-semibold'
                      : a.nivel === 'aviso'
                        ? 'border-[var(--warn-border)] bg-[var(--warn-bg)]'
                        : 'border-[var(--border)] bg-[var(--info-bg)]'
                  }`}
                >
                  <span
                    className={`mr-1.5 font-extrabold ${
                      a.nivel === 'alto'
                        ? 'text-[var(--danger)]'
                        : a.nivel === 'aviso'
                          ? 'text-[var(--warn)]'
                          : 'text-[var(--primary)]'
                    }`}
                  >
                    {a.nivel === 'alto' ? '!!' : a.nivel === 'aviso' ? '!' : 'i'}
                  </span>
                  {a.msg}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {/* ACCIONES PRINCIPALES */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          disabled={!ok}
          onClick={() => void handleCopiarClinico()}
          className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-3.5 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${
            copiadoClinico === 'ok'
              ? 'border-[var(--ok-border)] bg-[var(--ok-bg)] text-[var(--ok)]'
              : 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-text)] hover:bg-[var(--primary-hover)]'
          }`}
        >
          {copiadoClinico === 'ok' ? <Check className="h-4 w-4" /> : <ClipboardCopy className="h-4 w-4" />}
          {copiadoClinico === 'ok' ? 'Resumen copiado' : 'Copiar resumen clínico'}
        </button>

        <button
          type="button"
          disabled={!ok || !res.pautaFamilia || res.pautaFamilia.bloqueadoPorTope}
          title={res.pautaFamilia?.motivoBloqueo}
          onClick={() => void handleCopiarFamilia()}
          className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-3.5 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${
            copiadoFamilia === 'ok'
              ? 'border-[var(--ok-border)] bg-[var(--ok-bg)] text-[var(--ok)]'
              : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--primary)]'
          }`}
        >
          {copiadoFamilia === 'ok' ? <Check className="h-4 w-4" /> : <UserRoundCheck className="h-4 w-4" />}
          {copiadoFamilia === 'ok' ? 'Pauta familia copiada' : 'Copiar pauta familia'}
        </button>
      </div>

      {ok && res.pautaFamilia?.bloqueadoPorTope && res.pautaFamilia.motivoBloqueo && (
        <p className="m-0 rounded-lg border border-[var(--danger-border)] bg-[var(--danger-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--danger)]">
          Bloqueo de seguridad para familia: {res.pautaFamilia.motivoBloqueo}
        </p>
      )}

      {/* ACCIONES DE FLUJO DE CONSULTA */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button
          type="button"
          disabled={!ok}
          onClick={handleAdd}
          className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-50 ${
            anadidoFlash
              ? 'border-[var(--ok-border)] bg-[var(--ok-bg)] text-[var(--ok)]'
              : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--primary)]'
          }`}
        >
          {anadidoFlash ? <Check className="h-3.5 w-3.5" /> : <ListPlus className="h-3.5 w-3.5" />}
          {anadidoFlash ? 'Añadido' : 'Añadir a consulta'}
        </button>

        <button
          type="button"
          onClick={onSameWeightNewDrug}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-bold text-[var(--text)] hover:border-[var(--primary)]"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Otro fármaco
        </button>

        <button
          type="button"
          disabled={!ok}
          onClick={onPrint}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-bold text-[var(--text)] hover:border-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Printer className="h-3.5 w-3.5" />
          Imprimir
        </button>

        <button
          type="button"
          onClick={onClearAll}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-bold text-[var(--text)] hover:border-[var(--danger-border)] hover:text-[var(--danger)]"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Limpiar todo
        </button>
      </div>

      {/* DESPLEGABLE TEXTO A COPIAR */}
      <details
        className="clinical-card p-3.5"
        open={abrirTexto}
        onToggle={(e) => setAbrirTexto((e.target as HTMLDetailsElement).open)}
      >
        <summary className="cursor-pointer text-sm font-bold">Ver texto clínico y pauta para familia</summary>
        <div className="mt-2.5 space-y-2.5">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
              Resumen historia clínica (ISMP)
            </p>
            <pre className="m-0 whitespace-pre-wrap break-words rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-2.5 font-mono text-xs">
              {ok ? res.resumen : '—'}
            </pre>
          </div>
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
              Instrucción orientativa para familia
            </p>
            <pre className="m-0 whitespace-pre-wrap break-words rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-2.5 font-mono text-xs">
              {ok && res.pautaFamilia?.texto ? res.pautaFamilia.texto : '—'}
            </pre>
          </div>
        </div>
      </details>

      {/* DESPLEGABLE DESARROLLO PASO A PASO */}
      <details className="clinical-card p-3.5">
        <summary className="cursor-pointer text-sm font-bold">Desarrollo paso a paso (auditoría)</summary>
        <div className="mt-2.5">
          {ok ? (
            <>
              <ol className="tabular-nums m-0 grid gap-2 pl-5 text-sm">
                {res.pasos.map((p, idx) => (
                  <li key={idx}>
                    <span className="block text-xs font-bold">{p.t}</span>
                    <code className="mt-0.5 block whitespace-pre-wrap break-words rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-1.5 font-mono text-xs">
                      {p.f}
                    </code>
                  </li>
                ))}
              </ol>
              <p className="mt-2 mb-0 text-xs text-[var(--muted)]">
                Cálculo interno con precisión completa; los valores mostrados están redondeados para su lectura.
              </p>
            </>
          ) : (
            <p className="m-0 text-sm text-[var(--muted)]">Complete los datos para ver el desarrollo.</p>
          )}
        </div>
      </details>
    </div>
  );
}

function KvItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-2">
      <dt className="text-xs font-semibold text-[var(--muted)]">{label}</dt>
      <dd className="tabular-nums mt-0.5 mb-0 break-words text-base font-bold">{value}</dd>
    </div>
  );
}

function DesviacionBadge({ desv }: { desv: number }) {
  const ad = Math.abs(redondear(desv, 1));
  const cls =
    ad > CONFIG.DESV_ALTA_PCT
      ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger)]'
      : ad > CONFIG.DESV_AVISO_PCT
        ? 'border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn)]'
        : 'border-[var(--ok-border)] bg-[var(--ok-bg)] text-[var(--ok)]';
  return <span className={`inline-block rounded-full border px-2 py-0.5 text-sm font-extrabold ${cls}`}>{fmtPct(desv)}</span>;
}

import type { FormaFarmaceutica, UnidadDosis } from '../types/drug';
import type { ConcentracionCalculada } from '../types/calculation';
import { FORMAS, UNIDADES_CONC, UNIDADES_DOSIS, esUnidadConc, esUnidadDosis } from './constants';

/** Elimina ruido binario de coma flotante (p. ej., 0,1 + 0,2). 12 cifras significativas. */
export function limpiar(x: number): number {
  return typeof x === 'number' && Number.isFinite(x) ? parseFloat(x.toPrecision(12)) : x;
}

/**
 * Redondeo decimal "half-up" (0,5 se aleja del cero) sin artefactos binarios:
 * desplaza la coma en notación exponencial en lugar de multiplicar.
 */
export function redondear(x: number, decimales: number): number {
  if (typeof x !== 'number' || !Number.isFinite(x)) return x;
  const c = limpiar(x);
  if (c === 0) return 0;
  const signo = c < 0 ? -1 : 1;
  const partes = Math.abs(c).toExponential().split('e');
  const desplazado = Math.round(Number(partes[0] + 'e' + (Number(partes[1]) + decimales)));
  if (!Number.isFinite(desplazado)) return x;
  const partes2 = desplazado.toExponential().split('e');
  const r = signo * Number(partes2[0] + 'e' + (Number(partes2[1]) - decimales));
  return r === 0 ? 0 : r;
}

/** Formatea en español (coma decimal, punto de miles). */
export function fmtNum(x: number, maxDec: number, minDec = 0): string {
  if (typeof x !== 'number' || !Number.isFinite(x)) return '—';
  const r = redondear(x, maxDec);
  const neg = r < 0;
  const txt = Math.abs(r).toFixed(maxDec);
  const partes = txt.split('.');
  let ent = partes[0];
  let dec = partes[1] || '';
  while (dec.length > minDec && dec.charAt(dec.length - 1) === '0') {
    dec = dec.slice(0, -1);
  }
  ent = ent.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (neg ? '-' : '') + ent + (dec ? ',' + dec : '');
}

export function decimalesSignificativos(x: number, cifras: number): number {
  const a = Math.abs(limpiar(x));
  if (!a || !Number.isFinite(a)) return 0;
  const exp = Math.floor(Math.log10(a));
  return Math.max(0, cifras - 1 - exp);
}

export function decimalesMagnitud(x: number): number {
  const a = Math.abs(x);
  if (a >= 100) return 1;
  if (a >= 10) return 2;
  if (a >= 1) return 3;
  return Math.min(6, decimalesSignificativos(a, 3));
}

export function decimalesDePaso(paso: number): number {
  const s = String(paso);
  const i = s.indexOf('.');
  return Math.max(1, i === -1 ? 0 : s.length - i - 1);
}

export const fmtEntrada = (x: number): string => fmtNum(x, 6, 0);
export const fmtDosis = (x: number): string => fmtNum(x, decimalesMagnitud(x), 0);
export const fmtPorKg = (x: number): string => fmtNum(x, Math.min(6, decimalesSignificativos(x, 3)), 0);
export const fmtVol = (x: number, minDec = 1): string => fmtNum(x, 2, minDec);
export const fmtVolPaso = (x: number, paso: number, minDec?: number): string => {
  const d = decimalesDePaso(paso);
  return fmtNum(x, d, minDec === undefined ? d : minDec);
};
export const fmtPaso = (p: number): string => fmtNum(p, 2, 1);

export function fmtPct(x: number, minDec = 1): string {
  const r = redondear(x, 1);
  if (r === 0) return fmtNum(0, 1, minDec) + ' %';
  return (r > 0 ? '+' : '-') + fmtNum(Math.abs(r), 1, minDec) + ' %';
}

/** Formatea fracciones de comprimidos o sobres de forma legible (p. ej. ½, ¾, 1½). */
export function fmtSolido(cantidad: number, forma: FormaFarmaceutica, paraOrden = false): string {
  const info = FORMAS[forma];
  const c = limpiar(cantidad);
  const entero = Math.floor(c);
  const resto = limpiar(c - entero);

  let cantTxt: string;
  if (paraOrden) {
    cantTxt = fmtNum(c, 2, 0);
  } else if (Math.abs(resto - 0.5) < 1e-6) {
    cantTxt = entero > 0 ? `${entero}½` : '½';
  } else if (Math.abs(resto - 0.25) < 1e-6) {
    cantTxt = entero > 0 ? `${entero}¼` : '¼';
  } else if (Math.abs(resto - 0.75) < 1e-6) {
    cantTxt = entero > 0 ? `${entero}¾` : '¾';
  } else {
    cantTxt = fmtNum(c, 2, 0);
  }

  const esSingular = Math.abs(c - 1) < 1e-6 || c < 1;
  return `${cantTxt} ${esSingular ? info.singular : info.plural}`;
}

export function fmtGotas(n: number): string {
  const r = redondear(n, 0);
  return `${fmtNum(r, 0, 0)} ${r === 1 ? 'gota' : 'gotas'}`;
}

export interface ResultadoParseDecimal {
  vacio: boolean;
  valido: boolean;
  valor: number | null;
  msg: string;
}

/**
 * Interpreta un número escrito con coma o punto decimal.
 * Rechaza separadores de miles ambiguos como «1.500» para evitar errores de 1.000×.
 */
export function parseDecimal(raw: unknown): ResultadoParseDecimal {
  const s = raw === null || raw === undefined ? '' : String(raw).trim().replace(/\s+/g, '');
  if (s === '') return { vacio: true, valido: false, valor: null, msg: '' };
  if (/^[+-]?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) {
    return {
      vacio: false,
      valido: false,
      valor: NaN,
      msg:
        'formato ambiguo («' +
        s +
        '» puede leerse como miles). Escriba sin separador de miles (p. ej., 1500) o use coma decimal (p. ej., 1,5).'
    };
  }
  if (!/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(s)) {
    return {
      vacio: false,
      valido: false,
      valor: NaN,
      msg: 'número no válido. Use solo cifras y una coma (o punto) decimal, sin separador de miles.'
    };
  }
  const v = Number(s.replace(',', '.'));
  if (!Number.isFinite(v)) return { vacio: false, valido: false, valor: NaN, msg: 'número no válido.' };
  return { vacio: false, valido: true, valor: v, msg: '' };
}

export const mayus = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
export const esNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
export const etiquetaPersonalizada = (n: number): string => (24 % n === 0 ? `c/${24 / n} h` : `${n} tomas/día`);
export const tomasTxt = (n: number): string => (n === 1 ? '1 toma/día' : `${n} tomas/día`);

/** Unidad segura para órdenes (ISMP / Joint Commission): evita «UI». */
export function unidadOrden(u: UnidadDosis): string {
  return u === 'UI' ? 'unidades internacionales' : u;
}

export interface DescripcionConcentracion {
  texto: string;
  incompatible: boolean;
}

export function describirConcentracion(e: {
  forma?: FormaFarmaceutica;
  concCantidad?: string | number;
  concUnidad?: string;
  concVolumen?: string | number;
  unidadDosis?: string;
  gotasPorMl?: string | number;
}): DescripcionConcentracion | null {
  const forma = e.forma || 'liquido';
  const esSolido = FORMAS[forma].esSolido;
  if (!esUnidadConc(e.concUnidad)) return null;
  if (esSolido && e.concUnidad === '%') return null;
  const uc = UNIDADES_CONC[e.concUnidad];
  const ud = esUnidadDosis(e.unidadDosis) ? UNIDADES_DOSIS[e.unidadDosis] : null;
  const cant = parseDecimal(e.concCantidad);
  const vol =
    esSolido || e.concUnidad === '%'
      ? { valido: true, valor: 1 }
      : parseDecimal(e.concVolumen);

  if (!cant.valido || !vol.valido || !esNum(cant.valor) || !esNum(vol.valor) || cant.valor <= 0 || vol.valor <= 0) {
    return null;
  }

  const sufBase = esSolido ? `/${FORMAS[forma].singular}` : '/mL';
  const nat = uc.natural;
  const porBaseNat = limpiar((cant.valor * uc.aBase) / UNIDADES_DOSIS[nat].aBase / vol.valor);
  let texto = `${fmtDosis(porBaseNat)} ${nat}${sufBase}`;
  if (e.concUnidad === '%') {
    texto = `${fmtEntrada(cant.valor)} % p/v = ${texto}`;
  }

  let incompatible = false;
  if (ud && ud.dim !== uc.dim) {
    incompatible = true;
  } else if (ud && esUnidadDosis(e.unidadDosis) && e.unidadDosis !== nat) {
    const enDosis = limpiar((cant.valor * uc.aBase) / ud.aBase / vol.valor);
    texto += ` = ${fmtDosis(enDosis)} ${e.unidadDosis}${sufBase}`;
  }

  if (forma === 'gotas') {
    const g = parseDecimal(e.gotasPorMl);
    if (g.valido && esNum(g.valor) && g.valor > 0) {
      const targetUnit = ud && !incompatible && esUnidadDosis(e.unidadDosis) ? e.unidadDosis : nat;
      const porMlTarget =
        ud && !incompatible && esUnidadDosis(e.unidadDosis)
          ? limpiar((cant.valor * uc.aBase) / ud.aBase / vol.valor)
          : porBaseNat;
      const porGota = limpiar(porMlTarget / g.valor);
      texto += ` (${fmtDosis(porGota)} ${targetUnit}/gota)`;
    }
  }

  return { texto, incompatible };
}

export function textoPresentacion(
  c: ConcentracionCalculada,
  forma: FormaFarmaceutica = 'liquido',
  paraOrden = false
): string {
  const esSolido = FORMAS[forma].esSolido;
  const u = paraOrden && c.unidad === 'UI' ? 'unidades internacionales' : UNIDADES_CONC[c.unidad].etiqueta;
  if (esSolido) {
    return `${fmtEntrada(c.cantidad)} ${u}/${FORMAS[forma].singular}`;
  }
  if (c.unidad === '%') return `${fmtEntrada(c.cantidad)} % p/v`;
  const base = `${fmtEntrada(c.cantidad)} ${u}/${c.volumen === 1 ? '' : `${fmtEntrada(c.volumen)} `}mL`;
  if (forma === 'gotas' && c.gotasPorMl) {
    return `${base} (${fmtEntrada(c.gotasPorMl)} gotas/mL)`;
  }
  return base;
}

export function numACampo(v: number | string | undefined | null): string {
  if (v === undefined || v === null || v === '') return '';
  return String(v).replace('.', ',');
}

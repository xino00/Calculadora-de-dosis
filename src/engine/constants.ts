import type {
  FormaFarmaceutica,
  FraccionSolido,
  FrecuenciaId,
  UnidadConc,
  UnidadDosis,
  ViaAdministracion
} from '../types/drug';

export const CONFIG = Object.freeze({
  PESO_AVISO_MIN_KG: 1,
  PESO_AVISO_MAX_KG: 50,
  PESO_EXTREMO_KG: 150,
  VOL_ORAL_AVISO_ML: 15,
  VOL_PEQUENO_AVISO_ML: 0.2,
  GOTAS_AVISO_MAX: 40,
  SOLIDOS_AVISO_MAX: 4,
  DESV_AVISO_PCT: 5,
  DESV_ALTA_PCT: 10,
  PASO_AUTO_UMBRAL_ML: 5,
  PASO_AUTO_MENOR_ML: 0.1,
  PASO_AUTO_MAYOR_ML: 0.5,
  PASOS_MANUALES_ML: [0.05, 0.1, 0.2, 0.5, 1] as readonly number[],
  FRACCIONES_SOLIDO: [1, 0.5, 0.25] as readonly FraccionSolido[],
  JERINGAS_ML: [1, 2, 5, 10, 20] as readonly number[],
  MAX_TOMAS_DIA: 24,
  MAX_DIAS_TRATAMIENTO: 365
});

export interface InfoUnidadDosis {
  dim: 'masa' | 'ui';
  aBase: number;
}

export const UNIDADES_DOSIS: Record<UnidadDosis, InfoUnidadDosis> = Object.freeze({
  mg: { dim: 'masa', aBase: 1000 },
  mcg: { dim: 'masa', aBase: 1 },
  UI: { dim: 'ui', aBase: 1 }
});

export interface InfoUnidadConc {
  dim: 'masa' | 'ui';
  aBase: number;
  natural: UnidadDosis;
  etiqueta: string;
}

export const UNIDADES_CONC: Record<UnidadConc, InfoUnidadConc> = Object.freeze({
  mg: { dim: 'masa', aBase: 1000, natural: 'mg', etiqueta: 'mg' },
  mcg: { dim: 'masa', aBase: 1, natural: 'mcg', etiqueta: 'mcg' },
  g: { dim: 'masa', aBase: 1e6, natural: 'mg', etiqueta: 'g' },
  UI: { dim: 'ui', aBase: 1, natural: 'UI', etiqueta: 'UI' },
  '%': { dim: 'masa', aBase: 10000, natural: 'mg', etiqueta: '% p/v' }
});

export interface InfoFrecuencia {
  tomas: number | null;
  etiqueta: string | null;
  larga: string | null;
  unica?: boolean;
}

export const FRECUENCIAS: Record<FrecuenciaId, InfoFrecuencia> = Object.freeze({
  unica: { tomas: 1, etiqueta: 'Dosis única', larga: 'dosis única', unica: true },
  c24: { tomas: 1, etiqueta: 'c/24 h', larga: 'cada 24 horas' },
  c12: { tomas: 2, etiqueta: 'c/12 h', larga: 'cada 12 horas' },
  c8: { tomas: 3, etiqueta: 'c/8 h', larga: 'cada 8 horas' },
  c6: { tomas: 4, etiqueta: 'c/6 h', larga: 'cada 6 horas' },
  c4: { tomas: 6, etiqueta: 'c/4 h', larga: 'cada 4 horas' },
  personalizada: { tomas: null, etiqueta: null, larga: null }
});

export interface InfoForma {
  etiqueta: string;
  singular: string;
  plural: string;
  envaseSingular: string;
  envasePlural: string;
  esSolido: boolean;
}

export const FORMAS: Record<FormaFarmaceutica, InfoForma> = Object.freeze({
  liquido: {
    etiqueta: 'Líquido / suspensión (mL)',
    singular: 'mL',
    plural: 'mL',
    envaseSingular: 'frasco',
    envasePlural: 'frascos',
    esSolido: false
  },
  gotas: {
    etiqueta: 'Gotas orales (gotas/mL)',
    singular: 'gota',
    plural: 'gotas',
    envaseSingular: 'frasco',
    envasePlural: 'frascos',
    esSolido: false
  },
  comprimido: {
    etiqueta: 'Comprimidos',
    singular: 'comprimido',
    plural: 'comprimidos',
    envaseSingular: 'caja',
    envasePlural: 'cajas',
    esSolido: true
  },
  sobre: {
    etiqueta: 'Sobres',
    singular: 'sobre',
    plural: 'sobres',
    envaseSingular: 'caja',
    envasePlural: 'cajas',
    esSolido: true
  }
});

export interface InfoVia {
  corta: string;
  larga: string;
  parenteral: boolean;
}

export const VIAS: Record<ViaAdministracion, InfoVia> = Object.freeze({
  VO: { corta: 'VO', larga: 'vía oral', parenteral: false },
  IV: { corta: 'IV', larga: 'vía intravenosa', parenteral: true },
  IM: { corta: 'IM', larga: 'vía intramuscular', parenteral: true },
  SC: { corta: 'SC', larga: 'vía subcutánea', parenteral: true },
  Rectal: { corta: 'Rectal', larga: 'vía rectal', parenteral: false },
  IN: { corta: 'IN', larga: 'vía intranasal', parenteral: false },
  Neb: { corta: 'Neb', larga: 'nebulización', parenteral: false },
  SL: { corta: 'SL', larga: 'vía sublingual', parenteral: false }
});

export const LISTA_VIAS: readonly ViaAdministracion[] = Object.freeze([
  'VO',
  'IV',
  'IM',
  'SC',
  'Rectal',
  'IN',
  'Neb',
  'SL'
]);

export function esVia(v: unknown): v is ViaAdministracion {
  return typeof v === 'string' && Object.prototype.hasOwnProperty.call(VIAS, v);
}

export function esUnidadDosis(v: unknown): v is UnidadDosis {
  return typeof v === 'string' && Object.prototype.hasOwnProperty.call(UNIDADES_DOSIS, v);
}

export function esUnidadConc(v: unknown): v is UnidadConc {
  return typeof v === 'string' && Object.prototype.hasOwnProperty.call(UNIDADES_CONC, v);
}

export function esFrecuencia(v: unknown): v is FrecuenciaId {
  return typeof v === 'string' && Object.prototype.hasOwnProperty.call(FRECUENCIAS, v);
}

export function esForma(v: unknown): v is FormaFarmaceutica {
  return typeof v === 'string' && Object.prototype.hasOwnProperty.call(FORMAS, v);
}

import type {
  BasePauta,
  FormaFarmaceutica,
  FraccionSolido,
  FrecuenciaId,
  UnidadConc,
  UnidadDosis,
  UnidadPeso,
  ViaAdministracion
} from './drug';

export type ModoCalculadora = 'calcular' | 'comprobar';

export type NivelAviso = 'info' | 'aviso' | 'alto';

export interface CampoEstado {
  error?: string;
  aviso?: string;
}

export interface ErrorCalculo {
  campo: string;
  msg: string;
}

export interface AvisoCalculo {
  nivel: NivelAviso;
  msg: string;
}

export interface PasoCalculo {
  t: string;
  f: string;
}

export interface EntradaCalculo {
  farmaco?: string;
  indicacionNombre?: string;
  forma?: FormaFarmaceutica;
  via?: ViaAdministracion;
  peso?: string | number;
  unidadPeso?: UnidadPeso;
  dosis?: string | number;
  unidadDosis?: UnidadDosis | string;
  base?: BasePauta | '' | string;
  concCantidad?: string | number;
  concUnidad?: UnidadConc | string;
  concVolumen?: string | number;
  gotasPorMl?: string | number;
  fraccionSolido?: FraccionSolido | string | number;
  frecuencia?: FrecuenciaId | '' | string;
  tomas?: string | number;
  paso?: 'auto' | string | number;
  maxToma?: string | number;
  maxDia?: string | number;
  maxDiaPorKg?: string | number;
  pesoMinimoKg?: number | null;
  altoRiesgo?: boolean;
  edadMinima?: string;
  dilucionNota?: string;
  /** Rango terapéutico opcional procedente del vademécum (en unidadDosis/kg/(día o toma)). */
  rangoMin?: number | null;
  rangoMax?: number | null;
  rangoBase?: BasePauta | null;
  rangoUnidad?: UnidadDosis | null;
  /** Duración y envase opcionales. */
  duracionDias?: string | number;
  tamanoEnvase?: string | number;
}

export interface EntradaInversa {
  farmaco?: string;
  indicacionNombre?: string;
  forma?: FormaFarmaceutica;
  via?: ViaAdministracion;
  peso?: string | number;
  unidadPeso?: UnidadPeso;
  /** Volumen en mL (si líquido), gotas (si gotas) o unidades (si comprimido/sobre) por toma. */
  cantidadToma?: string | number;
  concCantidad?: string | number;
  concUnidad?: UnidadConc | string;
  concVolumen?: string | number;
  gotasPorMl?: string | number;
  unidadSalida?: UnidadDosis | string;
  frecuencia?: FrecuenciaId | '' | string;
  tomas?: string | number;
  maxToma?: string | number;
  maxDia?: string | number;
  maxDiaPorKg?: string | number;
  pesoMinimoKg?: number | null;
  altoRiesgo?: boolean;
  edadMinima?: string;
  dilucionNota?: string;
  rangoMin?: number | null;
  rangoMax?: number | null;
  rangoBase?: BasePauta | null;
  rangoUnidad?: UnidadDosis | null;
  duracionDias?: string | number;
  tamanoEnvase?: string | number;
}

export interface ConcentracionCalculada {
  cantidad: number;
  unidad: UnidadConc;
  volumen: number;
  /** Concentración expresada en unidad de la dosis por 1 mL (líquido/gotas) o por 1 unidad (sólido). */
  porUnidadBase: number;
  /** Alias compatible con la versión original para líquidos (por 1 mL). */
  porMl: number;
  porMlNatural: number;
  unidadNatural: UnidadDosis;
  gotasPorMl?: number;
}

export interface RedondeoResultado {
  paso: number;
  auto: boolean;
  cociente: number;
  k: number;
  cero: boolean;
  /** Para líquido: mL por toma. Para gotas: gotas por toma. Para sólidos: unidades por toma. */
  cantidadToma?: number;
  cantidadDia?: number;
  /** Alias compatible para líquidos (mL por toma / día). */
  volToma?: number;
  volDia?: number;
  /** Para gotas: equivalente en mL del nº redondeado de gotas. */
  volEqMlToma?: number;
  realToma?: number;
  realDia?: number;
  realKgToma?: number;
  realKgDia?: number;
  desv?: number;
}

export interface ReferenciaHaciaAbajo {
  paso: number;
  /** mL (líquido), gotas (gotas) o unidades (sólidos). */
  vol: number;
  dosisToma: number;
  dosisDia: number;
}

export interface TopeTomaResultado {
  max: number;
  supera: boolean;
  vol: number;
  abajo: ReferenciaHaciaAbajo;
  kg: number;
  pct: number;
  exceso?: number;
  excesoPct?: number;
  superaRedondeo: boolean;
}

export interface TopeDiaResultado {
  max: number;
  maxAbsoluto?: number;
  maxPorKg?: number;
  maxPorKgCalculado?: number;
  origenTope?: 'absoluto' | 'por-kg' | 'ambos';
  supera: boolean;
  volDia: number;
  tomaMax: number;
  volToma: number;
  abajo: ReferenciaHaciaAbajo;
  kg: number;
  pct: number;
  exceso?: number;
  excesoPct?: number;
  superaRedondeo: boolean;
}

export interface RangoTerapeuticoResultado {
  min: number;
  max: number;
  base: BasePauta;
  unidad: UnidadDosis;
  valorEvaluado: number;
  estado: 'ok' | 'bajo' | 'alto';
}

export interface DuracionResultado {
  dias: number;
  totalTomas: number;
  cantidadTotalExacta: number;
  cantidadTotalRed: number | null;
  cantidadReferencia: number;
  /** En gotas, volumen total en mL necesario para calcular frascos. */
  volMlReferencia?: number;
  envase?: {
    tamano: number;
    unidadesEnvase: number;
    cantidadTotalComprada: number;
    sobrante: number;
    justo: boolean;
  };
}

export interface EspecificacionJeringa {
  capacidad: number | null;
  pasoMayor: number;
  pasoMenor: number;
  pct: number;
  vol: number;
  exceso: boolean;
}

export interface PautaFamilia {
  texto: string;
  bloqueadoPorTope: boolean;
  motivoBloqueo?: string;
}

export interface ResultadoNumerico {
  modo: ModoCalculadora;
  forma: FormaFarmaceutica;
  via: ViaAdministracion;
  altoRiesgo: boolean;
  edadMinima: string;
  dilucionNota: string;
  farmaco: string;
  indicacionNombre: string;
  peso: number;
  pesoEntrada: number;
  unidadPeso: UnidadPeso;
  unidad: UnidadDosis;
  base: BasePauta;
  dosisEntrada: number;
  n: number;
  frecuencia: FrecuenciaId;
  frecEtiqueta: string;
  unica: boolean;
  conc: ConcentracionCalculada;
  dosisDia: number;
  dosisToma: number;
  porKgDia: number;
  porKgToma: number;
  /** Volumen exacto en mL (para líquidos y gotas). Para sólidos, coincide con unidadesToma para compatibilidad interna. */
  volToma: number;
  volDia: number;
  /** Cantidad exacta en la unidad de administración: mL (líquido), gotas (gotas) o comprimidos/sobres (sólido). */
  cantidadToma: number;
  cantidadDia: number;
  red: RedondeoResultado;
  topes: {
    toma: TopeTomaResultado | null;
    dia: TopeDiaResultado | null;
  };
  rango: RangoTerapeuticoResultado | null;
  duracion: DuracionResultado | null;
  jeringa: EspecificacionJeringa | null;
}

export interface ResultadoCalculo {
  estado: 'incompleto' | 'error' | 'ok';
  faltan: string[];
  errores: ErrorCalculo[];
  avisos: AvisoCalculo[];
  campos: Record<string, CampoEstado>;
  r: ResultadoNumerico | null;
  pasos: PasoCalculo[];
  resumen: string;
  pautaFamilia: PautaFamilia | null;
}

export interface ConsultaItem {
  id: string;
  titulo: string;
  resumen: string;
  pautaFamilia: string;
  alertaTope: boolean;
  modo: ModoCalculadora;
  pesoKg: number;
  hora: string;
}

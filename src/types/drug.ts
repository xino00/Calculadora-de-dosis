export type UnidadDosis = 'mg' | 'mcg' | 'UI';
export type UnidadConc = 'mg' | 'mcg' | 'g' | 'UI' | '%';
export type UnidadPeso = 'kg' | 'g';
export type BasePauta = 'dia' | 'toma';
export type FrecuenciaId =
  | 'unica'
  | 'c24'
  | 'c12'
  | 'c8'
  | 'c6'
  | 'c4'
  | 'personalizada';

export type FormaFarmaceutica = 'liquido' | 'gotas' | 'comprimido' | 'sobre';

/** Vía de administración explícita. */
export type ViaAdministracion = 'VO' | 'IV' | 'IM' | 'SC' | 'Rectal' | 'IN' | 'Neb' | 'SL';

/** Fracción mínima permitida para formas sólidas (1 = entero, 0.5 = medio, 0.25 = cuarto). */
export type FraccionSolido = 1 | 0.5 | 0.25;

export interface DrugIndication {
  id: string;
  nombre: string;
  /** Vía de administración principal para esta indicación. */
  via?: ViaAdministracion;
  /** Rango terapéutico recomendado en unidadDosis/kg/(día o toma). */
  dosisMin: number;
  dosisMax: number;
  /** Dosis habitual sugerida dentro del rango (editable por el clínico). */
  dosisTipica: number;
  unidadDosis: UnidadDosis;
  base: BasePauta;
  frecuenciaDefault: FrecuenciaId;
  tomasDefault?: number;
  frecuenciasPermitidas?: FrecuenciaId[];
  /** Topes máximos de referencia (en unidadDosis). Editables siempre por el clínico. */
  maxToma?: number;
  maxDia?: number;
  /** Tope máximo diario por kg (se aplica el menor junto con maxDia si ambos existen). */
  maxDiaPorKg?: number;
  edadMinima?: string;
  pesoMinimoKg?: number;
  dilucionNota?: string;
  duracionTipicaDias?: number;
  nota?: string;
}

export interface DrugPresentation {
  id: string;
  nombre: string;
  forma: FormaFarmaceutica;
  via?: ViaAdministracion;
  /** Para líquidos y gotas: cantidad / volumen en mL. Para sólidos: cantidad por unidad (volumen = 1). */
  concCantidad: number;
  concUnidad: UnidadConc;
  /** En líquidos/gotas, volumen de referencia en mL (se ignora si concUnidad === '%'). En sólidos se fija en 1 unidad. */
  concVolumen?: number;
  /** Solo para forma === 'gotas': equivalencia exacta del gotero (p. ej. 20, 25, 30, 40 gotas/mL). */
  gotasPorMl?: number;
  /** Solo para forma === 'comprimido' | 'sobre': fraccionamiento máximo permitido. */
  fraccionable?: FraccionSolido;
  /** Tamaño habitual del envase (mL para líquidos/gotas; unidades para comprimidos/sobres). */
  tamanoEnvase?: number;
  nota?: string;
}

export interface Drug {
  id: string;
  nombre: string;
  principioActivo: string;
  categoria: string;
  /** Nombres comerciales habituales en España para facilitar la búsqueda. */
  aliasComerciales?: string[];
  /** Marca de fármaco de alto riesgo (ISMP). */
  altoRiesgo?: boolean;
  /** false hasta revisión documentada frente a ficha técnica vigente (CIMA-AEMPS). */
  revisado: boolean;
  fuente?: string;
  revisadoPor?: string;
  fechaRevision?: string;
  notasGenerales?: string;
  indicaciones: DrugIndication[];
  presentaciones: DrugPresentation[];
}

export interface CatalogMeta {
  origen: 'seed' | 'local-import' | 'remote';
  nombreOrigen: string;
  actualizadoEn?: string;
  totalFarmacos: number;
}

/**
 * Interfaz de repositorio desacoplada para el vademécum.
 * Permite sustituir el almacenamiento local por Supabase, una API REST o un
 * conector externo sin modificar la interfaz ni el motor de cálculo.
 */
export interface DrugRepository {
  getAll(): Promise<Drug[]>;
  getById(id: string): Promise<Drug | undefined>;
  search(query: string): Promise<Drug[]>;
  getMeta(): Promise<CatalogMeta>;
  importCatalog?(drugs: Drug[], nombreOrigen?: string): Promise<void>;
  resetToSeed?(): Promise<void>;
}

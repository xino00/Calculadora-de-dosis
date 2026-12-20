import type { Drug, DrugIndication, DrugPresentation } from '../types/drug';
import { esForma, esFrecuencia, esUnidadConc, esUnidadDosis, esVia } from '../engine/constants';

export interface ResultadoValidacionCatalogo {
  valido: boolean;
  drugs: Drug[];
  errores: string[];
}

function esPositivo(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v > 0;
}

function validarIndicacion(raw: unknown, ctx: string, errores: string[]): DrugIndication | null {
  if (!raw || typeof raw !== 'object') {
    errores.push(`${ctx}: indicación no es un objeto.`);
    return null;
  }
  const o = raw as Record<string, unknown>;
  if (typeof o.id !== 'string' || !o.id.trim()) errores.push(`${ctx}: falta "id" de indicación.`);
  if (typeof o.nombre !== 'string' || !o.nombre.trim()) errores.push(`${ctx}: falta "nombre" de indicación.`);
  if (!esPositivo(o.dosisMin) || !esPositivo(o.dosisMax) || !esPositivo(o.dosisTipica)) {
    errores.push(`${ctx}: dosisMin, dosisMax y dosisTipica deben ser números positivos.`);
  } else if (o.dosisMax < o.dosisMin) {
    errores.push(`${ctx}: dosisMax no puede ser menor que dosisMin.`);
  }
  if (!esUnidadDosis(o.unidadDosis)) errores.push(`${ctx}: unidadDosis no válida.`);
  if (o.base !== 'dia' && o.base !== 'toma') errores.push(`${ctx}: base debe ser "dia" o "toma".`);
  if (!esFrecuencia(o.frecuenciaDefault)) errores.push(`${ctx}: frecuenciaDefault no válida.`);
  if (o.via !== undefined && !esVia(o.via)) errores.push(`${ctx}: via no válida.`);
  if (o.maxDiaPorKg !== undefined && !esPositivo(o.maxDiaPorKg)) errores.push(`${ctx}: maxDiaPorKg debe ser > 0.`);
  if (o.pesoMinimoKg !== undefined && !esPositivo(o.pesoMinimoKg)) errores.push(`${ctx}: pesoMinimoKg debe ser > 0.`);
  if (errores.length) return null;

  return {
    id: String(o.id).trim(),
    nombre: String(o.nombre).trim(),
    via: esVia(o.via) ? o.via : undefined,
    dosisMin: o.dosisMin as number,
    dosisMax: o.dosisMax as number,
    dosisTipica: o.dosisTipica as number,
    unidadDosis: o.unidadDosis as DrugIndication['unidadDosis'],
    base: o.base as DrugIndication['base'],
    frecuenciaDefault: o.frecuenciaDefault as DrugIndication['frecuenciaDefault'],
    tomasDefault: esPositivo(o.tomasDefault) ? o.tomasDefault : undefined,
    frecuenciasPermitidas: Array.isArray(o.frecuenciasPermitidas)
      ? o.frecuenciasPermitidas.filter(esFrecuencia)
      : undefined,
    maxToma: esPositivo(o.maxToma) ? o.maxToma : undefined,
    maxDia: esPositivo(o.maxDia) ? o.maxDia : undefined,
    maxDiaPorKg: esPositivo(o.maxDiaPorKg) ? o.maxDiaPorKg : undefined,
    edadMinima: typeof o.edadMinima === 'string' && o.edadMinima.trim() ? o.edadMinima.trim() : undefined,
    pesoMinimoKg: esPositivo(o.pesoMinimoKg) ? o.pesoMinimoKg : undefined,
    dilucionNota: typeof o.dilucionNota === 'string' && o.dilucionNota.trim() ? o.dilucionNota.trim() : undefined,
    duracionTipicaDias: esPositivo(o.duracionTipicaDias) ? o.duracionTipicaDias : undefined,
    nota: typeof o.nota === 'string' ? o.nota.trim() : undefined
  };
}

function validarPresentacion(raw: unknown, ctx: string, errores: string[]): DrugPresentation | null {
  if (!raw || typeof raw !== 'object') {
    errores.push(`${ctx}: presentación no es un objeto.`);
    return null;
  }
  const o = raw as Record<string, unknown>;
  if (typeof o.id !== 'string' || !o.id.trim()) errores.push(`${ctx}: falta "id" de presentación.`);
  if (typeof o.nombre !== 'string' || !o.nombre.trim()) errores.push(`${ctx}: falta "nombre" de presentación.`);
  if (!esForma(o.forma)) errores.push(`${ctx}: forma no válida (liquido|gotas|comprimido|sobre).`);
  if (!esPositivo(o.concCantidad)) errores.push(`${ctx}: concCantidad debe ser > 0.`);
  if (!esUnidadConc(o.concUnidad)) errores.push(`${ctx}: concUnidad no válida.`);
  if (o.forma === 'gotas' && !esPositivo(o.gotasPorMl)) {
    errores.push(`${ctx}: las presentaciones en gotas requieren gotasPorMl > 0.`);
  }
  if ((o.forma === 'liquido' || o.forma === 'gotas') && o.concUnidad !== '%' && !esPositivo(o.concVolumen ?? 1)) {
    errores.push(`${ctx}: concVolumen debe ser > 0.`);
  }
  if (o.via !== undefined && !esVia(o.via)) errores.push(`${ctx}: via no válida en presentación.`);
  if (errores.length) return null;

  const frac = o.fraccionable;
  const fraccionable = frac === 1 || frac === 0.5 || frac === 0.25 ? frac : undefined;

  return {
    id: String(o.id).trim(),
    nombre: String(o.nombre).trim(),
    forma: o.forma as DrugPresentation['forma'],
    via: esVia(o.via) ? o.via : undefined,
    concCantidad: o.concCantidad as number,
    concUnidad: o.concUnidad as DrugPresentation['concUnidad'],
    concVolumen: esPositivo(o.concVolumen) ? o.concVolumen : 1,
    gotasPorMl: esPositivo(o.gotasPorMl) ? o.gotasPorMl : undefined,
    fraccionable,
    tamanoEnvase: esPositivo(o.tamanoEnvase) ? o.tamanoEnvase : undefined,
    nota: typeof o.nota === 'string' ? o.nota.trim() : undefined
  };
}

/** Valida un JSON externo (array de Drug o `{ drugs: Drug[] }`). */
export function validarCatalogoJson(raw: unknown): ResultadoValidacionCatalogo {
  const errores: string[] = [];
  const lista = Array.isArray(raw)
    ? raw
    : raw && typeof raw === 'object' && Array.isArray((raw as { drugs?: unknown }).drugs)
      ? (raw as { drugs: unknown[] }).drugs
      : null;

  if (!lista) {
    return {
      valido: false,
      drugs: [],
      errores: ['El JSON debe ser un array de fármacos ([...]) o un objeto con la propiedad "drugs".']
    };
  }
  if (lista.length === 0) {
    return { valido: false, drugs: [], errores: ['El catálogo no contiene ningún fármaco.'] };
  }

  const drugs: Drug[] = [];
  const idsVistos = new Set<string>();

  lista.forEach((item, idx) => {
    const ctx = `Fármaco #${idx + 1}`;
    const errsItem: string[] = [];
    if (!item || typeof item !== 'object') {
      errores.push(`${ctx}: debe ser un objeto.`);
      return;
    }
    const o = item as Record<string, unknown>;
    const id = typeof o.id === 'string' ? o.id.trim() : '';
    const nombre = typeof o.nombre === 'string' ? o.nombre.trim() : '';
    if (!id) errsItem.push(`${ctx}: falta "id".`);
    else if (idsVistos.has(id)) errsItem.push(`${ctx}: id duplicado ("${id}").`);
    if (!nombre) errsItem.push(`${ctx}: falta "nombre".`);

    const indicacionesRaw = Array.isArray(o.indicaciones) ? o.indicaciones : [];
    const presentacionesRaw = Array.isArray(o.presentaciones) ? o.presentaciones : [];
    if (indicacionesRaw.length === 0) errsItem.push(`${ctx} (${nombre || id}): necesita al menos 1 indicación.`);
    if (presentacionesRaw.length === 0) errsItem.push(`${ctx} (${nombre || id}): necesita al menos 1 presentación.`);

    const indicaciones: DrugIndication[] = [];
    indicacionesRaw.forEach((ind, i) => {
      const eInd: string[] = [];
      const parsed = validarIndicacion(ind, `${ctx} (${nombre || id}) · Indicación #${i + 1}`, eInd);
      if (parsed) indicaciones.push(parsed);
      else errsItem.push(...eInd);
    });

    const presentaciones: DrugPresentation[] = [];
    presentacionesRaw.forEach((pres, i) => {
      const ePres: string[] = [];
      const parsed = validarPresentacion(pres, `${ctx} (${nombre || id}) · Presentación #${i + 1}`, ePres);
      if (parsed) presentaciones.push(parsed);
      else errsItem.push(...ePres);
    });

    if (errsItem.length) {
      errores.push(...errsItem);
      return;
    }

    idsVistos.add(id);
    const aliasComerciales = Array.isArray(o.aliasComerciales)
      ? o.aliasComerciales.filter((a): a is string => typeof a === 'string' && a.trim().length > 0).map((a) => a.trim())
      : undefined;
    drugs.push({
      id,
      nombre,
      principioActivo: typeof o.principioActivo === 'string' && o.principioActivo.trim() ? o.principioActivo.trim() : nombre,
      categoria: typeof o.categoria === 'string' && o.categoria.trim() ? o.categoria.trim() : 'General',
      aliasComerciales: aliasComerciales && aliasComerciales.length > 0 ? aliasComerciales : undefined,
      altoRiesgo: o.altoRiesgo === true ? true : undefined,
      revisado: o.revisado === true,
      fuente: typeof o.fuente === 'string' ? o.fuente.trim() : undefined,
      revisadoPor: typeof o.revisadoPor === 'string' ? o.revisadoPor.trim() : undefined,
      fechaRevision: typeof o.fechaRevision === 'string' ? o.fechaRevision.trim() : undefined,
      notasGenerales: typeof o.notasGenerales === 'string' ? o.notasGenerales.trim() : undefined,
      indicaciones,
      presentaciones
    });
  });

  return { valido: errores.length === 0 && drugs.length > 0, drugs, errores };
}

function escaparCsv(valor: unknown): string {
  const s = valor === undefined || valor === null ? '' : String(valor);
  if (/[;"\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

/**
 * Exporta el catálogo como CSV con BOM UTF-8 y separador `;` (compatible con Excel en español).
 * Genera una fila por cada combinación fármaco × indicación × presentación para facilitar la auditoría clínica.
 */
export function exportarCatalogoCsv(drugs: Drug[]): string {
  const cabeceras = [
    'id_farmaco',
    'nombre',
    'principio_activo',
    'categoria',
    'alias_comerciales',
    'alto_riesgo',
    'revisado',
    'id_indicacion',
    'indicacion',
    'via_indicacion',
    'dosis_min',
    'dosis_tipica',
    'dosis_max',
    'unidad_dosis',
    'base',
    'frecuencia_default',
    'max_toma',
    'max_dia',
    'max_dia_por_kg',
    'edad_minima',
    'peso_minimo_kg',
    'dilucion_nota',
    'duracion_dias',
    'nota_indicacion',
    'id_presentacion',
    'presentacion',
    'forma',
    'via_presentacion',
    'conc_cantidad',
    'conc_unidad',
    'conc_volumen',
    'gotas_por_ml',
    'fraccionable',
    'tamano_envase',
    'fuente',
    'revisado_por',
    'fecha_revision'
  ];

  const filas: string[] = [cabeceras.join(';')];
  for (const d of drugs) {
    for (const ind of d.indicaciones) {
      for (const pres of d.presentaciones) {
        filas.push(
          [
            d.id,
            d.nombre,
            d.principioActivo,
            d.categoria,
            (d.aliasComerciales || []).join(', '),
            d.altoRiesgo ? 'SI' : 'NO',
            d.revisado ? 'SI' : 'NO',
            ind.id,
            ind.nombre,
            ind.via || 'VO',
            ind.dosisMin,
            ind.dosisTipica,
            ind.dosisMax,
            ind.unidadDosis,
            ind.base,
            ind.frecuenciaDefault,
            ind.maxToma ?? '',
            ind.maxDia ?? '',
            ind.maxDiaPorKg ?? '',
            ind.edadMinima ?? '',
            ind.pesoMinimoKg ?? '',
            ind.dilucionNota ?? '',
            ind.duracionTipicaDias ?? '',
            ind.nota ?? '',
            pres.id,
            pres.nombre,
            pres.forma,
            pres.via || ind.via || 'VO',
            pres.concCantidad,
            pres.concUnidad,
            pres.concVolumen ?? '',
            pres.gotasPorMl ?? '',
            pres.fraccionable ?? '',
            pres.tamanoEnvase ?? '',
            d.fuente ?? '',
            d.revisadoPor ?? '',
            d.fechaRevision ?? ''
          ]
            .map(escaparCsv)
            .join(';')
        );
      }
    }
  }
  return '\uFEFF' + filas.join('\r\n');
}

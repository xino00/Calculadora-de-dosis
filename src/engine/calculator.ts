import type {
  BasePauta,
  FormaFarmaceutica,
  FraccionSolido,
  FrecuenciaId,
  UnidadConc,
  UnidadDosis,
  UnidadPeso,
  ViaAdministracion
} from '../types/drug';
import type {
  AvisoCalculo,
  DuracionResultado,
  EntradaCalculo,
  EntradaInversa,
  EspecificacionJeringa,
  PasoCalculo,
  PautaFamilia,
  RangoTerapeuticoResultado,
  RedondeoResultado,
  ResultadoCalculo,
  ResultadoNumerico,
  TopeDiaResultado,
  TopeTomaResultado
} from '../types/calculation';
import {
  CONFIG,
  FORMAS,
  FRECUENCIAS,
  UNIDADES_CONC,
  UNIDADES_DOSIS,
  VIAS,
  esForma,
  esFrecuencia,
  esUnidadConc,
  esUnidadDosis,
  esVia
} from './constants';
import {
  esNum,
  etiquetaPersonalizada,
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
  limpiar,
  mayus,
  parseDecimal,
  redondear,
  textoPresentacion,
  tomasTxt,
  unidadOrden
} from './format';

/** Selecciona la jeringa oral más adecuada para un volumen dado (mL). */
export function seleccionarJeringa(volMl: number): EspecificacionJeringa | null {
  if (!esNum(volMl) || volMl <= 0) return null;
  const specs: Record<number, { pasoMayor: number; pasoMenor: number }> = {
    1: { pasoMayor: 0.2, pasoMenor: 0.05 },
    2: { pasoMayor: 0.5, pasoMenor: 0.1 },
    5: { pasoMayor: 1, pasoMenor: 0.2 },
    10: { pasoMayor: 2, pasoMenor: 0.5 },
    20: { pasoMayor: 5, pasoMenor: 1 }
  };
  for (const cap of CONFIG.JERINGAS_ML) {
    if (volMl <= cap * (1 + 1e-9)) {
      const s = specs[cap];
      return {
        capacidad: cap,
        pasoMayor: s.pasoMayor,
        pasoMenor: s.pasoMenor,
        pct: Math.min(100, limpiar((volMl / cap) * 100)),
        vol: limpiar(volMl),
        exceso: false
      };
    }
  }
  return {
    capacidad: null,
    pasoMayor: 5,
    pasoMenor: 1,
    pct: 100,
    vol: limpiar(volMl),
    exceso: true
  };
}

function evaluarRango(
  rangoMin: number | null | undefined,
  rangoMax: number | null | undefined,
  rangoBase: BasePauta | null | undefined,
  rangoUnidad: UnidadDosis | null | undefined,
  unidadActual: UnidadDosis,
  porKgDia: number,
  porKgToma: number
): RangoTerapeuticoResultado | null {
  if (!esNum(rangoMin) || !esNum(rangoMax) || !rangoBase || !rangoUnidad) return null;
  if (rangoMin <= 0 || rangoMax <= 0 || rangoMax < rangoMin) return null;
  if (UNIDADES_DOSIS[rangoUnidad].dim !== UNIDADES_DOSIS[unidadActual].dim) return null;

  const factor = UNIDADES_DOSIS[rangoUnidad].aBase / UNIDADES_DOSIS[unidadActual].aBase;
  const minConv = limpiar(rangoMin * factor);
  const maxConv = limpiar(rangoMax * factor);
  const valorEvaluado = rangoBase === 'dia' ? porKgDia : porKgToma;
  const tol = 1e-6;
  let estado: 'ok' | 'bajo' | 'alto' = 'ok';
  if (valorEvaluado < minConv * (1 - tol)) estado = 'bajo';
  else if (valorEvaluado > maxConv * (1 + tol)) estado = 'alto';

  return {
    min: minConv,
    max: maxConv,
    base: rangoBase,
    unidad: unidadActual,
    valorEvaluado,
    estado
  };
}

function calcularDuracion(
  forma: FormaFarmaceutica,
  cantidadTomaExacta: number,
  cantidadTomaRed: number | null,
  n: number,
  unica: boolean,
  dias: number | null,
  tamanoEnvase: number | null,
  gotasPorMl?: number
): DuracionResultado | null {
  if (!esNum(dias) || dias <= 0 || unica) return null;
  const totalTomas = limpiar(dias * n);
  const cantidadTotalExacta = limpiar(cantidadTomaExacta * totalTomas);
  const cantidadTotalRed =
    esNum(cantidadTomaRed) && cantidadTomaRed > 0 ? limpiar(cantidadTomaRed * totalTomas) : null;
  const cantidadReferencia = cantidadTotalRed !== null ? cantidadTotalRed : cantidadTotalExacta;

  const volMlReferencia =
    forma === 'gotas' && esNum(gotasPorMl) && gotasPorMl > 0
      ? limpiar(cantidadReferencia / gotasPorMl)
      : undefined;

  const res: DuracionResultado = {
    dias,
    totalTomas,
    cantidadTotalExacta,
    cantidadTotalRed,
    cantidadReferencia,
    volMlReferencia
  };

  if (esNum(tamanoEnvase) && tamanoEnvase > 0) {
    const baseEnvase = forma === 'gotas' && esNum(volMlReferencia) ? volMlReferencia : cantidadReferencia;
    const dosisRef =
      forma === 'gotas' && esNum(gotasPorMl) && gotasPorMl > 0
        ? limpiar((cantidadTomaRed ?? cantidadTomaExacta) / gotasPorMl)
        : cantidadTomaRed ?? cantidadTomaExacta;
    const unidadesEnvase = Math.ceil(limpiar(baseEnvase / tamanoEnvase));
    const cantidadTotalComprada = limpiar(unidadesEnvase * tamanoEnvase);
    const sobrante = limpiar(cantidadTotalComprada - baseEnvase);
    const justo = sobrante < dosisRef * (1 - 1e-6);
    res.envase = {
      tamano: tamanoEnvase,
      unidadesEnvase,
      cantidadTotalComprada,
      sobrante,
      justo
    };
  }

  return res;
}

function crearContenedor(): ResultadoCalculo {
  return {
    estado: 'incompleto',
    faltan: [],
    errores: [],
    avisos: [],
    campos: {},
    r: null,
    pasos: [],
    resumen: '',
    pautaFamilia: null
  };
}

function validarPeso(
  raw: string | number | undefined,
  unidadPeso: UnidadPeso,
  res: ResultadoCalculo,
  marcar: (campo: string, tipo: 'error' | 'aviso', msg: string) => void,
  error: (campo: string, msg: string) => void,
  aviso: (msg: string, nivel?: AvisoCalculo['nivel'], campo?: string) => void
): { pesoKg: number | null; pesoEntrada: number | null } {
  const p = parseDecimal(raw);
  if (p.vacio) {
    res.faltan.push('peso');
    return { pesoKg: null, pesoEntrada: null };
  }
  if (!p.valido || !esNum(p.valor)) {
    error('peso', 'Peso: ' + p.msg);
    return { pesoKg: NaN, pesoEntrada: NaN };
  }
  if (p.valor <= 0) {
    error('peso', `El peso debe ser mayor que 0 ${unidadPeso}.`);
    return { pesoKg: NaN, pesoEntrada: NaN };
  }

  const pesoEntrada = p.valor;
  const pesoKg = unidadPeso === 'g' ? limpiar(pesoEntrada / 1000) : pesoEntrada;

  if (unidadPeso === 'g' && pesoEntrada < 100) {
    aviso(
      `Ha introducido ${fmtEntrada(pesoEntrada)} g (= ${fmtNum(pesoKg, 3, 0)} kg): compruebe si quería seleccionar «kg» en lugar de «g».`,
      'alto',
      'peso'
    );
  } else if (pesoKg > CONFIG.PESO_EXTREMO_KG) {
    aviso(
      `Peso muy elevado (> ${fmtEntrada(CONFIG.PESO_EXTREMO_KG)} kg): compruebe si ha introducido gramos en lugar de kilogramos (puede cambiar la unidad a «g»).`,
      'alto',
      'peso'
    );
  } else if (pesoKg < CONFIG.PESO_AVISO_MIN_KG) {
    aviso(
      `Peso < ${fmtEntrada(CONFIG.PESO_AVISO_MIN_KG)} kg: compruebe el dato (¿gramos en lugar de kg?) y use referencias neonatales específicas.`,
      'aviso',
      'peso'
    );
  } else if (pesoKg > CONFIG.PESO_AVISO_MAX_KG) {
    aviso(
      `Peso > ${fmtEntrada(CONFIG.PESO_AVISO_MAX_KG)} kg: compruebe el dato; con pesos altos la dosis por kg puede superar la dosis máxima de adulto.`,
      'aviso',
      'peso'
    );
  }

  void marcar;
  return { pesoKg, pesoEntrada };
}

/**
 * MOTOR PRINCIPAL (Modo Calcular: peso + dosis/kg → volumen / gotas / comprimidos).
 * Mantiene compatibilidad total con la API y resultados del motor original.
 */
export function calcular(entrada: EntradaCalculo = {}): ResultadoCalculo {
  const e = entrada || {};
  const res = crearContenedor();
  const marcar = (campo: string, tipo: 'error' | 'aviso', msg: string) => {
    if (!res.campos[campo]) res.campos[campo] = {};
    if (!res.campos[campo][tipo]) res.campos[campo][tipo] = msg;
  };
  const error = (campo: string, msg: string) => {
    res.errores.push({ campo, msg });
    marcar(campo, 'error', msg);
  };
  const aviso = (msg: string, nivel: AvisoCalculo['nivel'] = 'aviso', campo?: string) => {
    res.avisos.push({ nivel, msg });
    if (campo) marcar(campo, 'aviso', msg);
  };

  function leer(
    campo: keyof EntradaCalculo,
    nombre: string,
    opciones?: { requerido?: boolean; msgCero?: string }
  ): number | null {
    const op = opciones || {};
    const p = parseDecimal(e[campo]);
    if (p.vacio) {
      if (op.requerido !== false) res.faltan.push(nombre);
      return null;
    }
    if (!p.valido || !esNum(p.valor)) {
      error(String(campo), mayus(nombre) + ': ' + p.msg);
      return NaN;
    }
    if (p.valor <= 0) {
      error(String(campo), op.msgCero || mayus(nombre) + ': debe ser mayor que 0.');
      return NaN;
    }
    return p.valor;
  }

  /* 1. Forma farmacéutica, vía y peso */
  const forma: FormaFarmaceutica = esForma(e.forma) ? e.forma : 'liquido';
  const via: ViaAdministracion = esVia(e.via) ? e.via : 'VO';
  const esSolido = FORMAS[forma].esSolido;
  const unidadPeso: UnidadPeso = e.unidadPeso === 'g' ? 'g' : 'kg';
  const { pesoKg, pesoEntrada } = validarPeso(e.peso, unidadPeso, res, marcar, error, aviso);

  /* 2. Dosis y base */
  const unidadDosis: UnidadDosis | null = esUnidadDosis(e.unidadDosis) ? e.unidadDosis : null;
  if (!unidadDosis) error('unidadDosis', 'Unidad de dosis no válida.');
  const dosis = leer('dosis', 'dosis');
  const base: BasePauta | null = e.base === 'dia' || e.base === 'toma' ? e.base : null;
  if (!base) res.faltan.push('pauta por kg y DÍA o por kg y TOMA');

  /* 3. Concentración */
  const concUnidad: UnidadConc | null = esUnidadConc(e.concUnidad) ? e.concUnidad : null;
  if (!concUnidad) error('concUnidad', 'Unidad de concentración no válida.');
  if (esSolido && concUnidad === '%') {
    error('concUnidad', `La unidad % p/v no aplica a ${FORMAS[forma].plural}. Use mg, mcg, g o UI.`);
  }
  const concCant = leer(
    'concCantidad',
    esSolido ? `cantidad por ${FORMAS[forma].singular}` : 'cantidad de la concentración'
  );
  const esPct = concUnidad === '%';
  const concVol = esSolido || esPct ? 1 : leer('concVolumen', 'volumen de la presentación');

  let gotasPorMl: number | null = null;
  if (forma === 'gotas') {
    gotasPorMl = leer('gotasPorMl', 'equivalencia en gotas por mL');
  }

  if (unidadDosis && concUnidad && UNIDADES_DOSIS[unidadDosis].dim !== UNIDADES_CONC[concUnidad].dim) {
    error(
      'unidades',
      `Unidades incompatibles: la dosis está en ${unidadDosis} y la concentración en ${UNIDADES_CONC[concUnidad].etiqueta}. No se puede convertir entre masa y UI sin un factor específico del fármaco: revise las unidades.`
    );
  }

  /* 4. Frecuencia */
  let n: number | null = null;
  let frecEtiqueta = '';
  let unica = false;
  const frec: FrecuenciaId | null = esFrecuencia(e.frecuencia) ? e.frecuencia : null;
  if (!frec) {
    res.faltan.push('frecuencia');
  } else if (frec === 'personalizada') {
    const t = leer('tomas', 'número de tomas al día');
    if (esNum(t)) {
      if (!Number.isInteger(t) || t > CONFIG.MAX_TOMAS_DIA) {
        error('tomas', `Número de tomas al día: debe ser un número entero entre 1 y ${CONFIG.MAX_TOMAS_DIA}.`);
      } else {
        n = t;
        frecEtiqueta = etiquetaPersonalizada(t);
      }
    }
  } else {
    n = FRECUENCIAS[frec].tomas;
    frecEtiqueta = FRECUENCIAS[frec].etiqueta || '';
    unica = !!FRECUENCIAS[frec].unica;
  }

  /* 5. Paso de redondeo */
  let pasoAuto = true;
  let pasoManual: number | null = null;
  let fraccionSolido: FraccionSolido = forma === 'sobre' ? 1 : 0.5;
  if (esSolido) {
    if (e.fraccionSolido !== undefined && e.fraccionSolido !== null && e.fraccionSolido !== '') {
      const fv = Number(String(e.fraccionSolido).replace(',', '.'));
      if (fv === 1 || fv === 0.5 || fv === 0.25) fraccionSolido = fv;
      else error('fraccionSolido', 'Fraccionamiento no válido (use entero, ½ o ¼).');
    }
  } else if (forma === 'liquido') {
    if (e.paso !== undefined && e.paso !== null && e.paso !== '' && e.paso !== 'auto') {
      const pv = Number(String(e.paso).replace(',', '.'));
      if (!CONFIG.PASOS_MANUALES_ML.includes(pv)) error('paso', 'Paso de redondeo no válido.');
      else {
        pasoAuto = false;
        pasoManual = pv;
      }
    }
  }

  /* 6. Topes manuales y duración */
  const maxToma = leer('maxToma', 'dosis máxima por toma', { requerido: false });
  const maxDiaAbs = leer('maxDia', 'dosis máxima diaria', { requerido: false });
  const maxDiaPorKg = leer('maxDiaPorKg', 'dosis máxima diaria por kg', { requerido: false });

  const duracionDias = leer('duracionDias', 'duración del tratamiento (días)', { requerido: false });
  if (esNum(duracionDias) && (!Number.isInteger(duracionDias) || duracionDias > CONFIG.MAX_DIAS_TRATAMIENTO)) {
    error(
      'duracionDias',
      `Duración del tratamiento: debe ser un número entero entre 1 y ${CONFIG.MAX_DIAS_TRATAMIENTO} días.`
    );
  }
  const tamanoEnvase = leer(
    'tamanoEnvase',
    esSolido ? `unidades por ${FORMAS[forma].envaseSingular}` : 'volumen del frasco (mL)',
    { requerido: false }
  );

  if (res.errores.length) {
    res.estado = 'error';
    return res;
  }
  if (res.faltan.length || !esNum(pesoKg) || !esNum(pesoEntrada) || !esNum(dosis) || !unidadDosis || !base || !concUnidad || !esNum(concCant) || !esNum(concVol) || !frec || !esNum(n)) {
    res.estado = 'incompleto';
    return res;
  }

  /* 7. Concentración en unidad de dosis por unidad base (1 mL o 1 comp/sobre) */
  const UD = UNIDADES_DOSIS[unidadDosis];
  const UC = UNIDADES_CONC[concUnidad];
  const conc = limpiar((concCant * UC.aBase) / UD.aBase / concVol);
  const natural = UC.natural;
  const concNat = limpiar((concCant * UC.aBase) / UNIDADES_DOSIS[natural].aBase / concVol);

  /* 8. Dosis objetivo */
  let dosisDia: number;
  let dosisToma: number;
  let porKgDia: number;
  let porKgToma: number;
  if (base === 'dia') {
    dosisDia = limpiar(dosis * pesoKg);
    dosisToma = limpiar(dosisDia / n);
    porKgDia = dosis;
    porKgToma = limpiar(dosis / n);
  } else {
    dosisToma = limpiar(dosis * pesoKg);
    dosisDia = limpiar(dosisToma * n);
    porKgToma = dosis;
    porKgDia = limpiar(dosis * n);
  }

  /* 9. Cantidad exacta */
  const volToma = limpiar(dosisToma / conc);
  const volDia = limpiar(dosisDia / conc);
  const cantidadToma = forma === 'gotas' && esNum(gotasPorMl) ? limpiar(volToma * gotasPorMl) : volToma;
  const cantidadDia = forma === 'gotas' && esNum(gotasPorMl) ? limpiar(volDia * gotasPorMl) : volDia;

  if (![conc, dosisDia, dosisToma, volToma, volDia, cantidadToma, cantidadDia].every((v) => Number.isFinite(v) && v > 0)) {
    error('dosis', 'Los valores introducidos producen un resultado numérico fuera de rango.');
    res.estado = 'error';
    return res;
  }

  /* 10. Redondeo práctico */
  const pasoPara = (v: number): number => {
    if (forma === 'gotas') return 1;
    if (esSolido) return fraccionSolido;
    return pasoAuto ? (v < CONFIG.PASO_AUTO_UMBRAL_ML ? CONFIG.PASO_AUTO_MENOR_ML : CONFIG.PASO_AUTO_MAYOR_ML) : (pasoManual as number);
  };
  const paso = pasoPara(cantidadToma);
  const cociente = limpiar(cantidadToma / paso);
  const k = redondear(cociente, 0);
  const red: RedondeoResultado = {
    paso,
    auto: forma === 'liquido' ? pasoAuto : false,
    cociente,
    k,
    cero: k <= 0
  };
  if (!red.cero) {
    const cantRed = limpiar(k * paso);
    const cantDiaRed = limpiar(cantRed * n);
    red.cantidadToma = cantRed;
    red.cantidadDia = cantDiaRed;
    if (forma === 'gotas' && esNum(gotasPorMl)) {
      red.volEqMlToma = limpiar(cantRed / gotasPorMl);
      red.volToma = red.volEqMlToma;
      red.volDia = limpiar(red.volEqMlToma * n);
      red.realToma = limpiar(red.volEqMlToma * conc);
    } else {
      red.volToma = cantRed;
      red.volDia = cantDiaRed;
      red.realToma = limpiar(cantRed * conc);
    }
    red.realDia = limpiar(red.realToma * n);
    red.realKgToma = limpiar(red.realToma / pesoKg);
    red.realKgDia = limpiar(red.realDia / pesoKg);
    red.desv = limpiar(((red.realToma - dosisToma) / dosisToma) * 100);
  }

  /* 11. Límites manuales / de ficha técnica (nunca sustituyen el cálculo original) */
  const supera = (a: number, b: number) => a > b * (1 + 1e-9);
  const dosisDesdeCantidad = (cant: number): number =>
    forma === 'gotas' && esNum(gotasPorMl) ? limpiar((cant / gotasPorMl) * conc) : limpiar(cant * conc);
  const cantidadDesdeDosis = (d: number): number =>
    forma === 'gotas' && esNum(gotasPorMl) ? limpiar((d / conc) * gotasPorMl) : limpiar(d / conc);
  const haciaAbajo = (cantExacta: number) => {
    const p = pasoPara(cantExacta);
    const v = limpiar(Math.floor(limpiar(cantExacta / p)) * p);
    const dt = dosisDesdeCantidad(v);
    return { paso: p, vol: v, dosisToma: dt, dosisDia: limpiar(dt * n) };
  };

  const topes: { toma: TopeTomaResultado | null; dia: TopeDiaResultado | null } = { toma: null, dia: null };
  if (esNum(maxToma)) {
    const volCap = cantidadDesdeDosis(maxToma);
    const sup = supera(dosisToma, maxToma);
    const t: TopeTomaResultado = {
      max: maxToma,
      supera: sup,
      vol: volCap,
      abajo: haciaAbajo(volCap),
      kg: limpiar(maxToma / pesoKg),
      pct: limpiar((dosisToma / maxToma) * 100),
      superaRedondeo: !sup && !red.cero && esNum(red.realToma) && supera(red.realToma, maxToma)
    };
    if (sup) {
      t.exceso = limpiar(dosisToma - maxToma);
      t.excesoPct = limpiar((t.exceso / maxToma) * 100);
    }
    topes.toma = t;
  }
  const maxDiaDesdeKg = esNum(maxDiaPorKg) ? limpiar(maxDiaPorKg * pesoKg) : null;
  let maxDia: number | null = null;
  let origenTopeDia: TopeDiaResultado['origenTope'] | undefined;
  if (esNum(maxDiaAbs) && esNum(maxDiaDesdeKg)) {
    if (Math.abs(maxDiaAbs - maxDiaDesdeKg) <= 1e-6) {
      maxDia = maxDiaAbs;
      origenTopeDia = 'ambos';
    } else if (maxDiaDesdeKg < maxDiaAbs) {
      maxDia = maxDiaDesdeKg;
      origenTopeDia = 'por-kg';
    } else {
      maxDia = maxDiaAbs;
      origenTopeDia = 'absoluto';
    }
  } else if (esNum(maxDiaDesdeKg)) {
    maxDia = maxDiaDesdeKg;
    origenTopeDia = 'por-kg';
  } else if (esNum(maxDiaAbs)) {
    maxDia = maxDiaAbs;
    origenTopeDia = 'absoluto';
  }

  if (esNum(maxDia)) {
    const tomaMax = limpiar(maxDia / n);
    const volDiaCap = cantidadDesdeDosis(maxDia);
    const volTomaCap = cantidadDesdeDosis(tomaMax);
    const sup = supera(dosisDia, maxDia);
    const d: TopeDiaResultado = {
      max: maxDia,
      maxAbsoluto: esNum(maxDiaAbs) ? maxDiaAbs : undefined,
      maxPorKg: esNum(maxDiaPorKg) ? maxDiaPorKg : undefined,
      maxPorKgCalculado: esNum(maxDiaDesdeKg) ? maxDiaDesdeKg : undefined,
      origenTope: origenTopeDia,
      supera: sup,
      volDia: volDiaCap,
      tomaMax,
      volToma: volTomaCap,
      abajo: haciaAbajo(volTomaCap),
      kg: limpiar(maxDia / pesoKg),
      pct: limpiar((dosisDia / maxDia) * 100),
      superaRedondeo: !sup && !red.cero && esNum(red.realDia) && supera(red.realDia, maxDia)
    };
    if (sup) {
      d.exceso = limpiar(dosisDia - maxDia);
      d.excesoPct = limpiar((d.exceso / maxDia) * 100);
    }
    topes.dia = d;
  }

  /* 12. Rango terapéutico (vademécum) y duración */
  const rango = evaluarRango(
    e.rangoMin,
    e.rangoMax,
    e.rangoBase,
    e.rangoUnidad,
    unidadDosis,
    porKgDia,
    porKgToma
  );

  const duracion = calcularDuracion(
    forma,
    cantidadToma,
    red.cero ? null : (red.cantidadToma ?? null),
    n,
    unica,
    duracionDias,
    tamanoEnvase,
    gotasPorMl ?? undefined
  );

  /* 13. Avisos orientativos */
  if (esNum(e.pesoMinimoKg) && e.pesoMinimoKg > 0 && pesoKg < e.pesoMinimoKg) {
    aviso(
      `Peso inferior al mínimo orientativo para esta indicación (< ${fmtEntrada(e.pesoMinimoKg)} kg): verifique idoneidad en ficha técnica.`,
      'alto',
      'peso'
    );
  }
  if (rango && rango.estado === 'bajo') {
    aviso(
      `Dosis por debajo del rango de referencia (${fmtPorKg(rango.valorEvaluado)} vs. ${fmtEntrada(rango.min)}–${fmtEntrada(rango.max)} ${rango.unidad}/kg/${rango.base === 'dia' ? 'día' : 'toma'}): revise si es intencionado.`,
      'aviso'
    );
  } else if (rango && rango.estado === 'alto') {
    aviso(
      `Dosis por encima del rango de referencia (${fmtPorKg(rango.valorEvaluado)} vs. ${fmtEntrada(rango.min)}–${fmtEntrada(rango.max)} ${rango.unidad}/kg/${rango.base === 'dia' ? 'día' : 'toma'}): verifique indicación y seguridad.`,
      'alto'
    );
  }

  if (esNum(maxToma) && esNum(maxDia) && maxToma > maxDia) {
    aviso('El tope por toma introducido es mayor que el tope diario: revise los límites.', 'aviso');
  }

  if (forma === 'liquido') {
    if (via === 'VO' && volToma > CONFIG.VOL_ORAL_AVISO_ML) {
      aviso(
        `Si la vía es oral: ${fmtVol(volToma)} mL por toma supera ${fmtEntrada(CONFIG.VOL_ORAL_AVISO_ML)} mL. Compruebe la tolerancia y valore una presentación más concentrada o fraccionar la toma.`,
        'aviso'
      );
    }
    if (volToma < CONFIG.VOL_PEQUENO_AVISO_ML) {
      aviso(
        `Volumen por toma muy pequeño (< ${fmtVol(CONFIG.VOL_PEQUENO_AVISO_ML, 0)} mL): mayor riesgo de error de medida. Valore jeringa de 1 mL con graduación fina o una presentación menos concentrada.`,
        'aviso'
      );
    }
  } else if (forma === 'gotas') {
    if (!red.cero && esNum(red.cantidadToma) && red.cantidadToma > CONFIG.GOTAS_AVISO_MAX) {
      aviso(
        `Más de ${CONFIG.GOTAS_AVISO_MAX} gotas por toma (${fmtGotas(red.cantidadToma)} ≈ ${fmtVol(red.volEqMlToma || volToma)} mL): contar tantas gotas aumenta el riesgo de error. Valore medir el volumen en mL con jeringa.`,
        'aviso'
      );
    }
  } else if (esSolido) {
    if (forma === 'sobre' && fraccionSolido < 1) {
      aviso(
        'Fraccionar sobres puede causar pérdida o reparto desigual del polvo: compruebe si existe presentación líquida o de menor dosis.',
        'aviso'
      );
    }
    if (!red.cero && esNum(red.cantidadToma) && red.cantidadToma > CONFIG.SOLIDOS_AVISO_MAX) {
      aviso(
        `Más de ${CONFIG.SOLIDOS_AVISO_MAX} ${FORMAS[forma].plural} por toma: compruebe si existe una presentación de mayor dosis.`,
        'aviso'
      );
    }
  }

  if (red.cero) {
    if (forma === 'gotas') {
      aviso(
        `El cálculo exacto (${fmtNum(cantidadToma, 2, 0)} gotas) es menor que media gota: el redondeo daría 0 gotas. Revise la presentación o dilución.`,
        'alto'
      );
    } else if (esSolido) {
      aviso(
        `La dosis exacta (${fmtNum(cantidadToma, 2, 0)} ${FORMAS[forma].plural}) es menor que la mitad del fraccionamiento permitido (${fmtNum(paso, 2, 0)}): el redondeo daría 0. Valore presentación líquida o de menor dosis.`,
        'alto'
      );
    } else {
      aviso(
        `El volumen exacto (${fmtNum(volToma, 4, 0)} mL) es menor que medio paso de jeringa (${fmtPaso(paso)} mL): el redondeo daría 0 mL. Elija un paso menor.`,
        'alto'
      );
    }
  } else if (esNum(red.desv) && Math.abs(red.desv) > CONFIG.DESV_ALTA_PCT) {
    aviso(
      `Desviación por redondeo de ${fmtPct(red.desv)} (> ${CONFIG.DESV_ALTA_PCT} %): ${
        esSolido
          ? 'valore otra presentación o forma líquida.'
          : forma === 'gotas'
            ? 'valore medir con jeringa de precisión o cambiar de presentación.'
            : 'elija un paso de jeringa menor o una presentación más adecuada.'
      }`,
      'alto'
    );
  } else if (esNum(red.desv) && Math.abs(red.desv) > CONFIG.DESV_AVISO_PCT) {
    aviso(
      `Desviación por redondeo de ${fmtPct(red.desv)} (> ${CONFIG.DESV_AVISO_PCT} %): ${
        esSolido ? 'valore si la presentación es la más adecuada.' : 'valore un paso de medida menor.'
      }`,
      'aviso'
    );
  }

  if (unica && base === 'dia') {
    aviso(
      'Ha elegido «por kg y DÍA» con dosis única: se administra toda la dosis diaria en una sola toma. Compruebe que es lo pretendido.',
      'info'
    );
  }
  if (unica && esNum(duracionDias)) {
    aviso('Con «Dosis única» solo se administra una toma; la duración en días no se aplica.', 'info');
  }

  const volParaJeringa =
    forma === 'liquido'
      ? red.cero
        ? volToma
        : (red.volToma ?? volToma)
      : forma === 'gotas'
        ? red.cero
          ? volToma
          : (red.volEqMlToma ?? volToma)
        : null;

  const r: ResultadoNumerico = {
    modo: 'calcular',
    forma,
    via,
    altoRiesgo: Boolean(e.altoRiesgo),
    edadMinima: (e.edadMinima || '').toString().trim(),
    dilucionNota: (e.dilucionNota || '').toString().trim(),
    farmaco: (e.farmaco || '').toString().trim(),
    indicacionNombre: (e.indicacionNombre || '').toString().trim(),
    peso: pesoKg,
    pesoEntrada,
    unidadPeso,
    unidad: unidadDosis,
    base,
    dosisEntrada: dosis,
    n,
    frecuencia: frec,
    frecEtiqueta,
    unica,
    conc: {
      cantidad: concCant,
      unidad: concUnidad,
      volumen: concVol,
      porUnidadBase: conc,
      porMl: conc,
      porMlNatural: concNat,
      unidadNatural: natural,
      gotasPorMl: gotasPorMl ?? undefined
    },
    dosisDia,
    dosisToma,
    porKgDia,
    porKgToma,
    volToma,
    volDia,
    cantidadToma,
    cantidadDia,
    red,
    topes,
    rango,
    duracion,
    jeringa: volParaJeringa !== null ? seleccionarJeringa(volParaJeringa) : null
  };

  res.r = r;
  res.estado = 'ok';
  res.pasos = construirPasos(r);
  res.resumen = construirResumen(r);
  res.pautaFamilia = construirPautaFamilia(r);
  return res;
}

/**
 * VERIFICADOR INVERSO (Modo Comprobar: mL / gotas / comprimidos administrados → mg/kg/toma y mg/kg/día).
 */
export function calcularInverso(entrada: EntradaInversa = {}): ResultadoCalculo {
  const e = entrada || {};
  const res = crearContenedor();
  const marcar = (campo: string, tipo: 'error' | 'aviso', msg: string) => {
    if (!res.campos[campo]) res.campos[campo] = {};
    if (!res.campos[campo][tipo]) res.campos[campo][tipo] = msg;
  };
  const error = (campo: string, msg: string) => {
    res.errores.push({ campo, msg });
    marcar(campo, 'error', msg);
  };
  const aviso = (msg: string, nivel: AvisoCalculo['nivel'] = 'aviso', campo?: string) => {
    res.avisos.push({ nivel, msg });
    if (campo) marcar(campo, 'aviso', msg);
  };

  function leer(
    campo: keyof EntradaInversa,
    nombre: string,
    opciones?: { requerido?: boolean; msgCero?: string }
  ): number | null {
    const op = opciones || {};
    const p = parseDecimal(e[campo]);
    if (p.vacio) {
      if (op.requerido !== false) res.faltan.push(nombre);
      return null;
    }
    if (!p.valido || !esNum(p.valor)) {
      error(String(campo), mayus(nombre) + ': ' + p.msg);
      return NaN;
    }
    if (p.valor <= 0) {
      error(String(campo), op.msgCero || mayus(nombre) + ': debe ser mayor que 0.');
      return NaN;
    }
    return p.valor;
  }

  const forma: FormaFarmaceutica = esForma(e.forma) ? e.forma : 'liquido';
  const via: ViaAdministracion = esVia(e.via) ? e.via : 'VO';
  const esSolido = FORMAS[forma].esSolido;
  const unidadPeso: UnidadPeso = e.unidadPeso === 'g' ? 'g' : 'kg';
  const { pesoKg, pesoEntrada } = validarPeso(e.peso, unidadPeso, res, marcar, error, aviso);

  const nombreCantidad =
    forma === 'liquido'
      ? 'volumen por toma (mL)'
      : forma === 'gotas'
        ? 'número de gotas por toma'
        : `${FORMAS[forma].plural} por toma`;
  const cantidadToma = leer('cantidadToma', nombreCantidad);

  const concUnidad: UnidadConc | null = esUnidadConc(e.concUnidad) ? e.concUnidad : null;
  if (!concUnidad) error('concUnidad', 'Unidad de concentración no válida.');
  if (esSolido && concUnidad === '%') {
    error('concUnidad', `La unidad % p/v no aplica a ${FORMAS[forma].plural}. Use mg, mcg, g o UI.`);
  }
  const concCant = leer(
    'concCantidad',
    esSolido ? `cantidad por ${FORMAS[forma].singular}` : 'cantidad de la concentración'
  );
  const esPct = concUnidad === '%';
  const concVol = esSolido || esPct ? 1 : leer('concVolumen', 'volumen de la presentación');

  let gotasPorMl: number | null = null;
  if (forma === 'gotas') {
    gotasPorMl = leer('gotasPorMl', 'equivalencia en gotas por mL');
  }

  let unidadSalida: UnidadDosis | null = null;
  if (esUnidadDosis(e.unidadSalida)) {
    unidadSalida = e.unidadSalida;
  } else if (concUnidad) {
    unidadSalida = UNIDADES_CONC[concUnidad].natural;
  }
  if (!unidadSalida) error('unidadSalida', 'Unidad de dosis no válida.');
  if (unidadSalida && concUnidad && UNIDADES_DOSIS[unidadSalida].dim !== UNIDADES_CONC[concUnidad].dim) {
    error(
      'unidades',
      `Unidades incompatibles: la salida está en ${unidadSalida} y la concentración en ${UNIDADES_CONC[concUnidad].etiqueta}.`
    );
  }

  let n: number | null = null;
  let frecEtiqueta = '';
  let unica = false;
  const frec: FrecuenciaId | null = esFrecuencia(e.frecuencia) ? e.frecuencia : null;
  if (!frec) {
    res.faltan.push('frecuencia');
  } else if (frec === 'personalizada') {
    const t = leer('tomas', 'número de tomas al día');
    if (esNum(t)) {
      if (!Number.isInteger(t) || t > CONFIG.MAX_TOMAS_DIA) {
        error('tomas', `Número de tomas al día: debe ser un número entero entre 1 y ${CONFIG.MAX_TOMAS_DIA}.`);
      } else {
        n = t;
        frecEtiqueta = etiquetaPersonalizada(t);
      }
    }
  } else {
    n = FRECUENCIAS[frec].tomas;
    frecEtiqueta = FRECUENCIAS[frec].etiqueta || '';
    unica = !!FRECUENCIAS[frec].unica;
  }

  const maxToma = leer('maxToma', 'dosis máxima por toma', { requerido: false });
  const maxDiaAbs = leer('maxDia', 'dosis máxima diaria', { requerido: false });
  const maxDiaPorKg = leer('maxDiaPorKg', 'dosis máxima diaria por kg', { requerido: false });
  const duracionDias = leer('duracionDias', 'duración del tratamiento (días)', { requerido: false });
  if (esNum(duracionDias) && (!Number.isInteger(duracionDias) || duracionDias > CONFIG.MAX_DIAS_TRATAMIENTO)) {
    error('duracionDias', `Duración del tratamiento: debe ser un número entero entre 1 y ${CONFIG.MAX_DIAS_TRATAMIENTO} días.`);
  }
  const tamanoEnvase = leer(
    'tamanoEnvase',
    esSolido ? `unidades por ${FORMAS[forma].envaseSingular}` : 'volumen del frasco (mL)',
    { requerido: false }
  );

  if (res.errores.length) {
    res.estado = 'error';
    return res;
  }
  if (
    res.faltan.length ||
    !esNum(pesoKg) ||
    !esNum(pesoEntrada) ||
    !esNum(cantidadToma) ||
    !concUnidad ||
    !esNum(concCant) ||
    !esNum(concVol) ||
    !unidadSalida ||
    !frec ||
    !esNum(n)
  ) {
    res.estado = 'incompleto';
    return res;
  }

  const UD = UNIDADES_DOSIS[unidadSalida];
  const UC = UNIDADES_CONC[concUnidad];
  const conc = limpiar((concCant * UC.aBase) / UD.aBase / concVol);
  const natural = UC.natural;
  const concNat = limpiar((concCant * UC.aBase) / UNIDADES_DOSIS[natural].aBase / concVol);

  const volToma = forma === 'gotas' && esNum(gotasPorMl) ? limpiar(cantidadToma / gotasPorMl) : cantidadToma;
  const volDia = limpiar(volToma * n);
  const cantidadDia = limpiar(cantidadToma * n);
  const dosisToma = limpiar(volToma * conc);
  const dosisDia = limpiar(dosisToma * n);
  const porKgToma = limpiar(dosisToma / pesoKg);
  const porKgDia = limpiar(dosisDia / pesoKg);

  if (![conc, volToma, dosisToma, dosisDia, porKgToma, porKgDia].every((v) => Number.isFinite(v) && v > 0)) {
    error('cantidadToma', 'Los valores introducidos producen un resultado numérico fuera de rango.');
    res.estado = 'error';
    return res;
  }

  const supera = (a: number, b: number) => a > b * (1 + 1e-9);
  const cantidadDesdeDosis = (d: number): number =>
    forma === 'gotas' && esNum(gotasPorMl) ? limpiar((d / conc) * gotasPorMl) : limpiar(d / conc);
  const pasoRef = (v: number): number =>
    forma === 'gotas' ? 1 : esSolido ? 0.5 : v < CONFIG.PASO_AUTO_UMBRAL_ML ? CONFIG.PASO_AUTO_MENOR_ML : CONFIG.PASO_AUTO_MAYOR_ML;
  const dosisDesdeCantidad = (cant: number): number =>
    forma === 'gotas' && esNum(gotasPorMl) ? limpiar((cant / gotasPorMl) * conc) : limpiar(cant * conc);
  const haciaAbajo = (cantExacta: number) => {
    const p = pasoRef(cantExacta);
    const v = limpiar(Math.floor(limpiar(cantExacta / p)) * p);
    const dt = dosisDesdeCantidad(v);
    return { paso: p, vol: v, dosisToma: dt, dosisDia: limpiar(dt * n) };
  };

  const topes: { toma: TopeTomaResultado | null; dia: TopeDiaResultado | null } = { toma: null, dia: null };
  if (esNum(maxToma)) {
    const volCap = cantidadDesdeDosis(maxToma);
    const sup = supera(dosisToma, maxToma);
    const t: TopeTomaResultado = {
      max: maxToma,
      supera: sup,
      vol: volCap,
      abajo: haciaAbajo(volCap),
      kg: limpiar(maxToma / pesoKg),
      pct: limpiar((dosisToma / maxToma) * 100),
      superaRedondeo: false
    };
    if (sup) {
      t.exceso = limpiar(dosisToma - maxToma);
      t.excesoPct = limpiar((t.exceso / maxToma) * 100);
    }
    topes.toma = t;
  }
  const maxDiaDesdeKg = esNum(maxDiaPorKg) ? limpiar(maxDiaPorKg * pesoKg) : null;
  let maxDia: number | null = null;
  let origenTopeDia: TopeDiaResultado['origenTope'] | undefined;
  if (esNum(maxDiaAbs) && esNum(maxDiaDesdeKg)) {
    if (Math.abs(maxDiaAbs - maxDiaDesdeKg) <= 1e-6) {
      maxDia = maxDiaAbs;
      origenTopeDia = 'ambos';
    } else if (maxDiaDesdeKg < maxDiaAbs) {
      maxDia = maxDiaDesdeKg;
      origenTopeDia = 'por-kg';
    } else {
      maxDia = maxDiaAbs;
      origenTopeDia = 'absoluto';
    }
  } else if (esNum(maxDiaDesdeKg)) {
    maxDia = maxDiaDesdeKg;
    origenTopeDia = 'por-kg';
  } else if (esNum(maxDiaAbs)) {
    maxDia = maxDiaAbs;
    origenTopeDia = 'absoluto';
  }

  if (esNum(maxDia)) {
    const tomaMax = limpiar(maxDia / n);
    const volDiaCap = cantidadDesdeDosis(maxDia);
    const volTomaCap = cantidadDesdeDosis(tomaMax);
    const sup = supera(dosisDia, maxDia);
    const d: TopeDiaResultado = {
      max: maxDia,
      maxAbsoluto: esNum(maxDiaAbs) ? maxDiaAbs : undefined,
      maxPorKg: esNum(maxDiaPorKg) ? maxDiaPorKg : undefined,
      maxPorKgCalculado: esNum(maxDiaDesdeKg) ? maxDiaDesdeKg : undefined,
      origenTope: origenTopeDia,
      supera: sup,
      volDia: volDiaCap,
      tomaMax,
      volToma: volTomaCap,
      abajo: haciaAbajo(volTomaCap),
      kg: limpiar(maxDia / pesoKg),
      pct: limpiar((dosisDia / maxDia) * 100),
      superaRedondeo: false
    };
    if (sup) {
      d.exceso = limpiar(dosisDia - maxDia);
      d.excesoPct = limpiar((d.exceso / maxDia) * 100);
    }
    topes.dia = d;
  }

  const rango = evaluarRango(
    e.rangoMin,
    e.rangoMax,
    e.rangoBase,
    e.rangoUnidad,
    unidadSalida,
    porKgDia,
    porKgToma
  );

  const duracion = calcularDuracion(
    forma,
    cantidadToma,
    cantidadToma,
    n,
    unica,
    duracionDias,
    tamanoEnvase,
    gotasPorMl ?? undefined
  );

  if (esNum(e.pesoMinimoKg) && e.pesoMinimoKg > 0 && pesoKg < e.pesoMinimoKg) {
    aviso(
      `Peso inferior al mínimo orientativo para esta indicación (< ${fmtEntrada(e.pesoMinimoKg)} kg): verifique idoneidad en ficha técnica.`,
      'alto',
      'peso'
    );
  }
  if (rango && rango.estado === 'bajo') {
    aviso(
      `La pauta administrada (${fmtPorKg(rango.valorEvaluado)} ${rango.unidad}/kg/${rango.base === 'dia' ? 'día' : 'toma'}) queda por DEBAJO del rango de referencia (${fmtEntrada(rango.min)}–${fmtEntrada(rango.max)}).`,
      'aviso'
    );
  } else if (rango && rango.estado === 'alto') {
    aviso(
      `La pauta administrada (${fmtPorKg(rango.valorEvaluado)} ${rango.unidad}/kg/${rango.base === 'dia' ? 'día' : 'toma'}) SUPERA el rango de referencia (${fmtEntrada(rango.min)}–${fmtEntrada(rango.max)}).`,
      'alto'
    );
  }
  if (esNum(maxToma) && esNum(maxDia) && maxToma > maxDia) {
    aviso('El tope por toma introducido es mayor que el tope diario: revise los límites.', 'aviso');
  }
  if (forma === 'liquido' && via === 'VO' && volToma > CONFIG.VOL_ORAL_AVISO_ML) {
    aviso(`Si la vía es oral: ${fmtVol(volToma)} mL por toma supera ${fmtEntrada(CONFIG.VOL_ORAL_AVISO_ML)} mL.`, 'aviso');
  }
  if (forma === 'liquido' && volToma < CONFIG.VOL_PEQUENO_AVISO_ML) {
    aviso(`Volumen por toma muy pequeño (< ${fmtVol(CONFIG.VOL_PEQUENO_AVISO_ML, 0)} mL): mayor riesgo de error de medida.`, 'aviso');
  }
  if (forma === 'gotas' && cantidadToma > CONFIG.GOTAS_AVISO_MAX) {
    aviso(`Más de ${CONFIG.GOTAS_AVISO_MAX} gotas por toma: valore medir en mL con jeringa dosificadora.`, 'aviso');
  }

  const red: RedondeoResultado = {
    paso: 0,
    auto: false,
    cociente: 0,
    k: 1,
    cero: false,
    cantidadToma,
    cantidadDia,
    volToma,
    volDia,
    volEqMlToma: forma === 'gotas' ? volToma : undefined,
    realToma: dosisToma,
    realDia: dosisDia,
    realKgToma: porKgToma,
    realKgDia: porKgDia,
    desv: 0
  };

  const r: ResultadoNumerico = {
    modo: 'comprobar',
    forma,
    via,
    altoRiesgo: Boolean(e.altoRiesgo),
    edadMinima: (e.edadMinima || '').toString().trim(),
    dilucionNota: (e.dilucionNota || '').toString().trim(),
    farmaco: (e.farmaco || '').toString().trim(),
    indicacionNombre: (e.indicacionNombre || '').toString().trim(),
    peso: pesoKg,
    pesoEntrada,
    unidadPeso,
    unidad: unidadSalida,
    base: e.rangoBase || 'toma',
    dosisEntrada: e.rangoBase === 'dia' ? porKgDia : porKgToma,
    n,
    frecuencia: frec,
    frecEtiqueta,
    unica,
    conc: {
      cantidad: concCant,
      unidad: concUnidad,
      volumen: concVol,
      porUnidadBase: conc,
      porMl: conc,
      porMlNatural: concNat,
      unidadNatural: natural,
      gotasPorMl: gotasPorMl ?? undefined
    },
    dosisDia,
    dosisToma,
    porKgDia,
    porKgToma,
    volToma,
    volDia,
    cantidadToma,
    cantidadDia,
    red,
    topes,
    rango,
    duracion,
    jeringa: esSolido ? null : seleccionarJeringa(volToma)
  };

  res.r = r;
  res.estado = 'ok';
  res.pasos = construirPasos(r);
  res.resumen = construirResumen(r);
  res.pautaFamilia = construirPautaFamilia(r);
  return res;
}

/** Formatea una cantidad de administración según forma farmacéutica. */
export function fmtCantidadForma(
  cant: number,
  forma: FormaFarmaceutica,
  opciones?: { paso?: number; minDec?: number; paraOrden?: boolean }
): string {
  const op = opciones || {};
  if (forma === 'gotas') return fmtGotas(cant);
  if (FORMAS[forma].esSolido) return fmtSolido(cant, forma, op.paraOrden);
  if (esNum(op.paso) && op.paso > 0) return `${fmtVolPaso(cant, op.paso, op.minDec)} mL`;
  return `${fmtVol(cant, op.minDec)} mL`;
}

/** Desarrollo paso a paso con los números sustituidos para auditoría clínica. */
export function construirPasos(r: ResultadoNumerico): PasoCalculo[] {
  const u = r.unidad;
  const P: PasoCalculo[] = [];
  const c = r.conc;
  const red = r.red;
  const esSolido = FORMAS[r.forma].esSolido;
  const sufBase = esSolido ? `/${FORMAS[r.forma].singular}` : '/mL';
  const peso = fmtEntrada(r.peso);

  if (r.unidadPeso === 'g') {
    P.push({ t: 'Peso', f: `${fmtEntrada(r.pesoEntrada)} g ÷ 1.000 = ${peso} kg` });
  } else {
    P.push({ t: 'Peso', f: `${peso} kg` });
  }

  if (esSolido) {
    P.push({
      t: `Contenido por ${FORMAS[r.forma].singular}`,
      f: `${fmtEntrada(c.cantidad)} ${c.unidad}${sufBase}`
    });
    if (c.unidad === 'g') {
      P.push({ t: 'Conversión', f: `${fmtEntrada(c.cantidad)} g × 1.000 mg/g = ${fmtDosis(c.porMlNatural)} mg${sufBase}` });
    }
  } else if (c.unidad === '%') {
    P.push({
      t: 'Concentración',
      f: `${fmtEntrada(c.cantidad)} % p/v × 10 mg/mL por cada 1 % = ${fmtDosis(c.porMlNatural)} mg/mL`
    });
  } else {
    const directa = limpiar(c.cantidad / c.volumen);
    P.push({
      t: 'Concentración',
      f: `${fmtEntrada(c.cantidad)} ${c.unidad} ÷ ${fmtEntrada(c.volumen)} mL = ${fmtDosis(directa)} ${c.unidad}/mL`
    });
    if (c.unidad === 'g') {
      P.push({
        t: 'Conversión',
        f: `${fmtDosis(directa)} g/mL × 1.000 mg/g = ${fmtDosis(c.porMlNatural)} mg/mL`
      });
    }
  }

  if (c.unidadNatural !== u) {
    const op = c.unidadNatural === 'mg' && u === 'mcg' ? '× 1.000 mcg/mg' : '÷ 1.000 mcg/mg';
    P.push({
      t: 'Conversión a la unidad de la dosis',
      f: `${fmtDosis(c.porMlNatural)} ${c.unidadNatural}${sufBase} ${op} = ${fmtDosis(c.porUnidadBase)} ${u}${sufBase}`
    });
  }

  if (r.forma === 'gotas' && esNum(c.gotasPorMl)) {
    P.push({
      t: 'Equivalencia del gotero',
      f: `${fmtEntrada(c.gotasPorMl)} gotas/mL → ${fmtDosis(limpiar(c.porMl / c.gotasPorMl))} ${u}/gota`
    });
  }

  if (r.modo === 'comprobar') {
    if (r.forma === 'gotas' && esNum(c.gotasPorMl)) {
      P.push({
        t: 'Volumen equivalente por toma',
        f: `${fmtEntrada(r.cantidadToma)} gotas ÷ ${fmtEntrada(c.gotasPorMl)} gotas/mL = ${fmtVol(r.volToma)} mL`
      });
    }
    P.push({
      t: 'Dosis administrada por toma',
      f: `${fmtEntrada(r.volToma)} ${esSolido ? FORMAS[r.forma].plural : 'mL'} × ${fmtDosis(c.porUnidadBase)} ${u}${sufBase} = ${fmtDosis(r.dosisToma)} ${u}`
    });
    if (!r.unica) {
      P.push({
        t: 'Dosis administrada diaria',
        f: `${fmtDosis(r.dosisToma)} ${u}/toma × ${tomasTxt(r.n)} = ${fmtDosis(r.dosisDia)} ${u}/día`
      });
    }
    P.push({
      t: 'Dosis equivalente por kg',
      f: r.unica
        ? `${fmtDosis(r.dosisToma)} ${u} ÷ ${peso} kg = ${fmtPorKg(r.porKgToma)} ${u}/kg`
        : `${fmtDosis(r.dosisToma)} ${u}/toma ÷ ${peso} kg = ${fmtPorKg(r.porKgToma)} ${u}/kg/toma\n${fmtDosis(r.dosisDia)} ${u}/día ÷ ${peso} kg = ${fmtPorKg(r.porKgDia)} ${u}/kg/día`
    });
  } else {
    const dIn = fmtEntrada(r.dosisEntrada);
    if (r.unica) {
      P.push({
        t: 'Dosis',
        f: `${dIn} ${u}/kg${r.base === 'dia' ? '/día' : ''} × ${peso} kg = ${fmtDosis(r.dosisToma)} ${u} (dosis única)`
      });
    } else if (r.base === 'dia') {
      P.push({
        t: 'Dosis diaria',
        f: `${dIn} ${u}/kg/día × ${peso} kg = ${fmtDosis(r.dosisDia)} ${u}/día`
      });
      P.push({
        t: 'Dosis por toma',
        f: `${fmtDosis(r.dosisDia)} ${u}/día ÷ ${tomasTxt(r.n)} = ${fmtDosis(r.dosisToma)} ${u}/toma`
      });
    } else {
      P.push({
        t: 'Dosis por toma',
        f: `${dIn} ${u}/kg/toma × ${peso} kg = ${fmtDosis(r.dosisToma)} ${u}/toma`
      });
      P.push({
        t: 'Dosis diaria',
        f: `${fmtDosis(r.dosisToma)} ${u}/toma × ${tomasTxt(r.n)} = ${fmtDosis(r.dosisDia)} ${u}/día`
      });
    }

    if (esSolido) {
      P.push({
        t: `${mayus(FORMAS[r.forma].plural)} exactos por toma`,
        f: `${fmtDosis(r.dosisToma)} ${u} ÷ ${fmtDosis(c.porUnidadBase)} ${u}${sufBase} = ${fmtNum(r.cantidadToma, 3, 0)} ${FORMAS[r.forma].plural}`
      });
    } else {
      const exacto = redondear(r.volToma, 2) !== limpiar(r.volToma) ? ` (sin redondear: ${fmtNum(r.volToma, 4, 0)} mL)` : '';
      P.push({
        t: r.unica ? 'Volumen' : 'Volumen por toma',
        f: `${fmtDosis(r.dosisToma)} ${u} ÷ ${fmtDosis(c.porMl)} ${u}/mL = ${fmtVol(r.volToma)} mL${exacto}`
      });
      if (r.forma === 'gotas' && esNum(c.gotasPorMl)) {
        P.push({
          t: 'Gotas exactas por toma',
          f: `${fmtNum(r.volToma, 4, 0)} mL × ${fmtEntrada(c.gotasPorMl)} gotas/mL = ${fmtNum(r.cantidadToma, 2, 0)} gotas`
        });
      }
      if (!r.unica) {
        P.push({
          t: 'Volumen diario',
          f: `${fmtDosis(r.dosisDia)} ${u}/día ÷ ${fmtDosis(c.porMl)} ${u}/mL = ${fmtVol(r.volDia)} mL/día`
        });
      }
    }

    if (r.forma === 'liquido') {
      const motivo = red.auto
        ? `automático: volumen ${r.volToma < CONFIG.PASO_AUTO_UMBRAL_ML ? '< ' : '≥ '}${fmtEntrada(CONFIG.PASO_AUTO_UMBRAL_ML)} mL`
        : 'manual';
      P.push({ t: 'Paso de jeringa', f: `${fmtPaso(red.paso)} mL (${motivo})` });
      if (red.cero) {
        P.push({
          t: 'Volumen redondeado',
          f: `${fmtNum(r.volToma, 4, 0)} mL ÷ ${fmtPaso(red.paso)} mL = ${fmtNum(red.cociente, 3, 0)} → 0: no aplicable (elija un paso menor)`
        });
      } else {
        P.push({
          t: 'Volumen redondeado (al múltiplo más próximo; 0,5 hacia arriba)',
          f: `${fmtNum(r.volToma, 4, 0)} mL ÷ ${fmtPaso(red.paso)} mL = ${fmtNum(red.cociente, 3, 0)} → ${red.k} × ${fmtPaso(red.paso)} mL = ${fmtVolPaso(red.volToma!, red.paso)} mL`
        });
      }
    } else if (r.forma === 'gotas') {
      P.push({
        t: 'Redondeo a gotas enteras',
        f: red.cero
          ? `${fmtNum(r.cantidadToma, 2, 0)} gotas → 0: no aplicable`
          : `${fmtNum(r.cantidadToma, 2, 0)} gotas → ${fmtGotas(red.cantidadToma!)} (= ${fmtVol(red.volEqMlToma!)} mL)`
      });
    } else if (esSolido) {
      P.push({
        t: `Redondeo (fracción ${fmtNum(red.paso, 2, 0)})`,
        f: red.cero
          ? `${fmtNum(r.cantidadToma, 3, 0)} ${FORMAS[r.forma].plural} → 0: no aplicable`
          : `${fmtNum(r.cantidadToma, 3, 0)} ÷ ${fmtNum(red.paso, 2, 0)} = ${fmtNum(red.cociente, 3, 0)} → ${fmtSolido(red.cantidadToma!, r.forma)}`
      });
    }

    if (!red.cero && esNum(red.realToma) && esNum(red.realDia) && esNum(red.realKgToma) && esNum(red.realKgDia) && esNum(red.desv)) {
      P.push({
        t: 'Dosis real por toma',
        f: `${fmtCantidadForma(red.cantidadToma!, r.forma, { paso: red.paso })} → ${fmtDosis(red.realToma)} ${u}`
      });
      if (r.unica) {
        P.push({
          t: 'Dosis real por kg',
          f: `${fmtDosis(red.realToma)} ${u} ÷ ${peso} kg = ${fmtPorKg(red.realKgToma)} ${u}/kg`
        });
      } else {
        P.push({
          t: 'Dosis real diaria',
          f: `${fmtDosis(red.realToma)} ${u}/toma × ${tomasTxt(r.n)} = ${fmtDosis(red.realDia)} ${u}/día`
        });
        P.push({
          t: 'Dosis real por kg',
          f: `${fmtDosis(red.realDia)} ${u}/día ÷ ${peso} kg = ${fmtPorKg(red.realKgDia)} ${u}/kg/día\n${fmtDosis(red.realToma)} ${u}/toma ÷ ${peso} kg = ${fmtPorKg(red.realKgToma)} ${u}/kg/toma`
        });
      }
      P.push({
        t: 'Desviación respecto al objetivo',
        f: `(${fmtDosis(red.realToma)} − ${fmtDosis(r.dosisToma)}) ÷ ${fmtDosis(r.dosisToma)} × 100 = ${fmtPct(red.desv)}`
      });
    }
  }

  const tt = r.topes.toma;
  const td = r.topes.dia;
  if (tt) {
    P.push({
      t: 'Tope máximo por toma',
      f:
        `${fmtDosis(r.dosisToma)} ${u} ${tt.supera ? '> ' : '≤ '}${fmtDosis(tt.max)} ${u}` +
        (tt.supera ? ` → SUPERA (exceso ${fmtDosis(tt.exceso!)} ${u}, ${fmtPct(tt.excesoPct!)})` : ' → dentro del tope') +
        `\nCantidad al tope = ${fmtCantidadForma(tt.vol, r.forma)}`
    });
  }
  if (td) {
    const origenTxt =
      esNum(td.maxPorKg) && esNum(td.maxPorKgCalculado)
        ? `\nTope por kg: ${fmtEntrada(td.maxPorKg)} ${u}/kg/día × ${peso} kg = ${fmtDosis(td.maxPorKgCalculado)} ${u}/día` +
          (esNum(td.maxAbsoluto)
            ? ` (se aplica el menor frente al tope absoluto de ${fmtDosis(td.maxAbsoluto)} ${u}/día)`
            : '')
        : '';
    P.push({
      t: 'Tope máximo diario',
      f:
        `${fmtDosis(r.dosisDia)} ${u}/día ${td.supera ? '> ' : '≤ '}${fmtDosis(td.max)} ${u}/día` +
        (td.supera ? ` → SUPERA (exceso ${fmtDosis(td.exceso!)} ${u}/día, ${fmtPct(td.excesoPct!)})` : ' → dentro del tope') +
        origenTxt +
        `\nCantidad al tope = ${fmtCantidadForma(td.volDia, r.forma)}/día` +
        (r.unica ? '' : ` → ${fmtCantidadForma(td.volToma, r.forma)}/toma`)
    });
  }

  if (r.duracion) {
    const dur = r.duracion;
    const totalTxt =
      r.forma === 'gotas' && esNum(dur.volMlReferencia)
        ? `${fmtGotas(dur.cantidadReferencia)} (≈ ${fmtVol(dur.volMlReferencia)} mL)`
        : fmtCantidadForma(dur.cantidadReferencia, r.forma, { minDec: 0 });
    let txt = `${dur.dias} días × ${r.n} tomas/día = ${dur.totalTomas} tomas → total necesario: ${totalTxt}`;
    if (dur.envase) {
      const envNom = dur.envase.unidadesEnvase === 1 ? FORMAS[r.forma].envaseSingular : FORMAS[r.forma].envasePlural;
      const envUnidad = esSolido ? FORMAS[r.forma].plural : 'mL';
      txt += `\nEnvases de ${fmtEntrada(dur.envase.tamano)} ${envUnidad}: ${dur.envase.unidadesEnvase} ${envNom} (${fmtEntrada(dur.envase.cantidadTotalComprada)} ${envUnidad}; sobrante ${fmtNum(dur.envase.sobrante, 1, 0)} ${envUnidad})`;
    }
    P.push({ t: 'Duración y envases', f: txt });
  }

  return P;
}

/**
 * Resumen clínico en texto plano (ISMP / Joint Commission):
 * sin ceros finales («3 mL», no «3,0 mL»), cero inicial («0,5»), «mcg» y «unidades internacionales».
 */
export function construirResumen(r: ResultadoNumerico): string {
  const u = unidadOrden(r.unidad);
  const c = r.conc;
  const red = r.red;
  const esSolido = FORMAS[r.forma].esSolido;
  const sufBase = esSolido ? `/${FORMAS[r.forma].singular}` : '/mL';
  const viaTag = r.via !== 'VO' ? ` [vía ${r.via}]` : '';
  const nombreBase = r.farmaco || (r.modo === 'comprobar' ? 'Verificación' : 'Dosis');
  const nombre = `${nombreBase}${viaTag}: `;
  const peso = fmtEntrada(r.peso);
  const freq = r.frecEtiqueta;
  const pres = textoPresentacion(c, r.forma, true);
  const normNat = `${fmtDosis(c.porMlNatural)} ${unidadOrden(c.unidadNatural)}${sufBase}`;
  const normConv = c.unidadNatural !== r.unidad ? ` = ${fmtDosis(c.porUnidadBase)} ${u}${sufBase}` : '';
  const presTxt =
    esSolido
      ? c.unidadNatural !== r.unidad
        ? `${pres} (${fmtDosis(c.porUnidadBase)} ${u}${sufBase})`
        : pres
      : c.unidad !== '%' && c.volumen === 1 && c.unidadNatural === c.unidad && c.unidadNatural === r.unidad
        ? pres
        : `${pres} (${normNat}${normConv})`;

  const lineas: string[] = [];

  if (r.modo === 'comprobar') {
    const cantTxt = fmtCantidadForma(r.cantidadToma, r.forma, { minDec: 0, paraOrden: true });
    if (r.unica) {
      lineas.push(
        `${nombre}pauta comprobada ${cantTxt} (dosis única) en ${peso} kg. Presentación ${presTxt}.`
      );
      lineas.push(
        `Equivale a ${fmtDosis(r.dosisToma)} ${u} (${fmtPorKg(r.porKgToma)} ${u}/kg).`
      );
    } else {
      lineas.push(
        `${nombre}pauta comprobada ${cantTxt} ${freq} en ${peso} kg. Presentación ${presTxt}.`
      );
      lineas.push(
        `Equivale a ${fmtDosis(r.dosisToma)} ${u}/toma (${fmtPorKg(r.porKgToma)} ${u}/kg/toma) = ${fmtDosis(r.dosisDia)} ${u}/día (${fmtPorKg(r.porKgDia)} ${u}/kg/día).`
      );
    }
  } else {
    if (r.unica) {
      lineas.push(
        `${nombre}${fmtEntrada(r.dosisEntrada)} ${u}/kg${r.base === 'dia' ? '/día' : ''} × ${peso} kg = ${fmtDosis(r.dosisToma)} ${u}, dosis única. Presentación ${presTxt}.`
      );
    } else if (r.base === 'dia') {
      lineas.push(
        `${nombre}${fmtEntrada(r.dosisEntrada)} ${u}/kg/día × ${peso} kg = ${fmtDosis(r.dosisDia)} ${u}/día → ${fmtDosis(r.dosisToma)} ${u} ${freq}. Presentación ${presTxt}.`
      );
    } else {
      lineas.push(
        `${nombre}${fmtEntrada(r.dosisEntrada)} ${u}/kg/toma × ${peso} kg = ${fmtDosis(r.dosisToma)} ${u} ${freq} (${fmtDosis(r.dosisDia)} ${u}/día). Presentación ${presTxt}.`
      );
    }

    if (r.forma === 'liquido') {
      let l2: string;
      if (r.unica) {
        l2 = `Volumen: ${fmtVol(r.volToma, 0)} mL.`;
        if (red.cero) {
          l2 += ` Redondeo no aplicable con jeringa de paso ${fmtVol(red.paso, 0)} mL.`;
        } else {
          l2 += ` Redondeado (jeringa ${fmtVol(red.paso, 0)} mL): ${fmtVolPaso(red.volToma!, red.paso, 0)} mL = ${fmtDosis(red.realToma!)} ${u} (${fmtPorKg(red.realKgToma!)} ${u}/kg; desviación ${fmtPct(red.desv!, 0)}).`;
        }
      } else {
        l2 = `Volumen: ${fmtVol(r.volToma, 0)} mL ${freq} (${fmtVol(r.volDia, 0)} mL/día).`;
        if (red.cero) {
          l2 += ` Redondeo no aplicable con jeringa de paso ${fmtVol(red.paso, 0)} mL.`;
        } else {
          const realKg =
            r.base === 'dia'
              ? `${fmtPorKg(red.realKgDia!)} ${u}/kg/día`
              : `${fmtPorKg(red.realKgToma!)} ${u}/kg/toma`;
          l2 += ` Redondeado (jeringa ${fmtVol(red.paso, 0)} mL): ${fmtVolPaso(red.volToma!, red.paso, 0)} mL ${freq} = ${fmtDosis(red.realToma!)} ${u}/toma (${realKg}; desviación ${fmtPct(red.desv!, 0)}).`;
        }
      }
      lineas.push(l2);
    } else if (r.forma === 'gotas') {
      const fTxt = r.unica ? '' : ` ${freq}`;
      if (red.cero) {
        lineas.push(`Gotas: ${fmtNum(r.cantidadToma, 2, 0)} gotas${fTxt} (${fmtVol(r.volToma, 0)} mL). Redondeo no aplicable (< 0,5 gotas).`);
      } else {
        const realKg = r.unica
          ? `${fmtPorKg(red.realKgToma!)} ${u}/kg`
          : r.base === 'dia'
            ? `${fmtPorKg(red.realKgDia!)} ${u}/kg/día`
            : `${fmtPorKg(red.realKgToma!)} ${u}/kg/toma`;
        lineas.push(
          `Pauta: ${fmtGotas(red.cantidadToma!)}${fTxt} (≈ ${fmtVol(red.volEqMlToma!, 0)} mL) = ${fmtDosis(red.realToma!)} ${u}${r.unica ? '' : '/toma'} (${realKg}; desviación ${fmtPct(red.desv!, 0)}).`
        );
      }
    } else {
      const fTxt = r.unica ? '' : ` ${freq}`;
      if (red.cero) {
        lineas.push(`Dosis exacta: ${fmtNum(r.cantidadToma, 2, 0)} ${FORMAS[r.forma].plural}${fTxt}. Redondeo no aplicable con fracción ${fmtNum(red.paso, 2, 0)}.`);
      } else {
        const realKg = r.unica
          ? `${fmtPorKg(red.realKgToma!)} ${u}/kg`
          : r.base === 'dia'
            ? `${fmtPorKg(red.realKgDia!)} ${u}/kg/día`
            : `${fmtPorKg(red.realKgToma!)} ${u}/kg/toma`;
        lineas.push(
          `Pauta: ${fmtSolido(red.cantidadToma!, r.forma, true)}${fTxt} = ${fmtDosis(red.realToma!)} ${u}${r.unica ? '' : '/toma'} (${realKg}; desviación ${fmtPct(red.desv!, 0)}).`
        );
      }
    }
  }

  if (r.duracion) {
    const dur = r.duracion;
    const totalTxt =
      r.forma === 'gotas' && esNum(dur.volMlReferencia)
        ? `${fmtGotas(dur.cantidadReferencia)} (≈ ${fmtVol(dur.volMlReferencia, 0)} mL)`
        : fmtCantidadForma(dur.cantidadReferencia, r.forma, { minDec: 0, paraOrden: true });
    let lDur = `Duración: ${dur.dias} días (${dur.totalTomas} tomas; total aprox. ${totalTxt}).`;
    if (dur.envase) {
      const envNom = dur.envase.unidadesEnvase === 1 ? FORMAS[r.forma].envaseSingular : FORMAS[r.forma].envasePlural;
      const envU = esSolido ? FORMAS[r.forma].plural : 'mL';
      lDur += ` Envases (${fmtEntrada(dur.envase.tamano)} ${envU}): ${dur.envase.unidadesEnvase} ${envNom}.`;
    }
    lineas.push(lDur);
  }

  const alertas: string[] = [];
  const tt = r.topes.toma;
  const td = r.topes.dia;
  const esLiq = r.forma === 'liquido';
  if (tt && tt.supera) {
    alertas.push(
      `la dosis por toma (${fmtDosis(r.dosisToma)} ${u}) supera el tope por toma introducido (${fmtDosis(tt.max)} ${u}); ${
        esLiq ? `volumen al tope: ${fmtVol(tt.vol, 0)} mL/toma` : `cantidad al tope: ${fmtCantidadForma(tt.vol, r.forma, { minDec: 0, paraOrden: true })}/toma`
      }`
    );
  }
  if (td && td.supera) {
    alertas.push(
      `la dosis diaria (${fmtDosis(r.dosisDia)} ${u}/día) supera el tope diario introducido (${fmtDosis(td.max)} ${u}/día); ${
        esLiq
          ? `volumen al tope: ${fmtVol(td.volDia, 0)} mL/día${r.unica ? '' : ` (${fmtVol(td.volToma, 0)} mL ${freq})`}`
          : `cantidad al tope: ${fmtCantidadForma(td.volDia, r.forma, { minDec: 0, paraOrden: true })}/día${r.unica ? '' : ` (${fmtCantidadForma(td.volToma, r.forma, { minDec: 0, paraOrden: true })} ${freq})`}`
      }`
    );
  }
  if (tt && tt.superaRedondeo) {
    alertas.push(
      tt.abajo.vol > 0
        ? `el volumen redondeado supera el tope por toma; a la baja: ${fmtCantidadForma(tt.abajo.vol, r.forma, { paso: tt.abajo.paso, minDec: 0, paraOrden: true })}`
        : 'el volumen redondeado supera el tope por toma y el redondeo a la baja daría 0; elija un paso menor'
    );
  }
  if (td && td.superaRedondeo) {
    alertas.push(
      td.abajo.vol > 0
        ? `el volumen redondeado supera el tope diario; a la baja: ${fmtCantidadForma(td.abajo.vol, r.forma, { paso: td.abajo.paso, minDec: 0, paraOrden: true })}/toma`
        : 'el volumen redondeado supera el tope diario y el redondeo a la baja daría 0; elija un paso menor'
    );
  }
  if (r.rango && r.rango.estado !== 'ok') {
    alertas.push(
      `dosis ${r.rango.estado === 'alto' ? 'por encima' : 'por debajo'} del rango de referencia (${fmtEntrada(r.rango.min)}–${fmtEntrada(r.rango.max)} ${unidadOrden(r.rango.unidad)}/kg/${r.rango.base === 'dia' ? 'día' : 'toma'})`
    );
  }
  if (alertas.length) lineas.push(`ATENCIÓN: ${alertas.join('. ')}.`);

  return lineas.join('\n');
}

/**
 * Genera una instrucción en lenguaje claro para familias / cuidadores.
 * Señaliza bloqueo de seguridad si se supera un tope máximo o si el redondeo da 0.
 */
export function construirPautaFamilia(r: ResultadoNumerico): PautaFamilia {
  const red = r.red;
  const superaTope = Boolean(
    r.topes.toma?.supera ||
      r.topes.dia?.supera ||
      r.topes.toma?.superaRedondeo ||
      r.topes.dia?.superaRedondeo
  );

  if (VIAS[r.via].parenteral) {
    return {
      texto: '',
      bloqueadoPorTope: true,
      motivoBloqueo: `Vía parenteral (${r.via}): administración exclusiva por personal sanitario; no genera pauta domiciliaria para familia.`
    };
  }

  if (red.cero) {
    return {
      texto: '',
      bloqueadoPorTope: true,
      motivoBloqueo: 'El redondeo actual da 0: ajuste el paso de medida o la presentación antes de generar instrucciones para la familia.'
    };
  }

  const farmaco = r.farmaco || 'Medicamento';
  const pres = textoPresentacion(r.conc, r.forma);
  const cantFinal = r.modo === 'comprobar' ? r.cantidadToma : red.cantidadToma!;
  const cantTxt = fmtCantidadForma(cantFinal, r.forma, {
    paso: r.forma === 'liquido' && r.modo === 'calcular' ? red.paso : undefined,
    minDec: 0,
    paraOrden: false
  });
  const freqLarga = r.unica
    ? 'en una sola toma (dosis única)'
    : (FRECUENCIAS[r.frecuencia]?.larga ?? `${r.n} veces al día`);
  const durTxt = r.duracion ? ` durante ${r.duracion.dias} ${r.duracion.dias === 1 ? 'día' : 'días'}` : '';
  const viaFrase =
    r.via === 'Rectal'
      ? ' por vía rectal'
      : r.via === 'IN'
        ? ' por vía intranasal'
        : r.via === 'Neb'
          ? ' nebulizado'
          : r.via === 'SL'
            ? ' por vía sublingual'
            : '';
  const dispositivo =
    r.via === 'Neb'
      ? ' Administrar con cámara/nebulizador según indicación.'
      : r.forma === 'liquido' && r.via === 'VO'
        ? ' Medir con jeringa dosificadora.'
        : r.forma === 'gotas'
          ? ' Contar las gotas con el gotero del envase.'
          : '';

  const texto = `${farmaco} (${pres}): dar ${cantTxt}${viaFrase} ${freqLarga}${durTxt}.${dispositivo}`;

  return {
    texto,
    bloqueadoPorTope: superaTope,
    motivoBloqueo: superaTope
      ? 'La pauta supera un tope máximo de seguridad. Revise y ajuste la dosis antes de entregar instrucciones a la familia.'
      : undefined
  };
}

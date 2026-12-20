import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Calculator,
  CalendarDays,
  CheckSquare,
  Moon,
  ShieldAlert,
  Sun,
  SunMoon
} from 'lucide-react';
import type {
  BasePauta,
  CatalogMeta,
  Drug,
  DrugIndication,
  DrugPresentation,
  FormaFarmaceutica,
  FraccionSolido,
  FrecuenciaId,
  UnidadConc,
  UnidadDosis,
  UnidadPeso,
  ViaAdministracion
} from './types/drug';
import type { ConsultaItem, ModoCalculadora, ResultadoNumerico } from './types/calculation';
import {
  CONFIG,
  FORMAS,
  FRECUENCIAS,
  LISTA_VIAS,
  calcular,
  calcularInverso,
  describirConcentracion,
  etiquetaPersonalizada,
  fmtCantidadForma,
  fmtEntrada,
  fmtNum,
  fmtPorKg,
  limpiar,
  numACampo,
  parseDecimal,
  tomasTxt
} from './engine/index';
import { defaultDrugRepository } from './data/localRepository';
import { SEED_CATALOG } from './data/seedCatalog';
import { useTheme } from './hooks/useTheme';
import { useFavorites } from './hooks/useFavorites';
import { VademecumSelector } from './components/VademecumSelector';
import { CatalogModal } from './components/CatalogModal';
import { ResultPanel } from './components/ResultPanel';
import { ConsultationList } from './components/ConsultationList';
import { PrintSheet } from './components/PrintSheet';

const FREQ_OPTIONS: { id: FrecuenciaId; label: string }[] = [
  { id: 'unica', label: 'Dosis única' },
  { id: 'c24', label: 'c/24 h' },
  { id: 'c12', label: 'c/12 h' },
  { id: 'c8', label: 'c/8 h' },
  { id: 'c6', label: 'c/6 h' },
  { id: 'c4', label: 'c/4 h' },
  { id: 'personalizada', label: 'Personalizada' }
];

const PASO_OPTIONS: { value: string; label: string }[] = [
  { value: 'auto', label: 'Automático' },
  { value: '0.05', label: '0,05 mL' },
  { value: '0.1', label: '0,1 mL' },
  { value: '0.2', label: '0,2 mL' },
  { value: '0.5', label: '0,5 mL' },
  { value: '1', label: '1,0 mL' }
];

const FRACCION_OPTIONS: { value: FraccionSolido; label: string }[] = [
  { value: 1, label: 'Entero (1)' },
  { value: 0.5, label: 'Medios (½)' },
  { value: 0.25, label: 'Cuartos (¼)' }
];

const DIAS_RAPIDOS = [3, 5, 7, 10, 14];
const ENVASES_LIQUIDO = [30, 60, 100, 120, 150, 200];

export function App() {
  const { tema, alternarTema } = useTheme();
  const { favoritos, alternarFavorito } = useFavorites();

  /* Catálogo de fármacos (via DrugRepository desacoplado) */
  const [drugs, setDrugs] = useState<Drug[]>(SEED_CATALOG);
  const [catalogMeta, setCatalogMeta] = useState<CatalogMeta>({
    origen: 'seed',
    nombreOrigen: 'Catálogo inicial de demostración (no revisado)',
    totalFarmacos: SEED_CATALOG.length
  });
  const [catalogModalOpen, setCatalogModalOpen] = useState(false);

  const cargarCatalogo = useCallback(async () => {
    const [all, meta] = await Promise.all([defaultDrugRepository.getAll(), defaultDrugRepository.getMeta()]);
    setDrugs(all);
    setCatalogMeta(meta);
  }, []);

  useEffect(() => {
    void cargarCatalogo();
  }, [cargarCatalogo]);

  /* Modo de calculadora */
  const [modo, setModo] = useState<ModoCalculadora>('calcular');

  /* Selección activa del vademécum */
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);
  const [selectedIndication, setSelectedIndication] = useState<DrugIndication | null>(null);
  const [selectedPresentation, setSelectedPresentation] = useState<DrugPresentation | null>(null);

  /* Campos del formulario */
  const [farmaco, setFarmaco] = useState('');
  const [forma, setForma] = useState<FormaFarmaceutica>('liquido');
  const [via, setVia] = useState<ViaAdministracion>('VO');
  const [peso, setPeso] = useState('');
  const [unidadPeso, setUnidadPeso] = useState<UnidadPeso>('kg');

  /* Campos modo calcular */
  const [dosis, setDosis] = useState('');
  const [unidadDosis, setUnidadDosis] = useState<UnidadDosis>('mg');
  const [base, setBase] = useState<BasePauta | ''>('');

  /* Campos modo comprobar */
  const [cantidadComprobar, setCantidadComprobar] = useState('');

  /* Concentración */
  const [concCantidad, setConcCantidad] = useState('');
  const [concUnidad, setConcUnidad] = useState<UnidadConc>('mg');
  const [concVolumen, setConcVolumen] = useState('');
  const [prevConcVolumen, setPrevConcVolumen] = useState('');
  const [gotasPorMl, setGotasPorMl] = useState('25');

  /* Frecuencia y redondeo */
  const [frecuencia, setFrecuencia] = useState<FrecuenciaId | ''>('');
  const [tomas, setTomas] = useState('');
  const [paso, setPaso] = useState('auto');
  const [fraccionSolido, setFraccionSolido] = useState<FraccionSolido>(0.5);

  /* Topes y duración */
  const [maxToma, setMaxToma] = useState('');
  const [maxDia, setMaxDia] = useState('');
  const [maxDiaPorKg, setMaxDiaPorKg] = useState('');
  const [limitesOrigenVademecum, setLimitesOrigenVademecum] = useState(false);
  const [duracionDias, setDuracionDias] = useState('');
  const [tamanoEnvase, setTamanoEnvase] = useState('');

  /* Lista de consulta en RAM (nunca se persiste) */
  const [consulta, setConsulta] = useState<ConsultaItem[]>([]);

  /* Accesibilidad y barra móvil */
  const [srMsg, setSrMsg] = useState('');
  const [resultadosVisibles, setResultadosVisibles] = useState(true);
  const resultadosRef = useRef<HTMLDivElement>(null);
  const resTituloRef = useRef<HTMLHeadingElement>(null);
  const pesoInputRef = useRef<HTMLInputElement>(null);

  const anunciar = useCallback((msg: string) => {
    setSrMsg('');
    setTimeout(() => setSrMsg(msg), 40);
  }, []);

  useEffect(() => {
    const node = resultadosRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => setResultadosVisibles(entries.some((e) => e.isIntersecting)),
      { threshold: 0.15 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  /* Aplicar selección del vademécum */
  const aplicarPresentacion = useCallback((pres: DrugPresentation) => {
    setSelectedPresentation(pres);
    setForma(pres.forma);
    if (pres.via) setVia(pres.via);
    setConcCantidad(numACampo(pres.concCantidad));
    setConcUnidad(pres.concUnidad);
    setConcVolumen(
      pres.forma === 'comprimido' || pres.forma === 'sobre' || pres.concUnidad === '%'
        ? '1'
        : numACampo(pres.concVolumen ?? 1)
    );
    if (pres.forma === 'gotas' && pres.gotasPorMl) {
      setGotasPorMl(numACampo(pres.gotasPorMl));
    }
    if ((pres.forma === 'comprimido' || pres.forma === 'sobre') && pres.fraccionable) {
      setFraccionSolido(pres.fraccionable);
    }
    setTamanoEnvase(pres.tamanoEnvase ? numACampo(pres.tamanoEnvase) : '');
  }, []);

  const aplicarIndicacion = useCallback((ind: DrugIndication) => {
    setSelectedIndication(ind);
    if (ind.via) setVia(ind.via);
    setDosis(numACampo(ind.dosisTipica));
    setUnidadDosis(ind.unidadDosis);
    setBase(ind.base);
    setFrecuencia(ind.frecuenciaDefault);
    setTomas(ind.frecuenciaDefault === 'personalizada' && ind.tomasDefault ? String(ind.tomasDefault) : '');
    setMaxToma(ind.maxToma ? numACampo(ind.maxToma) : '');
    setMaxDia(ind.maxDia ? numACampo(ind.maxDia) : '');
    setMaxDiaPorKg(ind.maxDiaPorKg ? numACampo(ind.maxDiaPorKg) : '');
    setLimitesOrigenVademecum(Boolean(ind.maxToma || ind.maxDia || ind.maxDiaPorKg));
    setDuracionDias(ind.duracionTipicaDias ? String(ind.duracionTipicaDias) : '');
  }, []);

  const handleSelectDrug = useCallback(
    (drug: Drug | null) => {
      setSelectedDrug(drug);
      if (!drug) {
        setSelectedIndication(null);
        setSelectedPresentation(null);
        setLimitesOrigenVademecum(false);
        return;
      }
      setFarmaco(drug.nombre);
      const firstInd = drug.indicaciones[0];
      const firstPres = drug.presentaciones[0];
      if (firstPres) aplicarPresentacion(firstPres);
      if (firstInd) aplicarIndicacion(firstInd);
      if (firstInd?.via) setVia(firstInd.via);
      else if (firstPres?.via) setVia(firstPres.via);
      else setVia('VO');
      anunciar(`Cargado ${drug.nombre} del vademécum.`);
    },
    [aplicarIndicacion, aplicarPresentacion, anunciar]
  );

  const handleChangeConcUnidad = (nueva: UnidadConc) => {
    if (nueva === '%') {
      if (concUnidad !== '%') setPrevConcVolumen(concVolumen);
      setConcVolumen('1');
    } else if (concUnidad === '%') {
      setConcVolumen(prevConcVolumen);
    }
    setConcUnidad(nueva);
    setSelectedPresentation(null);
  };

  const handleChangeForma = (nueva: FormaFarmaceutica) => {
    setForma(nueva);
    setSelectedPresentation(null);
    if (FORMAS[nueva].esSolido) {
      if (concUnidad === '%') setConcUnidad('mg');
      setConcVolumen('1');
      setFraccionSolido(nueva === 'sobre' ? 1 : 0.5);
    }
  };

  /* Limpiar manteniendo el peso (siguiente fármaco para el mismo paciente) */
  const handleSameWeightNewDrug = useCallback(() => {
    setSelectedDrug(null);
    setSelectedIndication(null);
    setSelectedPresentation(null);
    setFarmaco('');
    setForma('liquido');
    setVia('VO');
    setDosis('');
    setUnidadDosis('mg');
    setBase('');
    setCantidadComprobar('');
    setConcCantidad('');
    setConcUnidad('mg');
    setConcVolumen('');
    setPrevConcVolumen('');
    setGotasPorMl('25');
    setFrecuencia('');
    setTomas('');
    setPaso('auto');
    setFraccionSolido(0.5);
    setMaxToma('');
    setMaxDia('');
    setMaxDiaPorKg('');
    setLimitesOrigenVademecum(false);
    setDuracionDias('');
    setTamanoEnvase('');
    anunciar('Fármaco reiniciado manteniendo el peso del paciente.');
  }, [anunciar]);

  /* Limpiar absolutamente todo */
  const handleClearAll = useCallback(() => {
    handleSameWeightNewDrug();
    setPeso('');
    setUnidadPeso('kg');
    setConsulta([]);
    pesoInputRef.current?.focus();
    anunciar('Formulario y lista de consulta vaciados.');
  }, [handleSameWeightNewDrug, anunciar]);

  /* Cálculo en tiempo real */
  const res = useMemo(() => {
    const rangoProps = selectedIndication
      ? {
          rangoMin: selectedIndication.dosisMin,
          rangoMax: selectedIndication.dosisMax,
          rangoBase: selectedIndication.base,
          rangoUnidad: selectedIndication.unidadDosis,
          pesoMinimoKg: selectedIndication.pesoMinimoKg ?? null,
          edadMinima: selectedIndication.edadMinima ?? '',
          dilucionNota: selectedIndication.dilucionNota ?? ''
        }
      : {};
    const altoRiesgoFlag = Boolean(selectedDrug?.altoRiesgo);

    if (modo === 'comprobar') {
      return calcularInverso({
        farmaco,
        indicacionNombre: selectedIndication?.nombre,
        forma,
        via,
        altoRiesgo: altoRiesgoFlag,
        peso,
        unidadPeso,
        cantidadToma: cantidadComprobar,
        concCantidad,
        concUnidad,
        concVolumen,
        gotasPorMl,
        unidadSalida: unidadDosis,
        frecuencia,
        tomas,
        maxToma,
        maxDia,
        maxDiaPorKg,
        duracionDias,
        tamanoEnvase,
        ...rangoProps
      });
    }

    return calcular({
      farmaco,
      indicacionNombre: selectedIndication?.nombre,
      forma,
      via,
      altoRiesgo: altoRiesgoFlag,
      peso,
      unidadPeso,
      dosis,
      unidadDosis,
      base,
      concCantidad,
      concUnidad,
      concVolumen,
      gotasPorMl,
      fraccionSolido,
      frecuencia,
      tomas,
      paso,
      maxToma,
      maxDia,
      maxDiaPorKg,
      duracionDias,
      tamanoEnvase,
      ...rangoProps
    });
  }, [
    modo,
    farmaco,
    selectedDrug,
    selectedIndication,
    forma,
    via,
    peso,
    unidadPeso,
    dosis,
    unidadDosis,
    base,
    cantidadComprobar,
    concCantidad,
    concUnidad,
    concVolumen,
    gotasPorMl,
    fraccionSolido,
    frecuencia,
    tomas,
    paso,
    maxToma,
    maxDia,
    maxDiaPorKg,
    duracionDias,
    tamanoEnvase
  ]);

  /* Concentración normalizada en vivo */
  const descConc = useMemo(
    () =>
      describirConcentracion({
        forma,
        concCantidad,
        concUnidad,
        concVolumen,
        unidadDosis,
        gotasPorMl
      }),
    [forma, concCantidad, concUnidad, concVolumen, unidadDosis, gotasPorMl]
  );

  /* Conversión de gramos a kg en vivo */
  const pesoEnKgPreview = useMemo(() => {
    if (unidadPeso !== 'g') return null;
    const p = parseDecimal(peso);
    if (!p.valido || p.valor === null || p.valor <= 0) return null;
    return limpiar(p.valor / 1000);
  }, [peso, unidadPeso]);

  /* Eco de interpretación de la pauta (barrera DÍA vs TOMA) */
  const ecoPauta = useMemo(() => {
    const pd = parseDecimal(dosis);
    const okDosis = pd.valido && pd.valor !== null && pd.valor > 0;
    if (!okDosis) return { pendiente: false, texto: '' };
    if (!base) {
      return {
        pendiente: true,
        texto: `Elija si ${fmtEntrada(pd.valor!)} ${unidadDosis}/kg es por DÍA o por TOMA.`
      };
    }
    let n: number | null = null;
    let etq = '';
    if (frecuencia && frecuencia !== 'personalizada') {
      n = FRECUENCIAS[frecuencia].tomas;
      etq = FRECUENCIAS[frecuencia].etiqueta || '';
    } else if (frecuencia === 'personalizada') {
      const pt = parseDecimal(tomas);
      if (pt.valido && pt.valor !== null && Number.isInteger(pt.valor) && pt.valor >= 1 && pt.valor <= CONFIG.MAX_TOMAS_DIA) {
        n = pt.valor;
        etq = etiquetaPersonalizada(n);
      }
    }
    const dTxt = fmtEntrada(pd.valor!);
    if (frecuencia === 'unica') {
      return {
        pendiente: false,
        texto: `Se interpretará como ${dTxt} ${unidadDosis}/kg en una sola administración (dosis única).`
      };
    }
    if (base === 'dia') {
      return {
        pendiente: false,
        texto: n
          ? `Se interpretará como ${dTxt} ${unidadDosis}/kg cada DÍA, repartidos en ${tomasTxt(n)} (${etq}) = ${fmtPorKg(limpiar(pd.valor! / n))} ${unidadDosis}/kg por toma.`
          : `Se interpretará como ${dTxt} ${unidadDosis}/kg cada DÍA. Elija la frecuencia para repartirla.`
      };
    }
    return {
      pendiente: false,
      texto: n
        ? `Se interpretará como ${dTxt} ${unidadDosis}/kg en CADA TOMA (${etq}) = ${fmtPorKg(limpiar(pd.valor! * n))} ${unidadDosis}/kg/día.`
        : `Se interpretará como ${dTxt} ${unidadDosis}/kg en CADA TOMA. Elija la frecuencia.`
    };
  }, [dosis, unidadDosis, base, frecuencia, tomas]);

  const handleAddToConsultation = useCallback(
    (r: ResultadoNumerico, resumen: string, pautaFamilia: string) => {
      const hora = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
      const alertaTope = Boolean(
        r.topes.toma?.supera ||
          r.topes.dia?.supera ||
          r.topes.toma?.superaRedondeo ||
          r.topes.dia?.superaRedondeo
      );
      const item: ConsultaItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        titulo: r.farmaco || (r.modo === 'comprobar' ? 'Pauta comprobada' : 'Fármaco'),
        resumen,
        pautaFamilia,
        alertaTope,
        modo: r.modo,
        pesoKg: r.peso,
        hora
      };
      setConsulta((prev) => [...prev, item]);
    },
    []
  );

  const nLimitesActivos =
    (maxToma.trim() ? 1 : 0) + (maxDia.trim() ? 1 : 0) + (maxDiaPorKg.trim() ? 1 : 0);
  const esSolido = FORMAS[forma].esSolido;
  const mostrarBarraMovil = res.estado === 'ok' && res.r !== null && !resultadosVisibles;
  const alertaBarra = Boolean(res.r && (res.r.topes.toma?.supera || res.r.topes.dia?.supera));

  return (
    <>
      <div className={`no-print min-h-screen ${mostrarBarraMovil ? 'pb-24 lg:pb-0' : ''}`}>
        <a
          href="#resultados-titulo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:font-bold focus:text-[var(--primary-text)]"
        >
          Saltar al resultado
        </a>

        {/* CABECERA */}
        <header className="border-b border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
                <rect width="64" height="64" rx="14" fill="#0a58a8" />
                <path d="M27 13h10v14h14v10H37v14H27V37H13V27h14z" fill="#fff" />
              </svg>
              <div className="min-w-0">
                <h1 className="m-0 truncate text-lg font-extrabold leading-tight">
                  Calculadora de dosis pediátricas
                </h1>
                <p className="m-0 text-xs text-[var(--muted)]">
                  Vademécum modular · PWA sin conexión · sin datos de pacientes
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  alternarTema();
                  anunciar(`Tema cambiado.`);
                }}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 text-sm font-semibold text-[var(--text)] hover:border-[var(--primary)]"
                title="Alternar tema: automático → claro → oscuro"
              >
                {tema === 'claro' ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : tema === 'oscuro' ? (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <SunMoon className="h-4 w-4" aria-hidden="true" />
                )}
                <span>Tema: {tema}</span>
              </button>
            </div>
          </div>

          {/* SELECTOR DE MODO (Calcular vs Comprobar) */}
          <div className="mx-auto max-w-[1220px] px-4 pb-3">
            <div
              role="tablist"
              aria-label="Modo de la calculadora"
              className="grid grid-cols-2 gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={modo === 'calcular'}
                onClick={() => setModo('calcular')}
                className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg px-3 text-sm font-bold transition ${
                  modo === 'calcular'
                    ? 'bg-[var(--primary)] text-[var(--primary-text)] shadow-sm'
                    : 'text-[var(--text)] hover:bg-[var(--surface)]'
                }`}
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Calcular pauta (peso → dosis)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={modo === 'comprobar'}
                onClick={() => setModo('comprobar')}
                className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg px-3 text-sm font-bold transition ${
                  modo === 'comprobar'
                    ? 'bg-[var(--primary)] text-[var(--primary-text)] shadow-sm'
                    : 'text-[var(--text)] hover:bg-[var(--surface)]'
                }`}
              >
                <CheckSquare className="h-4 w-4" aria-hidden="true" />
                <span>Comprobar pauta (mL → mg/kg)</span>
              </button>
            </div>
          </div>
        </header>

        {/* CONTENIDO PRINCIPAL */}
        <main className="mx-auto grid max-w-[1220px] gap-4 p-4 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:items-start">
          {/* COLUMNA FORMULARIO */}
          <form
            onSubmit={(e) => e.preventDefault()}
            noValidate
            autoComplete="off"
            aria-label="Datos para el cálculo"
            className="space-y-3"
          >
            {/* 1. VADEMÉCUM */}
            <VademecumSelector
              drugs={drugs}
              favoritos={favoritos}
              onToggleFavorite={alternarFavorito}
              selectedDrug={selectedDrug}
              selectedIndication={selectedIndication}
              selectedPresentation={selectedPresentation}
              onSelectDrug={handleSelectDrug}
              onSelectIndication={aplicarIndicacion}
              onSelectPresentation={aplicarPresentacion}
              onOpenCatalogModal={() => setCatalogModalOpen(true)}
            />

            {/* 2. PACIENTE (PESO kg/g) */}
            <section className="clinical-card p-4" aria-labelledby="h-paciente">
              <h2 id="h-paciente" className="m-0 mb-2.5 text-base font-bold">
                Paciente
              </h2>
              <label htmlFor="peso" className="mb-1 block text-sm font-semibold">
                Peso
              </label>
              <div className="flex items-stretch">
                <input
                  ref={pesoInputRef}
                  id="peso"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={peso}
                  onChange={(e) => setPeso(e.target.value)}
                  placeholder={unidadPeso === 'kg' ? 'p. ej., 18,5' : 'p. ej., 3450'}
                  aria-invalid={res.campos.peso?.error ? 'true' : undefined}
                  aria-describedby="peso-ayuda peso-msg"
                  className="clinical-input rounded-r-none"
                />
                <div
                  className="inline-flex overflow-hidden rounded-r-[10px] border-[1.5px] border-l-0 border-[var(--border-strong)] bg-[var(--surface-2)]"
                  role="group"
                  aria-label="Unidad de peso"
                >
                  {(['kg', 'g'] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnidadPeso(u)}
                      className={`min-w-[46px] cursor-pointer px-3 text-sm font-bold transition ${
                        unidadPeso === u
                          ? 'bg-[var(--primary)] text-[var(--primary-text)]'
                          : 'text-[var(--muted)] hover:text-[var(--text)]'
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
              <p id="peso-ayuda" className="mt-1 mb-0 text-xs text-[var(--muted)]">
                {pesoEnKgPreview !== null ? (
                  <strong className="tabular-nums text-[var(--primary)]">
                    Equivale a {fmtNum(pesoEnKgPreview, 3, 0)} kg
                  </strong>
                ) : (
                  'Admite coma o punto decimal. Para neonatos puede cambiar a gramos (g).'
                )}
              </p>
              <FieldMessage msg={res.campos.peso} id="peso-msg" />
            </section>

            {/* 3. FÁRMACO MANUAL Y FORMA FARMACÉUTICA */}
            <section className="clinical-card p-4" aria-labelledby="h-forma">
              <h2 id="h-forma" className="m-0 mb-2.5 text-base font-bold">
                Medicamento y forma farmacéutica
              </h2>
              <div className="mb-3">
                <label htmlFor="farmaco" className="mb-1 block text-sm font-semibold">
                  Nombre del fármaco <span className="font-normal text-[var(--muted)]">(opcional)</span>
                </label>
                <input
                  id="farmaco"
                  type="text"
                  maxLength={80}
                  spellCheck={false}
                  value={farmaco}
                  onChange={(e) => {
                    setFarmaco(e.target.value);
                  }}
                  placeholder="p. ej., Amoxicilina"
                  className="clinical-input"
                />
              </div>

              <fieldset>
                <legend className="mb-1.5 text-sm font-semibold">Forma farmacéutica</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(['liquido', 'gotas', 'comprimido', 'sobre'] as FormaFarmaceutica[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => handleChangeForma(f)}
                      className="clinical-chip text-xs"
                      data-active={forma === f}
                    >
                      {f === 'liquido'
                        ? 'Líquido (mL)'
                        : f === 'gotas'
                          ? 'Gotas'
                          : f === 'comprimido'
                            ? 'Comprimidos'
                            : 'Sobres'}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="mt-3">
                <legend className="mb-1.5 text-sm font-semibold">Vía de administración</legend>
                <div className="flex flex-wrap gap-1.5">
                  {LISTA_VIAS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVia(v)}
                      className="clinical-chip !min-h-[38px] !px-3 text-xs"
                      data-active={via === v}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </fieldset>
            </section>

            {/* 4. DOSIS PRESCRITA (Calcular) O CANTIDAD ADMINISTRADA (Comprobar) */}
            {modo === 'calcular' ? (
              <section className="clinical-card p-4" aria-labelledby="h-dosis">
                <h2 id="h-dosis" className="m-0 mb-2.5 text-base font-bold">
                  Dosis prescrita
                </h2>
                <div className="grid grid-cols-[minmax(0,1fr)_7rem] gap-2.5">
                  <div>
                    <label htmlFor="dosis" className="mb-1 block text-sm font-semibold">
                      Dosis por kg
                    </label>
                    <div className="flex items-stretch">
                      <input
                        id="dosis"
                        type="text"
                        inputMode="decimal"
                        value={dosis}
                        onChange={(e) => setDosis(e.target.value)}
                        placeholder="p. ej., 80"
                        aria-invalid={res.campos.dosis?.error ? 'true' : undefined}
                        aria-describedby="dosis-msg"
                        className="clinical-input rounded-r-none"
                      />
                      <span
                        className={`clinical-suffix text-xs ${
                          base === 'dia'
                            ? '!bg-[var(--dia-bg)] !text-[var(--dia)]'
                            : base === 'toma'
                              ? '!bg-[var(--toma-bg)] !text-[var(--toma)]'
                              : ''
                        }`}
                      >
                        {unidadDosis}/kg/{base === 'dia' ? 'día' : base === 'toma' ? (frecuencia === 'unica' ? 'dosis' : 'toma') : '…'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="unidad-dosis" className="mb-1 block text-sm font-semibold">
                      Unidad
                    </label>
                    <select
                      id="unidad-dosis"
                      value={unidadDosis}
                      onChange={(e) => setUnidadDosis(e.target.value as UnidadDosis)}
                      className="clinical-select"
                    >
                      <option value="mg">mg</option>
                      <option value="mcg">mcg</option>
                      <option value="UI">UI</option>
                    </select>
                  </div>
                </div>

                {/* Botones rápidos del rango si hay indicación seleccionada */}
                {selectedIndication && selectedIndication.dosisMin !== selectedIndication.dosisMax && (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="font-semibold text-[var(--muted)]">Rango referencia:</span>
                    {[
                      { label: `Mín (${fmtEntrada(selectedIndication.dosisMin)})`, val: selectedIndication.dosisMin },
                      {
                        label: `Habitual (${fmtEntrada(selectedIndication.dosisTipica)})`,
                        val: selectedIndication.dosisTipica
                      },
                      { label: `Máx (${fmtEntrada(selectedIndication.dosisMax)})`, val: selectedIndication.dosisMax }
                    ].map((b, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setDosis(numACampo(b.val))}
                        className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 font-semibold text-[var(--text)] hover:border-[var(--primary)]"
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                )}

                <FieldMessage msg={res.campos.dosis} id="dosis-msg" />

                {/* Selector obligatorio DÍA vs TOMA */}
                <fieldset className="mt-3 border-0 p-0">
                  <legend className="mb-1.5 text-sm font-semibold">
                    ¿La dosis es por kg y DÍA o por kg y TOMA?{' '}
                    <span className="font-normal text-[var(--muted)]">(obligatorio)</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="relative block cursor-pointer">
                      <input
                        type="radio"
                        name="base"
                        value="dia"
                        checked={base === 'dia'}
                        onChange={() => setBase('dia')}
                        className="sr-only"
                      />
                      <span
                        className={`flex min-h-[68px] flex-col justify-center rounded-xl border-2 px-3 py-2 transition ${
                          base === 'dia'
                            ? 'border-[var(--dia-border)] bg-[var(--dia-bg)] text-[var(--dia)]'
                            : ecoPauta.pendiente
                              ? 'border-dashed border-[var(--warn-border)] bg-[var(--surface-2)]'
                              : 'border-[var(--border-strong)] bg-[var(--surface-2)]'
                        }`}
                      >
                        <strong className="text-sm sm:text-base">● por kg y DÍA</strong>
                        <small className={`text-xs ${base === 'dia' ? 'opacity-90' : 'text-[var(--muted)]'}`}>
                          Total diario, se reparte entre las tomas
                        </small>
                      </span>
                    </label>

                    <label className="relative block cursor-pointer">
                      <input
                        type="radio"
                        name="base"
                        value="toma"
                        checked={base === 'toma'}
                        onChange={() => setBase('toma')}
                        className="sr-only"
                      />
                      <span
                        className={`flex min-h-[68px] flex-col justify-center rounded-xl border-2 px-3 py-2 transition ${
                          base === 'toma'
                            ? 'border-[var(--toma-border)] bg-[var(--toma-bg)] text-[var(--toma)]'
                            : ecoPauta.pendiente
                              ? 'border-dashed border-[var(--warn-border)] bg-[var(--surface-2)]'
                              : 'border-[var(--border-strong)] bg-[var(--surface-2)]'
                        }`}
                      >
                        <strong className="text-sm sm:text-base">● por kg y TOMA</strong>
                        <small className={`text-xs ${base === 'toma' ? 'opacity-90' : 'text-[var(--muted)]'}`}>
                          Cantidad en cada administración
                        </small>
                      </span>
                    </label>
                  </div>

                  {ecoPauta.texto && (
                    <p
                      className={`mt-2.5 mb-0 rounded-lg border-l-[5px] px-3 py-2 text-sm font-medium ${
                        base === 'dia'
                          ? 'border-l-[var(--dia-border)] bg-[var(--dia-bg)]'
                          : base === 'toma'
                            ? 'border-l-[var(--toma-border)] bg-[var(--toma-bg)]'
                            : 'border-l-[var(--warn-border)] bg-[var(--warn-bg)] font-bold'
                      }`}
                    >
                      {ecoPauta.texto}
                    </p>
                  )}
                </fieldset>
              </section>
            ) : (
              <section className="clinical-card p-4" aria-labelledby="h-comprobar">
                <h2 id="h-comprobar" className="m-0 mb-2.5 text-base font-bold">
                  Cantidad administrada por toma (a comprobar)
                </h2>
                <div className="grid grid-cols-[minmax(0,1fr)_7.5rem] gap-2.5">
                  <div>
                    <label htmlFor="cant-comprobar" className="mb-1 block text-sm font-semibold">
                      {forma === 'liquido'
                        ? 'Volumen por toma'
                        : forma === 'gotas'
                          ? 'Gotas por toma'
                          : `${FORMAS[forma].plural} por toma`}
                    </label>
                    <div className="flex items-stretch">
                      <input
                        id="cant-comprobar"
                        type="text"
                        inputMode="decimal"
                        value={cantidadComprobar}
                        onChange={(e) => setCantidadComprobar(e.target.value)}
                        placeholder={forma === 'liquido' ? 'p. ej., 6' : forma === 'gotas' ? 'p. ej., 20' : 'p. ej., 1,5'}
                        aria-invalid={res.campos.cantidadToma?.error ? 'true' : undefined}
                        className="clinical-input rounded-r-none"
                      />
                      <span className="clinical-suffix text-sm">
                        {forma === 'liquido' ? 'mL' : forma === 'gotas' ? 'gotas' : FORMAS[forma].plural}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="unidad-salida" className="mb-1 block text-sm font-semibold">
                      Ver en
                    </label>
                    <select
                      id="unidad-salida"
                      value={unidadDosis}
                      onChange={(e) => setUnidadDosis(e.target.value as UnidadDosis)}
                      className="clinical-select"
                    >
                      <option value="mg">mg</option>
                      <option value="mcg">mcg</option>
                      <option value="UI">UI</option>
                    </select>
                  </div>
                </div>
                <FieldMessage msg={res.campos.cantidadToma} id="cant-comprobar-msg" />
              </section>
            )}

            {/* 5. CONCENTRACIÓN DISPONIBLE */}
            <section className="clinical-card p-4" aria-labelledby="h-conc">
              <h2 id="h-conc" className="m-0 mb-2.5 text-base font-bold">
                {esSolido ? `Contenido por ${FORMAS[forma].singular}` : 'Concentración disponible'}
              </h2>
              <div
                className={`grid gap-2.5 ${
                  esSolido ? 'grid-cols-[minmax(0,1fr)_7.5rem]' : 'grid-cols-[minmax(0,1fr)_7.5rem] sm:grid-cols-[minmax(0,1fr)_7.5rem_minmax(0,1fr)]'
                }`}
              >
                <div>
                  <label htmlFor="conc-cant" className="mb-1 block text-sm font-semibold">
                    {concUnidad === '%' ? 'Cantidad (%)' : 'Cantidad'}
                  </label>
                  <input
                    id="conc-cant"
                    type="text"
                    inputMode="decimal"
                    value={concCantidad}
                    onChange={(e) => {
                      setConcCantidad(e.target.value);
                      setSelectedPresentation(null);
                    }}
                    placeholder={esSolido ? 'p. ej., 500' : 'p. ej., 250'}
                    aria-invalid={res.campos.concCantidad?.error ? 'true' : undefined}
                    className="clinical-input"
                  />
                </div>

                <div>
                  <label htmlFor="conc-unidad" className="mb-1 block text-sm font-semibold">
                    Unidad
                  </label>
                  <select
                    id="conc-unidad"
                    value={concUnidad}
                    onChange={(e) => handleChangeConcUnidad(e.target.value as UnidadConc)}
                    className="clinical-select"
                  >
                    <option value="mg">mg</option>
                    <option value="mcg">mcg</option>
                    <option value="g">g</option>
                    <option value="UI">UI</option>
                    {!esSolido && <option value="%">% p/v</option>}
                  </select>
                </div>

                {!esSolido && (
                  <div className="col-span-2 sm:col-span-1">
                    <label htmlFor="conc-vol" className="mb-1 block text-sm font-semibold">
                      en volumen (mL)
                    </label>
                    <div className="flex items-stretch">
                      <input
                        id="conc-vol"
                        type="text"
                        inputMode="decimal"
                        disabled={concUnidad === '%'}
                        value={concUnidad === '%' ? '1' : concVolumen}
                        onChange={(e) => {
                          setConcVolumen(e.target.value);
                          setSelectedPresentation(null);
                        }}
                        placeholder="p. ej., 5"
                        aria-invalid={res.campos.concVolumen?.error ? 'true' : undefined}
                        className="clinical-input rounded-r-none"
                      />
                      <span className="clinical-suffix text-sm">mL</span>
                    </div>
                  </div>
                )}
              </div>

              {forma === 'gotas' && (
                <div className="mt-3">
                  <label htmlFor="gotas-ml" className="mb-1 block text-sm font-semibold">
                    Equivalencia del gotero (gotas por 1 mL)
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex w-44 items-stretch">
                      <input
                        id="gotas-ml"
                        type="text"
                        inputMode="decimal"
                        value={gotasPorMl}
                        onChange={(e) => setGotasPorMl(e.target.value)}
                        aria-invalid={res.campos.gotasPorMl?.error ? 'true' : undefined}
                        className="clinical-input rounded-r-none"
                      />
                      <span className="clinical-suffix text-xs">gotas/mL</span>
                    </div>
                    {[20, 25, 30, 40].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGotasPorMl(String(g))}
                        className="clinical-chip !min-h-[38px] !px-3 text-xs"
                        data-active={gotasPorMl === String(g)}
                      >
                        {g} g/mL
                      </button>
                    ))}
                  </div>
                  <FieldMessage msg={res.campos.gotasPorMl} id="gotas-msg" />
                </div>
              )}

              {concUnidad === '%' && !esSolido && (
                <p className="mt-2 mb-0 rounded-lg border border-[var(--border)] bg-[var(--info-bg)] px-3 py-1.5 text-xs">
                  % p/v: <strong>1 % = 1 g/100 mL = 10 mg/mL</strong>. El volumen se fija en 1 mL.
                </p>
              )}

              <FieldMessage
                msg={res.campos.unidades || res.campos.concCantidad || res.campos.concVolumen || res.campos.concUnidad}
                id="conc-msg"
              />

              <p className="mt-2.5 mb-0 text-sm">
                {esSolido ? `Dosis por ${FORMAS[forma].singular}: ` : 'Concentración por 1 mL: '}
                <strong className="tabular-nums">{descConc ? descConc.texto : '—'}</strong>
                {descConc?.incompatible && (
                  <span className="ml-1.5 font-semibold text-[var(--danger)]">
                    · incompatible con {unidadDosis}
                  </span>
                )}
              </p>
            </section>

            {/* 6. FRECUENCIA */}
            <section className="clinical-card p-4" aria-labelledby="h-frec">
              <h2 id="h-frec" className="m-0 mb-2.5 text-base font-bold">
                Frecuencia / pauta
              </h2>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Frecuencia de administración">
                {FREQ_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={frecuencia === opt.id}
                    onClick={() => setFrecuencia(opt.id)}
                    className="clinical-chip text-sm"
                    data-active={frecuencia === opt.id}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {frecuencia === 'personalizada' && (
                <div className="mt-3">
                  <label htmlFor="tomas" className="mb-1 block text-sm font-semibold">
                    Número de tomas al día
                  </label>
                  <div className="flex max-w-xs items-stretch">
                    <input
                      id="tomas"
                      type="text"
                      inputMode="numeric"
                      value={tomas}
                      onChange={(e) => setTomas(e.target.value)}
                      placeholder="p. ej., 5"
                      aria-invalid={res.campos.tomas?.error ? 'true' : undefined}
                      className="clinical-input rounded-r-none"
                    />
                    <span className="clinical-suffix text-sm">tomas/día</span>
                  </div>
                  <FieldMessage msg={res.campos.tomas} id="tomas-msg" />
                </div>
              )}
            </section>

            {/* 7. PASO DE REDONDEO (solo en modo calcular) */}
            {modo === 'calcular' && (
              <section className="clinical-card p-4" aria-labelledby="h-paso">
                <h2 id="h-paso" className="m-0 mb-2 text-base font-bold">
                  {forma === 'liquido'
                    ? 'Paso de redondeo de jeringa'
                    : forma === 'gotas'
                      ? 'Redondeo de gotas'
                      : `Fraccionamiento permitido (${FORMAS[forma].plural})`}
                </h2>
                {forma === 'liquido' ? (
                  <>
                    <div className="flex flex-wrap gap-2">
                      {PASO_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setPaso(opt.value)}
                          className="clinical-chip text-sm"
                          data-active={paso === opt.value}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 mb-0 text-xs text-[var(--muted)]">
                      Automático: 0,1 mL si el volumen es &lt; 5 mL; 0,5 mL si es ≥ 5 mL. Ajústelo a la graduación real
                      de la jeringa.
                    </p>
                  </>
                ) : forma === 'gotas' ? (
                  <p className="m-0 text-sm text-[var(--muted)]">
                    Las gotas se redondean automáticamente a la <strong>gota entera</strong> más próxima.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {FRACCION_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setFraccionSolido(opt.value)}
                        className="clinical-chip text-sm"
                        data-active={fraccionSolido === opt.value}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* 8. DURACIÓN Y ENVASES (OPCIONAL) */}
            <details className="clinical-card p-4" open={Boolean(duracionDias || tamanoEnvase)}>
              <summary className="flex cursor-pointer items-center justify-between gap-2 text-base font-bold">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  Duración del tratamiento y envases{' '}
                  <span className="text-sm font-normal text-[var(--muted)]">(opcional)</span>
                </span>
                {duracionDias && (
                  <span className="rounded-full border border-[var(--primary)] bg-[var(--info-bg)] px-2 py-0.5 text-xs font-bold text-[var(--primary)]">
                    {duracionDias} d
                  </span>
                )}
              </summary>
              <div className="mt-3 space-y-3">
                <div>
                  <label htmlFor="duracion-dias" className="mb-1 block text-sm font-semibold">
                    Duración (días)
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex w-36 items-stretch">
                      <input
                        id="duracion-dias"
                        type="text"
                        inputMode="numeric"
                        value={duracionDias}
                        onChange={(e) => setDuracionDias(e.target.value)}
                        placeholder="p. ej., 7"
                        aria-invalid={res.campos.duracionDias?.error ? 'true' : undefined}
                        className="clinical-input rounded-r-none"
                      />
                      <span className="clinical-suffix text-sm">días</span>
                    </div>
                    {DIAS_RAPIDOS.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDuracionDias(duracionDias === String(d) ? '' : String(d))}
                        className="clinical-chip !min-h-[38px] !px-3 text-xs"
                        data-active={duracionDias === String(d)}
                      >
                        {d} d
                      </button>
                    ))}
                  </div>
                  <FieldMessage msg={res.campos.duracionDias} id="duracion-msg" />
                </div>

                <div>
                  <label htmlFor="tamano-envase" className="mb-1 block text-sm font-semibold">
                    {esSolido ? `Unidades por ${FORMAS[forma].envaseSingular}` : 'Volumen del frasco (mL)'}
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex w-40 items-stretch">
                      <input
                        id="tamano-envase"
                        type="text"
                        inputMode="decimal"
                        value={tamanoEnvase}
                        onChange={(e) => setTamanoEnvase(e.target.value)}
                        placeholder={esSolido ? 'p. ej., 30' : 'p. ej., 120'}
                        aria-invalid={res.campos.tamanoEnvase?.error ? 'true' : undefined}
                        className="clinical-input rounded-r-none"
                      />
                      <span className="clinical-suffix text-xs">{esSolido ? FORMAS[forma].plural : 'mL'}</span>
                    </div>
                    {!esSolido &&
                      ENVASES_LIQUIDO.map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setTamanoEnvase(tamanoEnvase === String(v) ? '' : String(v))}
                          className="clinical-chip !min-h-[38px] !px-2.5 text-xs"
                          data-active={tamanoEnvase === String(v)}
                        >
                          {v} mL
                        </button>
                      ))}
                  </div>
                  <FieldMessage msg={res.campos.tamanoEnvase} id="envase-msg" />
                </div>
              </div>
            </details>

            {/* 9. LÍMITES DE SEGURIDAD */}
            <details className="clinical-card p-4" open={nLimitesActivos > 0}>
              <summary className="flex cursor-pointer items-center justify-between gap-2 text-base font-bold">
                <span className="inline-flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-[var(--warn)]" aria-hidden="true" />
                  Límites de seguridad{' '}
                  <span className="text-sm font-normal text-[var(--muted)]">(editables)</span>
                </span>
                {nLimitesActivos > 0 && (
                  <span className="rounded-full border border-[var(--warn-border)] bg-[var(--warn-bg)] px-2 py-0.5 text-xs font-bold text-[var(--warn)]">
                    {nLimitesActivos === 1 ? '1 activo' : `${nLimitesActivos} activos`}
                    {limitesOrigenVademecum ? ' · vademécum' : ''}
                  </span>
                )}
              </summary>
              <p className="mt-2 mb-3 text-xs text-[var(--muted)]">
                {limitesOrigenVademecum
                  ? 'Topes precargados desde la referencia del vademécum: confírmelos o ajústelos según ficha técnica y edad.'
                  : 'Introduzca los topes máximos tras verificarlos en ficha técnica o protocolo. Nunca sobrescriben el cálculo original.'}
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="max-toma" className="mb-1 block text-sm font-semibold">
                    Máximo por toma
                  </label>
                  <div className="flex items-stretch">
                    <input
                      id="max-toma"
                      type="text"
                      inputMode="decimal"
                      value={maxToma}
                      onChange={(e) => {
                        setMaxToma(e.target.value);
                        setLimitesOrigenVademecum(false);
                      }}
                      aria-invalid={res.campos.maxToma?.error ? 'true' : undefined}
                      className="clinical-input rounded-r-none"
                    />
                    <span className="clinical-suffix text-xs">{unidadDosis}/toma</span>
                  </div>
                  <FieldMessage msg={res.campos.maxToma} id="max-toma-msg" />
                </div>

                <div>
                  <label htmlFor="max-dia" className="mb-1 block text-sm font-semibold">
                    Máximo diario (absoluto)
                  </label>
                  <div className="flex items-stretch">
                    <input
                      id="max-dia"
                      type="text"
                      inputMode="decimal"
                      value={maxDia}
                      onChange={(e) => {
                        setMaxDia(e.target.value);
                        setLimitesOrigenVademecum(false);
                      }}
                      aria-invalid={res.campos.maxDia?.error ? 'true' : undefined}
                      className="clinical-input rounded-r-none"
                    />
                    <span className="clinical-suffix text-xs">{unidadDosis}/día</span>
                  </div>
                  <FieldMessage msg={res.campos.maxDia} id="max-dia-msg" />
                </div>

                <div>
                  <label htmlFor="max-dia-kg" className="mb-1 block text-sm font-semibold">
                    Máximo diario por kg
                  </label>
                  <div className="flex items-stretch">
                    <input
                      id="max-dia-kg"
                      type="text"
                      inputMode="decimal"
                      value={maxDiaPorKg}
                      onChange={(e) => {
                        setMaxDiaPorKg(e.target.value);
                        setLimitesOrigenVademecum(false);
                      }}
                      aria-invalid={res.campos.maxDiaPorKg?.error ? 'true' : undefined}
                      className="clinical-input rounded-r-none"
                    />
                    <span className="clinical-suffix text-xs">{unidadDosis}/kg/d</span>
                  </div>
                  <FieldMessage msg={res.campos.maxDiaPorKg} id="max-dia-kg-msg" />
                </div>
              </div>
            </details>
          </form>

          {/* COLUMNA RESULTADOS */}
          <section
            ref={resultadosRef}
            className="lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto lg:pr-1"
            aria-labelledby="resultados-titulo"
          >
            <h2 id="resultados-titulo" ref={resTituloRef} tabIndex={-1} className="mt-0 mb-2.5 text-base font-bold">
              Resultado
            </h2>

            <ResultPanel
              res={res}
              onAddToConsultation={handleAddToConsultation}
              onSameWeightNewDrug={handleSameWeightNewDrug}
              onClearAll={handleClearAll}
              onPrint={() => window.print()}
              onAnnounce={anunciar}
            />

            <ConsultationList
              items={consulta}
              onRemove={(id) => setConsulta((prev) => prev.filter((x) => x.id !== id))}
              onClear={() => setConsulta([])}
              onPrint={() => window.print()}
              onAnnounce={anunciar}
            />
          </section>
        </main>

        {/* PIE DE PÁGINA */}
        <footer className="mx-auto max-w-[1220px] px-4 pt-2 pb-8 text-xs text-[var(--muted)]">
          <p className="my-1.5">
            <strong>Aviso clínico:</strong> herramienta de apoyo aritmético y vademécum modular. No sustituye el juicio
            clínico ni la ficha técnica vigente (
            <a
              href="https://cima.aemps.es"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--primary)] underline"
            >
              CIMA-AEMPS
            </a>
            ). Verifique siempre fármaco, presentación, dosis, intervalo y topes máximos antes de prescribir o
            administrar.
          </p>
          <p className="my-1.5">
            <strong>Privacidad:</strong> todos los cálculos se ejecutan localmente en tu dispositivo. No se guardan datos
            de pacientes ni historial clínico (solo la preferencia de tema y el catálogo local offline). · Licencia MIT ·
            v2.0.0
          </p>
        </footer>

        {/* BARRA FIJA MÓVIL */}
        {mostrarBarraMovil && res.r && (
          <button
            type="button"
            onClick={() => {
              resTituloRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              resTituloRef.current?.focus({ preventScroll: true });
            }}
            className={`fixed right-2.5 bottom-2.5 left-2.5 z-40 flex flex-col items-start rounded-2xl border-2 px-4 py-2.5 text-left shadow-xl lg:hidden ${
              alertaBarra
                ? 'border-[var(--danger-border)] bg-[var(--danger-bg)]'
                : 'border-[var(--primary)] bg-[var(--surface)]'
            }`}
          >
            <span className="tabular-nums text-lg font-extrabold text-[var(--text)]">
              {alertaBarra ? '⚠ ' : ''}
              {res.r.modo === 'comprobar'
                ? `${fmtPorKg(res.r.porKgToma)} ${res.r.unidad}/kg/toma · ${fmtPorKg(res.r.porKgDia)}/día`
                : `${fmtCantidadForma(res.r.red.cero ? res.r.cantidadToma : res.r.red.cantidadToma!, res.r.forma, {
                    paso: res.r.forma === 'liquido' ? res.r.red.paso : undefined
                  })} · ${res.r.unica ? 'Dosis única' : res.r.frecEtiqueta}`}
            </span>
            <span className="text-xs text-[var(--muted)]">
              {alertaBarra ? 'Supera un tope máximo · ' : ''}Ver resultado completo ↓
            </span>
          </button>
        )}

        <CatalogModal
          open={catalogModalOpen}
          onClose={() => setCatalogModalOpen(false)}
          drugs={drugs}
          meta={catalogMeta}
          onImport={async (nuevos, origen) => {
            await defaultDrugRepository.importCatalog(nuevos, origen);
            await cargarCatalogo();
            setSelectedDrug(null);
            setSelectedIndication(null);
            setSelectedPresentation(null);
          }}
          onReset={async () => {
            await defaultDrugRepository.resetToSeed();
            await cargarCatalogo();
            setSelectedDrug(null);
            setSelectedIndication(null);
            setSelectedPresentation(null);
          }}
        />

        <div className="sr-only" role="status" aria-live="polite">
          {srMsg}
        </div>
      </div>

      {/* HOJA DE IMPRESIÓN LIMPIA */}
      <PrintSheet res={res} consulta={consulta} />
    </>
  );
}

function FieldMessage({ msg, id }: { msg?: { error?: string; aviso?: string }; id: string }) {
  if (!msg?.error && !msg?.aviso) return null;
  return (
    <p
      id={id}
      aria-live="polite"
      className={`mt-1.5 mb-0 text-xs font-semibold ${
        msg.error ? 'text-[var(--danger)]' : 'text-[var(--warn)]'
      }`}
    >
      {msg.error || msg.aviso}
    </p>
  );
}

export default App;

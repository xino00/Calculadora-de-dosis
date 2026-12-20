import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Database,
  Search,
  ShieldAlert,
  Star,
  TriangleAlert,
  X
} from 'lucide-react';
import type { Drug, DrugIndication, DrugPresentation, ViaAdministracion } from '../types/drug';
import { FORMAS } from '../engine/constants';
import { fmtEntrada } from '../engine/format';

type FiltroVia = 'todas' | 'VO' | 'parenteral' | 'otras';

interface VademecumSelectorProps {
  drugs: Drug[];
  favoritos: string[];
  onToggleFavorite: (drugId: string) => void;
  selectedDrug: Drug | null;
  selectedIndication: DrugIndication | null;
  selectedPresentation: DrugPresentation | null;
  onSelectDrug: (drug: Drug | null) => void;
  onSelectIndication: (ind: DrugIndication) => void;
  onSelectPresentation: (pres: DrugPresentation) => void;
  onOpenCatalogModal: () => void;
}

function normalizar(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function obtenerVias(d: Drug): ViaAdministracion[] {
  const set = new Set<ViaAdministracion>();
  for (const ind of d.indicaciones) set.add(ind.via || 'VO');
  for (const pres of d.presentaciones) if (pres.via) set.add(pres.via);
  return Array.from(set);
}

function coincideFiltroVia(vias: ViaAdministracion[], filtro: FiltroVia): boolean {
  if (filtro === 'todas') return true;
  if (filtro === 'VO') return vias.includes('VO');
  if (filtro === 'parenteral') return vias.some((v) => v === 'IV' || v === 'IM');
  return vias.some((v) => v === 'SC' || v === 'Rectal' || v === 'IN' || v === 'Neb' || v === 'SL');
}

export function VademecumSelector({
  drugs,
  favoritos,
  onToggleFavorite,
  selectedDrug,
  selectedIndication,
  selectedPresentation,
  onSelectDrug,
  onSelectIndication,
  onSelectPresentation,
  onOpenCatalogModal
}: VademecumSelectorProps) {
  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [filtroVia, setFiltroVia] = useState<FiltroVia>('todas');
  const [soloFavoritos, setSoloFavoritos] = useState(false);
  const [categoriaSel, setCategoriaSel] = useState('');

  const categorias = useMemo(() => {
    const set = new Set<string>();
    for (const d of drugs) set.add(d.categoria || 'General');
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'es'));
  }, [drugs]);

  const drugsFavoritos = useMemo(
    () => favoritos.map((id) => drugs.find((d) => d.id === id)).filter((d): d is Drug => Boolean(d)),
    [drugs, favoritos]
  );

  const filtrados = useMemo(() => {
    const q = normalizar(query.trim());
    return drugs.filter((d) => {
      if (soloFavoritos && !favoritos.includes(d.id)) return false;
      if (categoriaSel && (d.categoria || 'General') !== categoriaSel) return false;
      const vias = obtenerVias(d);
      if (!coincideFiltroVia(vias, filtroVia)) return false;
      if (!q) return true;
      const campos = [
        d.nombre,
        d.principioActivo,
        d.categoria,
        ...(d.aliasComerciales || []),
        ...d.indicaciones.map((i) => `${i.nombre} ${i.via || ''}`),
        ...d.presentaciones.map((p) => `${p.nombre} ${p.via || ''}`)
      ];
      return campos.some((x) => normalizar(x).includes(q));
    });
  }, [drugs, query, soloFavoritos, favoritos, categoriaSel, filtroVia]);

  const agrupados = useMemo(() => {
    const map = new Map<string, Drug[]>();
    for (const d of filtrados) {
      const cat = d.categoria || 'General';
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat)!.push(d);
    }
    return Array.from(map.entries());
  }, [filtrados]);

  return (
    <section className="clinical-card p-4" aria-labelledby="h-vademecum">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <h2 id="h-vademecum" className="m-0 flex items-center gap-2 text-base font-bold">
          <BookOpen className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          Vademécum rápido <span className="text-sm font-normal text-[var(--muted)]">({drugs.length} fármacos)</span>
        </h2>
        <button
          type="button"
          onClick={onOpenCatalogModal}
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--primary)]"
        >
          <Database className="h-3.5 w-3.5" aria-hidden="true" />
          Catálogo / CSV
        </button>
      </div>

      {/* Acceso rápido a favoritos fijados */}
      {drugsFavoritos.length > 0 && (
        <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-[var(--muted)]">
            <Star className="h-3 w-3 fill-amber-400 text-amber-500" aria-hidden="true" />
            Favoritos:
          </span>
          {drugsFavoritos.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                onSelectDrug(d);
                setQuery('');
                setDropdownOpen(false);
              }}
              className={`min-h-[30px] cursor-pointer rounded-full border px-2.5 text-xs font-semibold transition ${
                selectedDrug?.id === d.id
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-text)]'
                  : 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--primary)]'
              }`}
            >
              {d.nombre}
            </button>
          ))}
        </div>
      )}

      {/* Buscador de fármaco */}
      <div className="relative">
        <label htmlFor="vademecum-buscar" className="sr-only">
          Buscar fármaco, marca comercial o indicación en el vademécum
        </label>
        <div className="relative flex items-center">
          <Search
            className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--muted)]"
            aria-hidden="true"
          />
          <input
            id="vademecum-buscar"
            type="text"
            value={selectedDrug && !dropdownOpen ? selectedDrug.nombre : query}
            onFocus={() => {
              setDropdownOpen(true);
              if (selectedDrug) setQuery('');
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setDropdownOpen(true);
            }}
            placeholder="Buscar principio activo, marca (Dalsy, Apiretal, Stesolid…) o indicación"
            autoComplete="off"
            className="clinical-input pl-9 pr-10"
          />
          {(selectedDrug || query) && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setDropdownOpen(false);
                onSelectDrug(null);
              }}
              className="absolute right-2 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
              aria-label="Quitar fármaco del vademécum"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filtros rápidos de vía, favoritos y categoría */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'todas', label: 'Todas' },
              { id: 'VO', label: 'VO' },
              { id: 'parenteral', label: 'IV / IM' },
              { id: 'otras', label: 'Otras' }
            ] as { id: FiltroVia; label: string }[]
          ).map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => {
                setFiltroVia(chip.id);
                setDropdownOpen(true);
              }}
              className={`min-h-[32px] cursor-pointer rounded-full border px-2.5 text-xs font-semibold transition ${
                filtroVia === chip.id
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-text)]'
                  : 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--primary)]'
              }`}
            >
              {chip.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              setSoloFavoritos((v) => !v);
              setDropdownOpen(true);
            }}
            className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-full border px-2.5 text-xs font-semibold transition ${
              soloFavoritos
                ? 'border-amber-500 bg-amber-500/20 text-[var(--text)]'
                : 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--primary)]'
            }`}
          >
            <Star
              className={`h-3 w-3 ${soloFavoritos ? 'fill-amber-400 text-amber-500' : 'text-[var(--muted)]'}`}
              aria-hidden="true"
            />
            Favoritos
          </button>

          <select
            aria-label="Filtrar por categoría terapéutica"
            value={categoriaSel}
            onChange={(e) => {
              setCategoriaSel(e.target.value);
              setDropdownOpen(true);
            }}
            className="min-h-[32px] max-w-full flex-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text)]"
          >
            <option value="">Todas las categorías</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {dropdownOpen && (
          <div className="absolute left-0 right-0 z-30 mt-1.5 max-h-80 overflow-y-auto rounded-xl border-2 border-[var(--primary)] bg-[var(--surface)] shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs text-[var(--muted)]">
              <span>{filtrados.length} resultados</span>
              <button
                type="button"
                onClick={() => setDropdownOpen(false)}
                className="cursor-pointer font-semibold text-[var(--primary)]"
              >
                Cerrar
              </button>
            </div>
            {agrupados.length === 0 ? (
              <p className="p-3 text-sm text-[var(--muted)]">
                Sin coincidencias con los filtros actuales. Puedes limpiar filtros o introducir los datos manualmente.
              </p>
            ) : (
              agrupados.map(([categoria, items]) => (
                <div key={categoria}>
                  <div className="bg-[var(--surface-2)] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[var(--muted)]">
                    {categoria} ({items.length})
                  </div>
                  {items.map((d) => {
                    const vias = obtenerVias(d);
                    const isFav = favoritos.includes(d.id);
                    return (
                      <div
                        key={d.id}
                        className="flex items-stretch border-b border-[var(--border)] hover:bg-[var(--info-bg)]"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelectDrug(d);
                            setQuery('');
                            setDropdownOpen(false);
                          }}
                          className="flex min-w-0 flex-1 cursor-pointer items-start justify-between gap-2 px-3 py-2 text-left"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-bold text-[var(--text)]">{d.nombre}</span>
                              {d.altoRiesgo && (
                                <span className="inline-flex items-center gap-0.5 rounded-full border border-[var(--danger-border)] bg-[var(--danger-bg)] px-1.5 py-0 text-[10px] font-extrabold text-[var(--danger)]">
                                  <ShieldAlert className="h-2.5 w-2.5" aria-hidden="true" />
                                  ALTO RIESGO
                                </span>
                              )}
                            </div>
                            <div className="truncate text-xs text-[var(--muted)]">
                              {d.aliasComerciales && d.aliasComerciales.length > 0 && (
                                <span className="font-semibold text-[var(--text)]/80">
                                  {d.aliasComerciales.join(', ')} ·{' '}
                                </span>
                              )}
                              {d.indicaciones.map((i) => i.nombre).join(' · ')}
                            </div>
                          </div>
                          <div className="flex shrink-0 flex-col items-end gap-1">
                            <div className="flex flex-wrap justify-end gap-1">
                              {vias.slice(0, 3).map((v) => (
                                <span
                                  key={v}
                                  className="rounded border border-[var(--border-strong)] bg-[var(--surface-2)] px-1.5 py-0 text-[10px] font-bold text-[var(--text)]"
                                >
                                  {v}
                                </span>
                              ))}
                            </div>
                            <span
                              className={`rounded-full border px-1.5 py-0 text-[10px] font-bold ${
                                d.revisado
                                  ? 'border-[var(--ok-border)] bg-[var(--ok-bg)] text-[var(--ok)]'
                                  : 'border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn)]'
                              }`}
                            >
                              {d.revisado ? 'Revisado' : 'No revisado'}
                            </span>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(d.id)}
                          aria-label={isFav ? `Quitar ${d.nombre} de favoritos` : `Añadir ${d.nombre} a favoritos`}
                          className="inline-flex w-10 shrink-0 cursor-pointer items-center justify-center border-l border-[var(--border)] text-[var(--muted)] hover:text-amber-500"
                        >
                          <Star
                            className={`h-4 w-4 ${isFav ? 'fill-amber-400 text-amber-500' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Detalle del fármaco seleccionado: indicación y presentación */}
      {selectedDrug && (
        <div className="mt-3 space-y-3 border-t border-[var(--border)] pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <strong className="text-sm text-[var(--text)]">{selectedDrug.nombre}</strong>
              {selectedDrug.altoRiesgo && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--danger-border)] bg-[var(--danger-bg)] px-2 py-0.5 text-[11px] font-extrabold text-[var(--danger)]">
                  <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                  ALTO RIESGO (ISMP)
                </span>
              )}
              {selectedDrug.aliasComerciales && selectedDrug.aliasComerciales.length > 0 && (
                <span className="text-xs text-[var(--muted)]">
                  ({selectedDrug.aliasComerciales.join(', ')})
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => onToggleFavorite(selectedDrug.id)}
              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 text-xs font-semibold text-[var(--text)] hover:border-amber-500"
            >
              <Star
                className={`h-3.5 w-3.5 ${
                  favoritos.includes(selectedDrug.id) ? 'fill-amber-400 text-amber-500' : 'text-[var(--muted)]'
                }`}
                aria-hidden="true"
              />
              {favoritos.includes(selectedDrug.id) ? 'Favorito' : 'Fijar'}
            </button>
          </div>

          <div
            className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-xs ${
              selectedDrug.revisado
                ? 'border-[var(--ok-border)] bg-[var(--ok-bg)] text-[var(--ok)]'
                : 'border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--text)]'
            }`}
          >
            {selectedDrug.revisado ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ok)]" aria-hidden="true" />
            ) : (
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warn)]" aria-hidden="true" />
            )}
            <div>
              {selectedDrug.revisado ? (
                <>
                  <strong>Registro revisado</strong>
                  {selectedDrug.revisadoPor ? ` por ${selectedDrug.revisadoPor}` : ''}
                  {selectedDrug.fechaRevision ? ` (${selectedDrug.fechaRevision})` : ''}
                  {selectedDrug.fuente ? ` · ${selectedDrug.fuente}` : ''}.
                </>
              ) : (
                <>
                  <strong className="text-[var(--warn)]">Ejemplo NO REVISADO.</strong> Verifique dosis, vía, rango y
                  topes frente a Pediamécum / ficha técnica vigente (CIMA-AEMPS).
                </>
              )}
              {selectedDrug.notasGenerales && <p className="mt-1 mb-0">{selectedDrug.notasGenerales}</p>}
            </div>
          </div>

          {/* Selector de indicación */}
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
              1. Indicación y pauta de referencia
            </p>
            <div className="grid gap-1.5">
              {selectedDrug.indicaciones.map((ind) => {
                const active = selectedIndication?.id === ind.id;
                const rangoTxt =
                  ind.dosisMin === ind.dosisMax
                    ? `${fmtEntrada(ind.dosisTipica)} ${ind.unidadDosis}/kg/${ind.base === 'dia' ? 'día' : 'toma'}`
                    : `${fmtEntrada(ind.dosisMin)}–${fmtEntrada(ind.dosisMax)} ${ind.unidadDosis}/kg/${ind.base === 'dia' ? 'día' : 'toma'}`;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => onSelectIndication(ind)}
                    className={`cursor-pointer rounded-xl border-2 p-2.5 text-left transition ${
                      active
                        ? 'border-[var(--primary)] bg-[var(--info-bg)]'
                        : 'border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--primary)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="flex flex-wrap items-center gap-1.5 text-sm font-bold text-[var(--text)]">
                        {ind.via && (
                          <span className="rounded border border-[var(--primary)] bg-[var(--surface)] px-1.5 py-0 text-[10px] font-extrabold text-[var(--primary)]">
                            {ind.via}
                          </span>
                        )}
                        {ind.nombre}
                      </span>
                      <span className="tabular-nums rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2 py-0.5 text-xs font-bold text-[var(--primary)]">
                        {rangoTxt}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5 text-xs text-[var(--muted)]">
                      {ind.maxToma && (
                        <span className="font-semibold">
                          Tope toma: {fmtEntrada(ind.maxToma)} {ind.unidadDosis}
                        </span>
                      )}
                      {ind.maxDia && (
                        <span className="font-semibold">
                          Tope día: {fmtEntrada(ind.maxDia)} {ind.unidadDosis}
                        </span>
                      )}
                      {ind.maxDiaPorKg && (
                        <span className="font-semibold">
                          Tope/kg: {fmtEntrada(ind.maxDiaPorKg)} {ind.unidadDosis}/kg/d
                        </span>
                      )}
                      {ind.edadMinima && <span>Edad mín.: {ind.edadMinima}</span>}
                      {ind.pesoMinimoKg && <span>Peso mín.: {fmtEntrada(ind.pesoMinimoKg)} kg</span>}
                      {ind.dilucionNota && (
                        <span className="block w-full font-medium text-[var(--text)]">
                          Adm./dilución: {ind.dilucionNota}
                        </span>
                      )}
                      {ind.nota && <span className="block w-full">{ind.nota}</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selector de presentación */}
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
              2. Presentación comercial / fórmula
            </p>
            <div className="flex flex-wrap gap-1.5">
              {selectedDrug.presentaciones.map((pres) => {
                const active = selectedPresentation?.id === pres.id;
                return (
                  <button
                    key={pres.id}
                    type="button"
                    onClick={() => onSelectPresentation(pres)}
                    className={`min-h-[42px] cursor-pointer rounded-xl border-2 px-3 py-1.5 text-left text-xs font-semibold transition ${
                      active
                        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-text)]'
                        : 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--primary)]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      {pres.via && (
                        <span
                          className={`rounded border px-1 py-0 text-[10px] font-bold ${
                            active ? 'border-white/60 bg-white/15' : 'border-[var(--border-strong)] bg-[var(--surface)]'
                          }`}
                        >
                          {pres.via}
                        </span>
                      )}
                      <span>{pres.nombre}</span>
                    </div>
                    <div className={`text-[11px] font-normal ${active ? 'opacity-90' : 'text-[var(--muted)]'}`}>
                      {FORMAS[pres.forma].etiqueta}
                    </div>
                  </button>
                );
              })}
            </div>
            {selectedPresentation?.nota && (
              <p className="mt-1.5 text-xs text-[var(--muted)]">{selectedPresentation.nota}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

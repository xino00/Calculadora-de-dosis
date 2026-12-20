import { describe, expect, it } from 'vitest';
import { LocalDrugRepository } from './localRepository';
import { SEED_CATALOG } from './seedCatalog';
import { exportarCatalogoCsv, validarCatalogoJson } from './validateCatalog';
import { createRemoteDrugRepository } from './remoteRepositoryTemplate';
import { calcular } from '../engine/index';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
    removeItem: (k: string) => {
      map.delete(k);
    }
  };
}

describe('Catálogo y DrugRepository', () => {
  it('El catálogo inicial contiene >= 100 fármacos válidos y todos están marcados revisado: false', () => {
    const v = validarCatalogoJson(SEED_CATALOG);
    expect(v.valido, v.errores.join('\n')).toBe(true);
    expect(v.drugs.length).toBeGreaterThanOrEqual(100);
    expect(v.drugs.every((d) => d.revisado === false)).toBe(true);
  });

  it('Todas las combinaciones fármaco × indicación × presentación calculan sin errores ni NaN', () => {
    const fallos: string[] = [];
    for (const d of SEED_CATALOG) {
      for (const ind of d.indicaciones) {
        if (ind.maxToma && ind.maxDia && ind.maxToma > ind.maxDia) {
          fallos.push(`${d.id}/${ind.id}: maxToma (${ind.maxToma}) > maxDia (${ind.maxDia})`);
        }
        if (ind.dosisTipica < ind.dosisMin || ind.dosisTipica > ind.dosisMax) {
          fallos.push(`${d.id}/${ind.id}: dosisTipica fuera de rango`);
        }
        for (const pres of d.presentaciones) {
          const res = calcular({
            farmaco: d.nombre,
            indicacionNombre: ind.nombre,
            forma: pres.forma,
            via: pres.via || ind.via || 'VO',
            altoRiesgo: Boolean(d.altoRiesgo),
            peso: '15',
            dosis: ind.dosisTipica,
            unidadDosis: ind.unidadDosis,
            base: ind.base,
            concCantidad: pres.concCantidad,
            concUnidad: pres.concUnidad,
            concVolumen: pres.concVolumen ?? 1,
            gotasPorMl: pres.gotasPorMl,
            fraccionSolido: pres.fraccionable ?? 0.5,
            frecuencia: ind.frecuenciaDefault,
            tomas: ind.tomasDefault,
            maxToma: ind.maxToma,
            maxDia: ind.maxDia,
            maxDiaPorKg: ind.maxDiaPorKg,
            pesoMinimoKg: ind.pesoMinimoKg,
            edadMinima: ind.edadMinima,
            dilucionNota: ind.dilucionNota,
            rangoMin: ind.dosisMin,
            rangoMax: ind.dosisMax,
            rangoBase: ind.base,
            rangoUnidad: ind.unidadDosis
          });
          if (res.estado !== 'ok' || !res.r) {
            fallos.push(`${d.id}/${ind.id}/${pres.id}: estado=${res.estado} (${res.errores.map((e) => e.msg).join('; ')})`);
            continue;
          }
          if (!Number.isFinite(res.r.dosisToma) || res.r.dosisToma <= 0) {
            fallos.push(`${d.id}/${ind.id}/${pres.id}: dosisToma inválida`);
          }
          if (!Number.isFinite(res.r.cantidadToma) || res.r.cantidadToma <= 0) {
            fallos.push(`${d.id}/${ind.id}/${pres.id}: cantidadToma inválida`);
          }
          if (res.resumen.includes('NaN') || res.resumen.includes('Infinity')) {
            fallos.push(`${d.id}/${ind.id}/${pres.id}: resumen contiene NaN/Infinity`);
          }
        }
      }
    }
    expect(fallos, fallos.join('\n')).toEqual([]);
  });

  it('Busca por nombres comerciales españoles (aliasComerciales) sin distinguir tildes', async () => {
    const repo = new LocalDrugRepository(createMemoryStorage());
    const marcas: [string, string][] = [
      ['Dalsy', 'ibuprofeno'],
      ['Apiretal', 'paracetamol'],
      ['Estilsona', 'prednisolona'],
      ['Augmentine', 'amoxicilina-clavulanico'],
      ['Stesolid', 'diazepam']
    ];
    for (const [marca, expectedId] of marcas) {
      const hits = await repo.search(marca);
      expect(hits.some((d) => d.id === expectedId), `No se encontró ${expectedId} buscando "${marca}"`).toBe(true);
    }
  });

  it('Exporta CSV de auditoría con BOM UTF-8, separador ; y una fila por combinación', () => {
    const csv = exportarCatalogoCsv(SEED_CATALOG);
    expect(csv.startsWith('\uFEFF')).toBe(true);
    const lineas = csv.trim().split('\r\n');
    expect(lineas[0]).toContain('id_farmaco;nombre;principio_activo;categoria;alias_comerciales;alto_riesgo;revisado');
    let totalCombos = 0;
    for (const d of SEED_CATALOG) {
      totalCombos += d.indicaciones.length * d.presentaciones.length;
    }
    expect(lineas.length).toBe(totalCombos + 1);
  });

  it('Busca sin distinguir tildes por nombre, categoría o indicación', async () => {
    const repo = new LocalDrugRepository(createMemoryStorage());
    const r1 = await repo.search('amoxicilina');
    expect(r1.length).toBeGreaterThanOrEqual(2);

    const r2 = await repo.search('laringitis');
    expect(r2.some((d) => d.id === 'dexametasona')).toBe(true);

    const r3 = await repo.search('antibioticos');
    expect(r3.length).toBeGreaterThanOrEqual(4);
  });

  it('Importa un catálogo JSON válido, lo persiste y permite restaurar el inicial', async () => {
    const repo = new LocalDrugRepository(createMemoryStorage());
    const custom = [
      {
        ...SEED_CATALOG[0],
        id: 'mi-farmaco',
        nombre: 'Mi Fármaco Revisado',
        revisado: true,
        fuente: 'CIMA-AEMPS 2026',
        revisadoPor: 'Servicio Pediatría',
        fechaRevision: '2026-12-20'
      }
    ];
    await repo.importCatalog(custom, 'Protocolo Local');
    const all = await repo.getAll();
    expect(all.length).toBe(1);
    expect(all[0].revisado).toBe(true);
    expect((await repo.getMeta()).origen).toBe('local-import');

    await repo.resetToSeed();
    expect((await repo.getAll()).length).toBe(SEED_CATALOG.length);
    expect((await repo.getMeta()).origen).toBe('seed');
  });

  it('Rechaza catálogos mal formados con mensajes claros', () => {
    const bad = validarCatalogoJson([{ id: 'x', nombre: 'Sin datos', indicaciones: [], presentaciones: [] }]);
    expect(bad.valido).toBe(false);
    expect(bad.errores.length).toBeGreaterThan(0);
  });

  it('El adaptador remoto hace fallback offline al repositorio local si falla la red', async () => {
    const fallback = new LocalDrugRepository(createMemoryStorage());
    const remote = createRemoteDrugRepository(
      {
        nombreOrigen: 'API Test',
        async fetchDrugs() {
          throw new Error('Sin conexión');
        }
      },
      fallback
    );
    const drugs = await remote.getAll();
    expect(drugs.length).toBe(SEED_CATALOG.length);
  });
});

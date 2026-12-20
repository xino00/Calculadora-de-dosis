import type { CatalogMeta, Drug, DrugRepository } from '../types/drug';
import { LocalDrugRepository } from './localRepository';
import { validarCatalogoJson } from './validateCatalog';

export interface RemoteCatalogFetcher {
  nombreOrigen: string;
  fetchDrugs(): Promise<unknown>;
}

/**
 * Adaptador listo para conectar una base de datos externa (Supabase, REST API, JSON remoto)
 * manteniendo caché offline automática mediante LocalDrugRepository.
 *
 * Ejemplo con Supabase:
 * ```ts
 * const repo = createRemoteDrugRepository({
 *   nombreOrigen: 'Supabase Vademécum',
 *   async fetchDrugs() {
 *     const { data, error } = await supabase.from('drugs').select('*, indicaciones(*), presentaciones(*)');
 *     if (error) throw error;
 *     return data;
 *   }
 * });
 * ```
 */
export function createRemoteDrugRepository(
  fetcher: RemoteCatalogFetcher,
  fallbackRepo: LocalDrugRepository = new LocalDrugRepository()
): DrugRepository {
  let cacheMemoria: Drug[] | null = null;
  let ultimaSync: string | undefined;

  async function sincronizar(): Promise<Drug[]> {
    try {
      const raw = await fetcher.fetchDrugs();
      const valid = validarCatalogoJson(raw);
      if (!valid.valido) {
        throw new Error(`Catálogo remoto inválido: ${valid.errores.join('; ')}`);
      }
      cacheMemoria = valid.drugs;
      ultimaSync = new Date().toISOString();
      try {
        await fallbackRepo.importCatalog(valid.drugs, `${fetcher.nombreOrigen} (caché offline)`);
      } catch {
        // Si localStorage no está disponible, se mantiene en memoria.
      }
      return valid.drugs;
    } catch {
      return fallbackRepo.getAll();
    }
  }

  return {
    async getAll() {
      if (cacheMemoria) return cacheMemoria;
      return sincronizar();
    },
    async getById(id: string) {
      const all = await this.getAll();
      return all.find((d) => d.id === id);
    },
    async search(query: string) {
      const all = await this.getAll();
      const q = query.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (!q) return all;
      return all.filter((d) =>
        [
          d.nombre,
          d.principioActivo,
          d.categoria,
          ...(d.aliasComerciales || []),
          ...d.indicaciones.map((i) => `${i.nombre} ${i.via || ''}`),
          ...d.presentaciones.map((p) => `${p.nombre} ${p.via || ''}`)
        ].some((s) =>
          s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(q)
        )
      );
    },
    async getMeta(): Promise<CatalogMeta> {
      if (cacheMemoria) {
        return {
          origen: 'remote',
          nombreOrigen: fetcher.nombreOrigen,
          actualizadoEn: ultimaSync,
          totalFarmacos: cacheMemoria.length
        };
      }
      return fallbackRepo.getMeta();
    }
  };
}

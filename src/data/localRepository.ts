import type { CatalogMeta, Drug, DrugRepository } from '../types/drug';
import { SEED_CATALOG } from './seedCatalog';
import { validarCatalogoJson } from './validateCatalog';

export const STORAGE_CATALOG_KEY = 'calc-dosis-catalogo-v1';

interface StoredCatalog {
  nombreOrigen: string;
  actualizadoEn: string;
  drugs: Drug[];
}

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Implementación local/offline de DrugRepository.
 * Usa SEED_CATALOG por defecto y permite importar un catálogo JSON externo
 * guardado localmente (sin almacenar nunca datos de pacientes).
 */
export class LocalDrugRepository implements DrugRepository {
  private storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

  constructor(storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>) {
    if (storage) {
      this.storage = storage;
    } else if (typeof window !== 'undefined' && window.localStorage) {
      this.storage = window.localStorage;
    }
  }

  private leerGuardado(): StoredCatalog | null {
    if (!this.storage) return null;
    try {
      const raw = this.storage.getItem(STORAGE_CATALOG_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<StoredCatalog>;
      const valid = validarCatalogoJson(parsed.drugs);
      if (!valid.valido) return null;
      return {
        nombreOrigen: typeof parsed.nombreOrigen === 'string' ? parsed.nombreOrigen : 'Catálogo importado',
        actualizadoEn: typeof parsed.actualizadoEn === 'string' ? parsed.actualizadoEn : new Date().toISOString(),
        drugs: valid.drugs
      };
    } catch {
      return null;
    }
  }

  async getAll(): Promise<Drug[]> {
    const guardado = this.leerGuardado();
    return guardado ? guardado.drugs : SEED_CATALOG;
  }

  async getById(id: string): Promise<Drug | undefined> {
    const all = await this.getAll();
    return all.find((d) => d.id === id);
  }

  async search(query: string): Promise<Drug[]> {
    const all = await this.getAll();
    const q = normalizar(query.trim());
    if (!q) return all;
    return all.filter((d) => {
      const campos = [
        d.nombre,
        d.principioActivo,
        d.categoria,
        ...(d.aliasComerciales || []),
        ...d.indicaciones.map((i) => `${i.nombre} ${i.via || ''}`),
        ...d.presentaciones.map((p) => `${p.nombre} ${p.via || ''}`)
      ];
      return campos.some((c) => normalizar(c).includes(q));
    });
  }

  async getMeta(): Promise<CatalogMeta> {
    const guardado = this.leerGuardado();
    if (guardado) {
      return {
        origen: 'local-import',
        nombreOrigen: guardado.nombreOrigen,
        actualizadoEn: guardado.actualizadoEn,
        totalFarmacos: guardado.drugs.length
      };
    }
    return {
      origen: 'seed',
      nombreOrigen: 'Catálogo inicial de demostración (no revisado)',
      totalFarmacos: SEED_CATALOG.length
    };
  }

  async importCatalog(drugs: Drug[], nombreOrigen = 'Catálogo JSON importado'): Promise<void> {
    const valid = validarCatalogoJson(drugs);
    if (!valid.valido) {
      throw new Error(valid.errores.join('\n'));
    }
    if (!this.storage) {
      throw new Error('Almacenamiento local no disponible en este entorno.');
    }
    const payload: StoredCatalog = {
      nombreOrigen,
      actualizadoEn: new Date().toISOString(),
      drugs: valid.drugs
    };
    this.storage.setItem(STORAGE_CATALOG_KEY, JSON.stringify(payload));
  }

  async resetToSeed(): Promise<void> {
    if (this.storage) {
      this.storage.removeItem(STORAGE_CATALOG_KEY);
    }
  }
}

export const defaultDrugRepository = new LocalDrugRepository();

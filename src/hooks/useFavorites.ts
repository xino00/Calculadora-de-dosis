import { useCallback, useEffect, useState } from 'react';

const CLAVE_FAVORITOS = 'calc-dosis-favoritos-v1';

function leerFavoritos(): string[] {
  try {
    const raw = localStorage.getItem(CLAVE_FAVORITOS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === 'string' && x.trim().length > 0);
  } catch {
    return [];
  }
}

/**
 * Preferencias locales de fármacos favoritos (SOLO IDs del catálogo, cero datos de pacientes).
 */
export function useFavorites() {
  const [favoritos, setFavoritos] = useState<string[]>(leerFavoritos);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify(favoritos));
    } catch {
      // almacenamiento no disponible
    }
  }, [favoritos]);

  const esFavorito = useCallback((id: string) => favoritos.includes(id), [favoritos]);

  const alternarFavorito = useCallback((id: string) => {
    setFavoritos((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  return { favoritos, esFavorito, alternarFavorito };
}

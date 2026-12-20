import { useCallback, useEffect, useState } from 'react';

export type TemaModo = 'auto' | 'claro' | 'oscuro';

const CLAVE_TEMA = 'calc-dosis-tema';
const ORDEN: TemaModo[] = ['auto', 'claro', 'oscuro'];

function leerTemaInicial(): TemaModo {
  try {
    const v = localStorage.getItem(CLAVE_TEMA);
    if (v === 'claro' || v === 'oscuro') return v;
  } catch {
    // sin localStorage
  }
  return 'auto';
}

export function useTheme() {
  const [tema, setTema] = useState<TemaModo>(leerTemaInicial);

  useEffect(() => {
    const root = document.documentElement;
    if (tema === 'auto') root.removeAttribute('data-tema');
    else root.setAttribute('data-tema', tema);
    try {
      if (tema === 'auto') localStorage.removeItem(CLAVE_TEMA);
      else localStorage.setItem(CLAVE_TEMA, tema);
    } catch {
      // ignorar
    }
  }, [tema]);

  const alternarTema = useCallback(() => {
    setTema((prev) => ORDEN[(ORDEN.indexOf(prev) + 1) % ORDEN.length]);
  }, []);

  return { tema, alternarTema };
}

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import {
  CONFIG,
  calcular,
  calcularInverso,
  fmtNum,
  limpiar,
  parseDecimal,
  redondear,
  seleccionarJeringa
} from './engine/index';
import { SEED_CATALOG } from './data/seedCatalog';
import './index.css';

declare global {
  interface Window {
    CalcDosis?: Readonly<{
      calcular: typeof calcular;
      calcularInverso: typeof calcularInverso;
      parseDecimal: typeof parseDecimal;
      redondear: typeof redondear;
      limpiar: typeof limpiar;
      fmtNum: typeof fmtNum;
      seleccionarJeringa: typeof seleccionarJeringa;
      SEED_CATALOG: typeof SEED_CATALOG;
      CONFIG: typeof CONFIG;
    }>;
  }
}

/* Acceso de solo lectura para auditar el motor desde la consola del navegador */
window.CalcDosis = Object.freeze({
  calcular,
  calcularInverso,
  parseDecimal,
  redondear,
  limpiar,
  fmtNum,
  seleccionarJeringa,
  SEED_CATALOG,
  CONFIG
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

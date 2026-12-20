# Calculadora de dosis pediátricas (v2.0)

**App publicada (GitHub Pages):** [https://xino00.github.io/Calculadora-de-dosis/](https://xino00.github.io/Calculadora-de-dosis/)

Aplicación web progresiva (**PWA offline**) de cálculo y verificación de dosis pediátricas por peso para consulta y urgencias, construida con **Vite + React + TypeScript + Tailwind CSS v4**. Incluye un **vademécum modular** preparado para conectar tu propia base de datos (JSON, Supabase o API REST) sin tocar la interfaz ni el motor de cálculo.

> ### ⚠️ Aviso de uso clínico
> Es una **herramienta de apoyo aritmético y vademécum configurable**. **No sustituye el juicio clínico ni la ficha técnica vigente** ([CIMA-AEMPS](https://cima.aemps.es)).
> Antes de prescribir o administrar, verifique siempre el fármaco, la indicación, la presentación, la dosis, el intervalo y las dosis máximas.
> Todos los registros del catálogo inicial de demostración están marcados con `revisado: false`.

---

## Novedades y funciones principales

### 1. Dos modos de trabajo integrados
- **Calcular pauta (`peso + dosis/kg → cantidad`)**: cálculo en tiempo real para **líquidos/suspensiones (mL)**, **gotas orales (`gotas/mL`)**, **comprimidos** y **sobres** (fraccionables en enteros, ½ o ¼).
- **Comprobar pauta (`cantidad administrada → mg/kg`)**: verificador inverso para auditar una prescripción o lo administrado en domicilio en mL, gotas o comprimidos/sobres, mostrando los `mg/kg/toma`, `mg/kg/día`, evaluación frente al rango terapéutico y topes máximos.

### 2. Vademécum completo y base de datos desacoplada
- **Catálogo inicial modular de 109 fármacos pediátricos** (Atención Primaria + Urgencias/Planta hospitalaria, organizados en 10 módulos bajo `src/data/catalog/`, todos marcados con `revisado: false` hasta auditoría frente a Pediamécum / CIMA-AEMPS).
- **Buscador instantáneo** sin distinguir tildes por principio activo, **nombres comerciales españoles** (p. ej., *Dalsy*, *Apiretal*, *Estilsona*, *Augmentine*, *Stesolid*), categoría o indicación, con **filtros rápidos por vía** (`VO`, `IV / IM`, `Otras`), categoría y **favoritos fijables** (`calc-dosis-favoritos-v1`).
- Al elegir **fármaco → indicación → presentación**, rellena automáticamente la dosis habitual, la vía, el **rango terapéutico de referencia (mín–máx)** con botones rápidos y alerta inmediata si se sale del rango, la presentación (líquido, gotas o sólido), la frecuencia, la duración habitual y los **topes máximos editables** (que nunca sobrescriben el cálculo real).
- **Importación/exportación JSON y exportación CSV para auditoría** (botón *Catálogo / CSV*): permite validar y cargar un catálogo propio, descargar la plantilla JSON o exportar una tabla CSV (compatible con Excel/Sheets) para revisión clínica.
- **Capa `DrugRepository` desacoplada** ([src/types/drug.ts](src/types/drug.ts) y [src/data/remoteRepositoryTemplate.ts](src/data/remoteRepositoryTemplate.ts)) lista para enchufar **Supabase** o una **API REST** con caché offline automática.

### 3. Seguridad clínica y ergonomía en consulta/urgencias
- **Peso en `kg` o `g`** (con conversión en vivo para neonatos y alertas destacadas ante pesos > 150 kg o < 100 g para evitar confusiones de 1.000×).
- **Vías de administración explícitas** (`VO`, `IV`, `IM`, `SC`, `Rectal`, `IN`, `Neb`, `SL`), **insignia de fármaco de alto riesgo (ISMP)** con banner de doble verificación, notas de dilución/administración y alertas de **peso mínimo orientativo**.
- **Barrera obligatoria DÍA vs. TOMA**: selector muy visible azul (**por kg y DÍA**) frente a naranja (**por kg y TOMA**) sin valor por defecto en entrada manual, más recuadro eco que repite la interpretación.
- **Jeringa oral visual SVG**: ilustración graduada que selecciona automáticamente la jeringa adecuada (`1`, `2`, `5`, `10` o `20 mL`) y dibuja la marca exacta del volumen redondeado.
- **Redondeo práctico**: automático/manual para jeringa (`0,05 / 0,1 / 0,2 / 0,5 / 1,0 mL`), gotas enteras o fracciones de comprimidos/sobres (`1 / ½ / ¼`), mostrando siempre la **dosis real resultante** y la **desviación %**.
- **Topes máximos de seguridad (incluyendo tope diario dual)**: combina tope diario absoluto (`mg/día`) y por peso (`mg/kg/día`), aplicando siempre el más restrictivo. Muestra alerta roja con exceso absoluto y en %, referencia exacta al tope y volumen/cantidad **redondeada a la baja** con su dosis resultante.
- **Duración y envases**: cálculo de tomas totales, volumen/unidades totales y número de frascos o cajas necesarios, avisando si el margen sobrante es muy justo (< 1 toma).
- **Doble salida de copia + flujo multi-fármaco**:
  - **Copiar resumen clínico** siguiendo convenciones de prescripción segura **ISMP / Joint Commission** (sin ceros finales `3 mL`, cero inicial `0,5`, `mcg`, y `unidades internacionales` en lugar de `UI`, añadiendo `[vía IV]` etc. fuera de VO).
  - **Copiar pauta para familia** en lenguaje claro, con **bloqueo de seguridad automático** si la pauta supera un tope, redondea a 0 o usa **vía parenteral** (`IV`, `IM`, `SC`).
  - **Lista de esta consulta (solo en RAM)** + botón **Otro fármaco** (mantiene el peso del paciente) + **Hoja de impresión limpia** (`@media print`).
- **Desarrollo paso a paso** auditable con todas las fórmulas y números sustituidos.

---

## Privacidad y modo sin conexión (PWA)

- **Privacidad clínica estricta**: ningún dato de pacientes (peso, dosis, lista de consulta) se guarda en `localStorage`, `sessionStorage`, cookies ni en la URL. La lista de consulta vive únicamente en memoria RAM y se borra al recargar o pulsar *Limpiar todo*.
- En `localStorage` solo se almacenan la preferencia de tema (`calc-dosis-tema`), los IDs de fármacos favoritos (`calc-dosis-favoritos-v1`) y, si se importa un catálogo personalizado, la caché local del vademécum (`calc-dosis-catalogo-v1`). Nunca se guardan datos de pacientes.
- **PWA instalable offline**: el Service Worker generado por `vite-plugin-pwa` precachea toda la aplicación para trabajar sin conexión en urgencias o consulta.

---

## Desarrollo local y pruebas

Requisitos: Node.js ≥ 20.

```bash
npm install
npm run dev        # Servidor de desarrollo local
npm test           # Suite de tests unitarios (Vitest)
npm run typecheck  # Comprobación estricta de TypeScript
npm run build      # Compilación de producción + PWA en dist/
npm run preview    # Vista previa del build de producción
```

### Auditoría desde consola del navegador
El motor puro sigue expuesto de solo lectura en `window.CalcDosis` (`calcular`, `calcularInverso`, `parseDecimal`, `redondear`, `limpiar`, `fmtNum`, `seleccionarJeringa`, `SEED_CATALOG`, `CONFIG`).

---

## Conectar una base de datos externa (Supabase / REST / JSON)

La interfaz consume exclusivamente la interfaz `DrugRepository` ([src/types/drug.ts](src/types/drug.ts)):

1. **Sin tocar código**: abre **Catálogo JSON** en la app, descarga la plantilla con *Exportar plantilla JSON* e importa tu archivo `.json` validado.
2. **Con Supabase o API REST**: usa `createRemoteDrugRepository` en [src/data/remoteRepositoryTemplate.ts](src/data/remoteRepositoryTemplate.ts), que valida el esquema entrante y mantiene caché offline automática en `LocalDrugRepository`:

```ts
import { createRemoteDrugRepository } from './data/remoteRepositoryTemplate';

export const drugRepository = createRemoteDrugRepository({
  nombreOrigen: 'Vademécum Supabase',
  async fetchDrugs() {
    const { data, error } = await supabase
      .from('drugs')
      .select('*, indicaciones(*), presentaciones(*)');
    if (error) throw error;
    return data;
  }
});
```

---

## Despliegue en GitHub Pages

URL de la aplicación publicada: **[https://xino00.github.io/Calculadora-de-dosis/](https://xino00.github.io/Calculadora-de-dosis/)**

El repositorio incluye el flujo automático [.github/workflows/deploy.yml](.github/workflows/deploy.yml):

1. En GitHub, abre **Settings → Pages**.
2. En **Build and deployment → Source**, elige **GitHub Actions**.
3. Cada `push` a `main` ejecuta `typecheck`, `npm test`, construye la PWA con la ruta base del repositorio (`VITE_BASE_PATH`) y publica `dist/` automáticamente en `https://xino00.github.io/Calculadora-de-dosis/`.

---

## Batería de casos de prueba verificados (`npm test`)

La suite de Vitest (**32 tests**, en [src/engine/calculator.test.ts](src/engine/calculator.test.ts) y [src/data/repository.test.ts](src/data/repository.test.ts)) verifica de forma automática:

- **Todos los casos obligatorios originales** (Amoxicilina 18 kg c/8 h, 12 kg por toma, Dexametasona 8,5 kg dosis única con redondeo *half-up*, 35 kg con alerta de tope diario 1.500 mg/día y coincidencia literal del texto ISMP).
- **Validaciones de seguridad**: peso ≤ 0, avisos < 1 kg / > 50 kg / > 150 kg, peso en gramos (`g`), alerta de peso mínimo, incompatibilidad masa vs. `UI`, expansión de `UI` a `unidades internacionales` en todo el resumen, `% p/v`, conversión `mcg ↔ mg`, rechazo de separadores de miles ambiguos (`1.500`), protección frente a desbordamiento numérico, redondeo a 0 y tope superado por redondeo.
- **Nuevas capacidades y catálogo de 109 fármacos**: gotas enteras (`gotas/mL`), comprimidos y sobres fraccionables (`½`, `¼`), vías explícitas (supresión del aviso oral > 15 mL en IV, bloqueo parenteral para familia), tope diario dual (`maxDiaPorKg` + `maxDia`), evaluación del rango terapéutico, duración y frascos, jeringa visual (`1–20 mL`), verificador inverso (`mL` y `gotas` → `mg/kg`), búsqueda por alias comerciales españoles, exportación CSV para auditoría, fallback offline de `DrugRepository` y prueba de integridad sobre **todas las combinaciones fármaco × indicación × presentación** de los 109 fármacos.

## Licencia

[MIT](LICENSE).

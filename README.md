# Calculadora de dosis pediátricas

Calculadora web de dosis por peso para consulta y urgencias pediátricas. Es **un único archivo HTML** (HTML + CSS + JS), sin frameworks, sin paso de compilación y sin dependencias externas. Funciona igual publicada en **GitHub Pages** que abierta en local sin conexión.

> ### ⚠️ Aviso de uso clínico
> Es una **herramienta de apoyo aritmético**. **No sustituye el juicio clínico ni la ficha técnica vigente** ([CIMA-AEMPS](https://cima.aemps.es)).
> Antes de prescribir o administrar, verifique siempre el fármaco, la presentación, la dosis, el intervalo y las dosis máximas.
> Los presets son **ejemplos no revisados** (`revisado: false`). La calculadora **no trae topes máximos predefinidos**: los límites se introducen siempre a mano.

---

## Funciones

- **Cálculo en tiempo real**, sin botón de enviar.
- **Peso** con coma o punto decimal. Un peso ≤ 0 bloquea el cálculo; un peso < 1 kg o > 50 kg genera solo un aviso.
- **Dosis** en `mg`, `mcg` o `UI`, con un selector obligatorio y muy visible entre **por kg y DÍA** (azul) y **por kg y TOMA** (naranja). No hay opción marcada por defecto, así que siempre hay que elegir una. Debajo, un recuadro repite cómo se va a interpretar la dosis (p. ej., «80 mg/kg cada DÍA, repartidos en 3 tomas = 26,7 mg/kg por toma»). Sirve de barrera frente a la confusión entre día y toma.
- **Concentración** en `mg`, `mcg`, `g`, `UI` o `% p/v` por un volumen en mL. Con `% p/v` el volumen queda fijado en 1 mL y se muestra la equivalencia `1 % = 10 mg/mL`. La concentración por 1 mL se actualiza siempre en vivo.
- **Frecuencia** con selección de un toque: dosis única, c/24, c/12, c/8, c/6 o c/4 h, o personalizada (de 1 a 24 tomas al día).
- **Límites de seguridad manuales** opcionales, por toma o diarios. Si se superan, aparece una alerta roja con el exceso (absoluto y en %), el volumen correspondiente al tope y ese volumen **redondeado a la baja** para no superarlo. **El cálculo original no se cambia.**
- **Redondeo de jeringa** automático (0,1 mL si el volumen es < 5 mL; 0,5 mL si es ≥ 5 mL) o manual (0,05 / 0,1 / 0,2 / 0,5 / 1,0 mL). Muestra la **dosis real** resultante (por toma, por día y por kg) y la **desviación %** respecto al objetivo.
- **Avisos orientativos**: volumen por toma > 15 mL (si la vía es oral), volumen < 0,2 mL, desviación por redondeo > 5 % o > 10 %, redondeo que da 0 mL, tope por toma mayor que el diario y «por kg y DÍA» combinado con dosis única.
- **Desarrollo paso a paso** con las fórmulas y los números ya sustituidos, para poder auditar el cálculo.
- **Copiar resumen**: copia 2 líneas de texto plano listas para la historia clínica o la orden, con confirmación visual. Si se supera un tope, se añade una tercera línea «ATENCIÓN». El texto también se puede ver antes de copiarlo.
- **Tema** claro u oscuro: sigue `prefers-color-scheme` y además tiene un botón que alterna automático → claro → oscuro.

## Privacidad y seguridad

- **Cero peticiones de red y cero telemetría.** Una `Content-Security-Policy` (`default-src 'none'`) en el propio HTML impide cargar cualquier recurso externo o enviar datos. El favicon va incrustado como `data:`.
- **No se guarda ningún dato del paciente**: nada en `localStorage`, `sessionStorage`, cookies ni en la URL. Solo se guarda la preferencia de tema (clave `calc-dosis-tema`).
- Los campos llevan `autocomplete="off"` para que el navegador no guarde historial de valores.

## Accesibilidad

- Cada campo tiene su `<label>`. Los grupos de opciones usan `fieldset`/`legend`. Los mensajes de error se asocian con `aria-describedby`, y `aria-invalid` marca los campos erróneos.
- El panel de resultados tiene `aria-live="polite"`. Solo se reescriben los bloques que cambian, para no saturar el lector de pantalla.
- Se puede usar entero con teclado (Tab y flechas en los grupos de opciones), con foco visible y un enlace «Saltar al resultado».
- El contraste de texto es ≥ 6,4:1 en ambos temas (por encima de WCAG AA). El día y la toma se distinguen por color, texto y marca de selección, no solo por color. Los botones y opciones miden al menos 44 px de alto y los campos usan una fuente de 17 px (evita el zoom automático en iOS).
- Respeta `prefers-reduced-motion`.

## Uso rápido

1. *(Opcional)* Elija un preset o escriba el nombre del fármaco.
2. Introduzca el **peso** en kg.
3. Escriba la **dosis**, elija la unidad y marque **por kg y DÍA** o **por kg y TOMA**.
4. Introduzca la **concentración** (cantidad, unidad y volumen).
5. Elija la **frecuencia**.
6. *(Opcional)* Ajuste el paso de jeringa y los topes manuales.
7. Lea el resultado, revise el desarrollo paso a paso y pulse **Copiar resumen**.

> **Formato de números:** escriba sin separador de miles (`1500`) y use la coma o el punto como decimal (`1,5` o `1.5`). Un valor como `1.500` se **rechaza por ambiguo** (¿mil quinientos o uno coma cinco?) para evitar errores de 1.000 veces.

## Presets

Los presets están en el objeto `PRESETS`, al principio del `<script id="app">` de `index.html`. Al cargar uno se rellenan el fármaco, la dosis, la unidad, la pauta (día o toma), la concentración y la frecuencia. **Nunca se rellenan el peso ni los topes.** Si se edita a mano alguno de esos campos, el preset se desvincula.

Todos los presets incluidos están marcados con `revisado: false` y muestran el aviso «Ejemplo NO REVISADO». Son ejemplos para agilizar la entrada de datos, **no recomendaciones posológicas**.

### Añadir o revisar un preset

```js
{
  id: 'mi-farmaco-50',               // único, sin espacios
  nombre: 'Mi fármaco 50 mg/mL',     // texto del desplegable
  farmaco: 'Mi fármaco',             // se copia al campo «Nombre del fármaco»
  dosis: 10, unidadDosis: 'mg',      // 'mg' | 'mcg' | 'UI'
  base: 'toma',                      // 'dia' (por kg y DÍA) | 'toma' (por kg y TOMA)
  concCantidad: 50, concUnidad: 'mg', concVolumen: 1,   // concUnidad: 'mg'|'mcg'|'g'|'UI'|'%'
  frecuencia: 'c8',                  // 'unica'|'c24'|'c12'|'c8'|'c6'|'c4'|'personalizada'
  tomas: null,                       // solo con frecuencia 'personalizada'
  revisado: false,                   // poner true SOLO tras revisar frente a ficha técnica
  fuente: '', revisadoPor: '', fechaRevision: '',       // trazabilidad de la revisión
  nota: 'Texto breve que se muestra al cargar el preset.'
}
```

- Verifique cada preset frente a la **ficha técnica vigente (CIMA-AEMPS)** y su protocolo local. Después ponga `revisado: true` y rellene `fuente`, `revisadoPor` y `fechaRevision`: se mostrarán al cargarlo.
- **No añada topes máximos a los presets.** Los límites se introducen a mano en cada cálculo.
- Si un preset tiene datos incompletos o no válidos, se ignora y se avisa en la consola del navegador.

Los umbrales de los **avisos** (peso, volumen, desviación por redondeo, paso automático) están en el objeto `CONFIG`. Son orientativos de interfaz, no límites clínicos, y el servicio que adopte la herramienta puede ajustarlos.

## Despliegue en GitHub Pages

1. Suba `index.html`, `README.md` y `LICENSE` a la **raíz** de la rama `main` del repositorio.
2. En GitHub, abra el repositorio → **Settings** → **Pages**.
3. En **Build and deployment** → **Source**, elija **Deploy from a branch**.
4. En **Branch**, seleccione **`main`** y la carpeta **`/ (root)`**, y pulse **Save**.
5. Espere uno o dos minutos. La URL aparecerá en esa misma página: `https://<usuario>.github.io/<repositorio>/`.

Notas:
- GitHub Pages es gratuito en repositorios **públicos**. En repositorios privados necesita un plan de pago (Pro, Team o Enterprise).
- No hace falta `.nojekyll` ni ninguna configuración: es un único HTML estático.

### Uso local y sin conexión

Descargue `index.html` y ábralo con doble clic (`file://`). Funciona sin conexión. También puede guardar la página publicada desde el navegador.
Si el navegador no permite el portapapeles en `file://`, la app usa un método alternativo. Si también falla, abre automáticamente «Ver texto que se copiará» para copiarlo a mano.

## Notas técnicas

- **Motor puro, separado del DOM.** `calcular(entrada)` recibe las cadenas tal y como se escriben y devuelve el estado, los errores, los avisos, los resultados numéricos, los pasos y el resumen. Se puede auditar desde la consola del navegador con `CalcDosis.calcular({...})`.
- **Unidades:** las masas se convierten a mcg con factores enteros exactos (g = 10⁶, mg = 10³, 1 % p/v = 10⁴ mcg/mL) antes de operar. Masa frente a `UI` da **error explícito**, porque no se puede convertir sin un factor propio del fármaco.
- **Coma flotante:** los resultados intermedios se limpian a 12 cifras significativas (`0,3 ÷ 0,1 = 3` y no `2,9999…`). El redondeo decimal es «half-up» y se hace desplazando la coma en notación exponencial, no multiplicando (`1,275 → 1,28`; `Math.round(1.275*100)/100` daría `1,27`). El redondeo de jeringa parte del volumen exacto, sin redondear antes.
- **Formato en pantalla:** coma decimal y punto de miles (`1.440 mg`). Los volúmenes exactos llevan 2 decimales como máximo (`9,6`; `1,28`; `3,0`). Las dosis absolutas llevan decimales según su magnitud. Las dosis por kg reales se muestran con 3 cifras significativas (`79,2`; `0,153`).
- **Formato del texto copiado:** sigue las recomendaciones de prescripción segura de ISMP y de la lista «Do Not Use» de The Joint Commission:
  - sin ceros finales: `3 mL`, no `3,0 mL` (el `3,0` puede leerse como `30`);
  - con cero inicial: `0,5 mL`;
  - `mcg` en lugar de `µg`;
  - **«unidades internacionales» en lugar de «UI»** (la abreviatura IU/UI se confunde con «IV» o con «10»).

  Por eso en pantalla aparece `3,0 mL` y en el texto copiado `3 mL`. Es intencionado.

## Batería de casos de prueba

Todos se han comprobado con pruebas automáticas, tanto sobre el motor puro como en un navegador real con la interfaz. Para repetirlos a mano: pulse **Limpiar**, introduzca los datos y compare con los valores esperados. El paso de jeringa es **Automático** salvo que se indique otro.

### Casos obligatorios

| # | Entrada | Resultado esperado |
|---|---|---|
| 1 | **Amoxicilina**, 18 kg · 80 mg/kg/**DÍA** · 250 mg / 5 mL · c/8 h | 50 mg/mL · **1.440 mg/día** · **480 mg/toma** · **28,8 mL/día** · **9,6 mL/toma**. Redondeo a 0,5 mL (automático, porque es ≥ 5 mL) → **9,5 mL/toma** = **475 mg/toma** · **79,2 mg/kg/día** · 26,4 mg/kg/toma · desviación **-1,0 %** |
| 2 | 12 kg · 10 mg/kg/**TOMA** · 200 mg / 5 mL · c/8 h | 40 mg/mL · **120 mg/toma** · **3,0 mL/toma** · **360 mg/día** · **9,0 mL/día**. Redondeo 0,1 mL → 3,0 mL (desviación 0,0 %). Equivale a 30 mg/kg/día |
| 3 | `8,5` kg · `0,15` mg/kg/**TOMA** · 1 mg / 1 mL · **Dosis única** | **1,275 mg** · **1,28 mL** exacto (sin redondear: 1,275 mL). Redondeo 0,1 mL → **1,3 mL** = 1,3 mg · **0,153 mg/kg** · desviación +2,0 % |
| 4 | 35 kg · 80 mg/kg/**DÍA** · 250 mg / 5 mL · c/8 h · **tope diario 1500 mg/día** | **Alerta roja**: **2.800 mg/día supera 1.500 mg/día** (exceso 1.300 mg/día; +86,7 %). Referencia al tope: **30,0 mL/día** → 10,0 mL/toma c/8 h (500 mg/toma; 42,9 mg/kg/día). El cálculo original se mantiene (18,67 mL/toma). Aparece además el aviso de volumen > 15 mL |

> En el caso 4 no se indicaba la frecuencia y se ha usado c/8 h. Las cifras diarias (2.800 mg/día y 30,0 mL/día) no dependen de la frecuencia.

Texto copiado en el caso 1:

```
Amoxicilina: 80 mg/kg/día × 18 kg = 1.440 mg/día → 480 mg c/8 h. Presentación 250 mg/5 mL (50 mg/mL).
Volumen: 9,6 mL c/8 h (28,8 mL/día). Redondeado (jeringa 0,5 mL): 9,5 mL c/8 h = 475 mg/toma (79,2 mg/kg/día; desviación -1 %).
```

Texto copiado en el caso 4 (incluye la línea de alerta):

```
Dosis: 80 mg/kg/día × 35 kg = 2.800 mg/día → 933,3 mg c/8 h. Presentación 250 mg/5 mL (50 mg/mL).
Volumen: 18,67 mL c/8 h (56 mL/día). Redondeado (jeringa 0,5 mL): 18,5 mL c/8 h = 925 mg/toma (79,3 mg/kg/día; desviación -0,9 %).
ATENCIÓN: la dosis diaria (2.800 mg/día) supera el tope diario introducido (1.500 mg/día); volumen al tope: 30 mL/día (10 mL c/8 h).
```

### Casos adicionales (validación y seguridad)

| Entrada | Comportamiento esperado |
|---|---|
| Peso `0` o `-3` | Error bloqueante: «El peso debe ser mayor que 0 kg» |
| Peso `0,7` o `60` | Calcula, con un aviso no bloqueante bajo el campo |
| Dosis en `UI` y concentración en `mg` | Error: unidades incompatibles, sin cálculo |
| Concentración `1` `% p/v` · 10 kg · 15 mg/kg/toma | Volumen fijado en 1 mL, 10 mg/mL → 15,0 mL/toma |
| 3 kg · 10 **mcg**/kg/toma · 0,05 **mg**/1 mL | Conversión a 50 mcg/mL → 0,6 mL/toma |
| 2 kg · 1 mg/kg/toma · 1 **g**/10 mL · c/24 h | 100 mg/mL → 0,02 mL; el redondeo a 0,1 mL daría 0 mL → aviso destacado |
| Tope diario escrito como `1.500` | Error de formato ambiguo (no se interpreta como 1,5) |
| Caso 1 con tope por toma `470` | Alerta: 480 > 470 mg/toma; al tope 9,4 mL; a la baja (0,5 mL) 9,0 mL |
| Caso 1 con tope por toma `481` y paso 1,0 mL | Sin alerta por la dosis objetivo, pero el redondeo a 10,0 mL (500 mg) supera el tope → aviso de redondeo y volumen a la baja |
| Frecuencia personalizada `5` · 10 kg · 30 mg/kg/día · 40 mg/mL | «5 tomas/día» → 60 mg/toma |
| Frecuencia personalizada `2,5` | Error: debe ser un entero entre 1 y 24 |
| Dosis rellena y sin elegir DÍA/TOMA | No calcula; el selector se resalta y pide elegir |

## Limitaciones conocidas

- No conoce fármacos, indicaciones ni dosis máximas: solo hace aritmética sobre los datos que se introducen.
- No calcula perfusiones continuas (mcg/kg/min), ni dosis por superficie corporal, ni ajustes por función renal o hepática.
- La vía de administración no se pide. El aviso de volumen > 15 mL se formula como «si la vía es oral».

## Licencia

[MIT](LICENSE).

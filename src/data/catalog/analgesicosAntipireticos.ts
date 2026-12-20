import type { Drug } from '../../types/drug';

/**
 * Analgésicos, antipiréticos y opioides pediátricos habituales (España).
 * TODOS marcados revisado: false hasta auditoría frente a Pediamécum / CIMA-AEMPS.
 */
export const ANALGESICOS_ANTIPIRETICOS: Drug[] = [
  {
    id: 'paracetamol',
    nombre: 'Paracetamol',
    principioActivo: 'Paracetamol',
    categoria: 'Analgésicos y antipiréticos',
    aliasComerciales: ['Apiretal', 'Gelocatil', 'Efferalgan', 'Termalgin', 'Perfalgan'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Presentación oral concentrada (100 mg/mL): extreme la verificación del volumen y del tope diario (60 mg/kg/día habitual).',
    indicaciones: [
      {
        id: 'para-fiebre-dolor',
        nombre: 'Fiebre / dolor leve-moderado (VO)',
        via: 'VO',
        dosisMin: 10,
        dosisMax: 15,
        dosisTipica: 15,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c6',
        frecuenciasPermitidas: ['c6', 'c4', 'c8'],
        maxToma: 1000,
        maxDia: 4000,
        maxDiaPorKg: 60,
        nota: 'Tope dual: 60 mg/kg/día o máximo 4.000 mg/día (se aplica el menor).'
      },
      {
        id: 'para-iv',
        nombre: 'Dolor / fiebre hospitalaria (IV)',
        via: 'IV',
        dosisMin: 10,
        dosisMax: 15,
        dosisTipica: 15,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c6',
        maxToma: 1000,
        maxDia: 4000,
        maxDiaPorKg: 60,
        dilucionNota: 'Infundir IV en 15 min. En < 10 kg usar 7,5 mg/kg/toma (máx. 30 mg/kg/día) según ficha técnica.'
      }
    ],
    presentaciones: [
      { id: 'para-100-ml', nombre: 'Solución oral 100 mg/mL (jeringa)', forma: 'liquido', via: 'VO', concCantidad: 100, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 60 },
      { id: 'para-100-gotas', nombre: 'Gotas orales 100 mg/mL (25 gotas/mL)', forma: 'gotas', via: 'VO', concCantidad: 100, concUnidad: 'mg', concVolumen: 1, gotasPorMl: 25, tamanoEnvase: 30, nota: 'Confirmar equivalencia de gotas/mL del envase (suele ser 25–30 g/mL).' },
      { id: 'para-iv-10', nombre: 'Vial IV 10 mg/mL (500 mg/50 mL o 1 g/100 mL)', forma: 'liquido', via: 'IV', concCantidad: 10, concUnidad: 'mg', concVolumen: 1 },
      { id: 'para-comp-500', nombre: 'Comprimidos 500 mg', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'ibuprofeno',
    nombre: 'Ibuprofeno',
    principioActivo: 'Ibuprofeno',
    categoria: 'Analgésicos y antipiréticos',
    aliasComerciales: ['Dalsy', 'Junifen', 'Pirexin', 'Espidifen'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Evitar en menores de 3 meses (o < 5 kg), deshidratación o sospecha de varicela.',
    indicaciones: [
      {
        id: 'ibu-fiebre-dolor',
        nombre: 'Fiebre / dolor leve-moderado',
        via: 'VO',
        dosisMin: 5,
        dosisMax: 10,
        dosisTipica: 10,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c8',
        frecuenciasPermitidas: ['c8', 'c6'],
        maxToma: 400,
        maxDia: 1200,
        maxDiaPorKg: 40,
        edadMinima: '3 meses',
        pesoMinimoKg: 5,
        nota: 'Tope antipirético habitual: 40 mg/kg/día (máx. 1.200 mg/día).'
      }
    ],
    presentaciones: [
      { id: 'ibu-20', nombre: 'Suspensión oral 20 mg/mL (100 mg/5 mL)', forma: 'liquido', via: 'VO', concCantidad: 100, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 200 },
      { id: 'ibu-40', nombre: 'Suspensión oral 40 mg/mL (200 mg/5 mL)', forma: 'liquido', via: 'VO', concCantidad: 200, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 150, nota: 'Doble concentración que la de 20 mg/mL.' },
      { id: 'ibu-sobres-200', nombre: 'Sobres 200 mg', forma: 'sobre', via: 'VO', concCantidad: 200, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 20 },
      { id: 'ibu-comp-400', nombre: 'Comprimidos 400 mg', forma: 'comprimido', via: 'VO', concCantidad: 400, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'metamizol',
    nombre: 'Metamizol (Dipirona)',
    principioActivo: 'Metamizol magnésico',
    categoria: 'Analgésicos y antipiréticos',
    aliasComerciales: ['Nolotil', 'Metalgin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Vigilar riesgo de hipotensión con bolo IV rápido y agranulocitosis (uso restringido/corto).',
    indicaciones: [
      {
        id: 'meta-dolor',
        nombre: 'Dolor agudo moderado-intenso / fiebre refractaria',
        via: 'IV',
        dosisMin: 10,
        dosisMax: 20,
        dosisTipica: 15,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c6',
        frecuenciasPermitidas: ['c6', 'c8'],
        maxToma: 1000,
        maxDia: 4000,
        maxDiaPorKg: 60,
        edadMinima: '3 meses',
        pesoMinimoKg: 5,
        dilucionNota: 'Infundir IV diluido muy lento (15–20 min).'
      }
    ],
    presentaciones: [
      { id: 'meta-amp-400', nombre: 'Ampolla 2 g/5 mL (400 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 2000, concUnidad: 'mg', concVolumen: 5 },
      { id: 'meta-gotas-500', nombre: 'Gotas orales 500 mg/mL (20 gotas/mL)', forma: 'gotas', via: 'VO', concCantidad: 500, concUnidad: 'mg', concVolumen: 1, gotasPorMl: 20, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'ketorolaco-iv',
    nombre: 'Ketorolaco (IV)',
    principioActivo: 'Ketorolaco trometamol',
    categoria: 'Analgésicos y antipiréticos',
    aliasComerciales: ['Toradol', 'Droal'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'keto-iv-dolor',
        nombre: 'Dolor agudo moderado-grave (corto plazo)',
        via: 'IV',
        dosisMin: 0.5,
        dosisMax: 0.5,
        dosisTipica: 0.5,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c6',
        frecuenciasPermitidas: ['c6', 'c8'],
        maxToma: 30,
        maxDia: 90,
        edadMinima: '6 meses',
        dilucionNota: 'Bolo IV lento (1–2 min) o diluido en SF 0,9 %.'
      }
    ],
    presentaciones: [
      { id: 'keto-amp-30', nombre: 'Ampolla 30 mg/mL', forma: 'liquido', via: 'IV', concCantidad: 30, concUnidad: 'mg', concVolumen: 1 }
    ]
  },
  {
    id: 'dexketoprofeno',
    nombre: 'Dexketoprofeno',
    principioActivo: 'Dexketoprofeno',
    categoria: 'Analgésicos y antipiréticos',
    aliasComerciales: ['Enantyum'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'dexke-std',
        nombre: 'Dolor agudo moderado (uso off-label en pediatría)',
        via: 'IV',
        dosisMin: 0.5,
        dosisMax: 1,
        dosisTipica: 0.5,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c8',
        maxToma: 50,
        maxDia: 150,
        dilucionNota: 'Diluir y pasar IV en 10–30 min.'
      }
    ],
    presentaciones: [
      { id: 'dexke-amp-25', nombre: 'Ampolla 50 mg/2 mL (25 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 50, concUnidad: 'mg', concVolumen: 2 },
      { id: 'dexke-sobre-25', nombre: 'Sobres solución oral 25 mg', forma: 'sobre', via: 'VO', concCantidad: 25, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'naproxeno',
    nombre: 'Naproxeno',
    principioActivo: 'Naproxeno',
    categoria: 'Analgésicos y antipiréticos',
    aliasComerciales: ['Antalgin', 'Momen'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'napro-std',
        nombre: 'Dolor inflamatorio / AIJ / migraña',
        via: 'VO',
        dosisMin: 10,
        dosisMax: 20,
        dosisTipica: 10,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        maxToma: 500,
        maxDia: 1000,
        edadMinima: '2 años'
      }
    ],
    presentaciones: [
      { id: 'napro-comp-250', nombre: 'Comprimidos 250 mg', forma: 'comprimido', via: 'VO', concCantidad: 250, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 30 },
      { id: 'napro-comp-500', nombre: 'Comprimidos 500 mg', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 40 }
    ]
  },
  {
    id: 'acido-acetilsalicilico-kawasaki',
    nombre: 'Ácido acetilsalicílico (Kawasaki)',
    principioActivo: 'Ácido acetilsalicílico',
    categoria: 'Analgésicos y antipiréticos',
    aliasComerciales: ['Adiro', 'Aspirina'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Uso exclusivo en indicaciones específicas (p. ej. Kawasaki / antiagregación) por riesgo de síndrome de Reye en infecciones víricas.',
    indicaciones: [
      {
        id: 'aas-antiagreg',
        nombre: 'Fase subaguda Kawasaki / antiagregación',
        via: 'VO',
        dosisMin: 3,
        dosisMax: 5,
        dosisTipica: 5,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 100
      },
      {
        id: 'aas-kawasaki-aguda',
        nombre: 'Fase aguda enfermedad de Kawasaki (según protocolo)',
        via: 'VO',
        dosisMin: 30,
        dosisMax: 50,
        dosisTipica: 30,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c6',
        maxDia: 4000
      }
    ],
    presentaciones: [
      { id: 'aas-comp-100', nombre: 'Comprimidos 100 mg', forma: 'comprimido', via: 'VO', concCantidad: 100, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 30 },
      { id: 'aas-comp-500', nombre: 'Comprimidos 500 mg', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'morfina',
    nombre: 'Morfina (clorhidrato)',
    principioActivo: 'Morfina',
    categoria: 'Analgésicos y antipiréticos',
    altoRiesgo: true,
    aliasComerciales: ['Oramorph', 'Cloruro mórfico'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'OPIOIDE DE ALTO RIESGO (ISMP). Monitorizar saturación, FR y nivel de sedación; tener naloxona disponible.',
    indicaciones: [
      {
        id: 'morfina-iv',
        nombre: 'Dolor agudo grave (IV)',
        via: 'IV',
        dosisMin: 0.05,
        dosisMax: 0.1,
        dosisTipica: 0.1,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c4',
        maxToma: 10,
        dilucionNota: 'Diluir a 1 mg/mL (o 0,1 mg/mL en lactantes pequeños) y pasar IV lento en 3–5 min.'
      },
      {
        id: 'morfina-vo',
        nombre: 'Dolor moderado-grave (VO liberación rápida)',
        via: 'VO',
        dosisMin: 0.2,
        dosisMax: 0.5,
        dosisTipica: 0.2,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c4',
        maxToma: 20
      }
    ],
    presentaciones: [
      { id: 'morf-amp-10', nombre: 'Ampolla 10 mg/mL (1 %)', forma: 'liquido', via: 'IV', concCantidad: 10, concUnidad: 'mg', concVolumen: 1 },
      { id: 'morf-dil-1', nombre: 'Dilución estándar 1 mg/mL', forma: 'liquido', via: 'IV', concCantidad: 1, concUnidad: 'mg', concVolumen: 1 },
      { id: 'morf-vo-2', nombre: 'Solución oral 2 mg/mL (Oramorph)', forma: 'liquido', via: 'VO', concCantidad: 2, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 100 }
    ]
  },
  {
    id: 'fentanilo',
    nombre: 'Fentanilo',
    principioActivo: 'Fentanilo',
    categoria: 'Analgésicos y antipiréticos',
    altoRiesgo: true,
    aliasComerciales: ['Fentanest'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'OPIOIDE DE ALTO RIESGO (ISMP). En mcg. Pasar IV lento para evitar rigidez torácica; monitorización continua.',
    indicaciones: [
      {
        id: 'fenta-iv',
        nombre: 'Analgesia / sedoanalgesia (IV)',
        via: 'IV',
        dosisMin: 1,
        dosisMax: 2,
        dosisTipica: 1,
        unidadDosis: 'mcg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 100,
        dilucionNota: 'Inyectar IV lento en 2–3 min.'
      },
      {
        id: 'fenta-in',
        nombre: 'Analgesia rápida intranasal (IN)',
        via: 'IN',
        dosisMin: 1.5,
        dosisMax: 2,
        dosisTipica: 1.5,
        unidadDosis: 'mcg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 100,
        nota: 'Usar atomizador nasal repartiendo entre ambas fosas (máx. 0,5–1 mL por fosa).'
      }
    ],
    presentaciones: [
      { id: 'fenta-amp-50', nombre: 'Ampolla 50 mcg/mL (150 mcg/3 mL)', forma: 'liquido', via: 'IV', concCantidad: 50, concUnidad: 'mcg', concVolumen: 1 },
      { id: 'fenta-in-50', nombre: 'Ampolla 50 mcg/mL (intranasal)', forma: 'liquido', via: 'IN', concCantidad: 50, concUnidad: 'mcg', concVolumen: 1 }
    ]
  },
  {
    id: 'tramadol',
    nombre: 'Tramadol',
    principioActivo: 'Tramadol',
    categoria: 'Analgésicos y antipiréticos',
    altoRiesgo: true,
    aliasComerciales: ['Adolonta', 'Tioner'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Evitar en < 12 años posamigdalectomía/adenoidectomía (riesgo depresión respiratoria en metabolizadores ultrarrápidos).',
    indicaciones: [
      {
        id: 'trama-dolor',
        nombre: 'Dolor moderado-grave',
        via: 'IV',
        dosisMin: 1,
        dosisMax: 2,
        dosisTipica: 1,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c6',
        frecuenciasPermitidas: ['c6', 'c8'],
        maxToma: 100,
        maxDia: 400,
        edadMinima: '1 año (ver restricciones AEMPS)',
        dilucionNota: 'Infundir IV lento diluido en 15–30 min.'
      }
    ],
    presentaciones: [
      { id: 'trama-amp-50', nombre: 'Ampolla 100 mg/2 mL (50 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 100, concUnidad: 'mg', concVolumen: 2 },
      { id: 'trama-gotas-100', nombre: 'Gotas orales 100 mg/mL (40 gotas/mL)', forma: 'gotas', via: 'VO', concCantidad: 100, concUnidad: 'mg', concVolumen: 1, gotasPorMl: 40, tamanoEnvase: 10 }
    ]
  }
];

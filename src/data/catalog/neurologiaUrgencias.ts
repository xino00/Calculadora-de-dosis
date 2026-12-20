import type { Drug } from '../../types/drug';

/**
 * Fármacos de Neurología, Sedoanalgesia y Urgencias Pediátricas (España).
 * TODOS marcados revisado: false hasta auditoría frente a Pediamécum / CIMA-AEMPS.
 */
export const NEUROLOGIA_URGENCIAS: Drug[] = [
  {
    id: 'midazolam',
    nombre: 'Midazolam',
    principioActivo: 'Midazolam',
    categoria: 'Neurología y urgencias',
    altoRiesgo: true,
    aliasComerciales: ['Buccolam', 'Dormicum'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'BENZODIAZEPINA DE ALTO RIESGO (ISMP). Monitorizar saturación, FR y vía aérea; disponer de flumazenilo.',
    indicaciones: [
      {
        id: 'mida-conv-iv',
        nombre: 'Crisis convulsiva (IV/IO)',
        via: 'IV',
        dosisMin: 0.1,
        dosisMax: 0.2,
        dosisTipica: 0.1,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 10,
        dilucionNota: 'Administrar IV lento en 2–3 min.'
      },
      {
        id: 'mida-conv-in',
        nombre: 'Crisis convulsiva / sedación leve (IN / bucal)',
        via: 'IN',
        dosisMin: 0.2,
        dosisMax: 0.3,
        dosisTipica: 0.2,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 10,
        nota: 'Usar presentación de 5 mg/mL para minimizar el volumen intranasal.'
      }
    ],
    presentaciones: [
      { id: 'mida-amp-5-1', nombre: 'Ampolla 5 mg/mL (15 mg/3 mL)', forma: 'liquido', via: 'IN', concCantidad: 15, concUnidad: 'mg', concVolumen: 3 },
      { id: 'mida-amp-1-1', nombre: 'Ampolla 1 mg/mL (5 mg/5 mL)', forma: 'liquido', via: 'IV', concCantidad: 5, concUnidad: 'mg', concVolumen: 5 }
    ]
  },
  {
    id: 'diazepam',
    nombre: 'Diazepam',
    principioActivo: 'Diazepam',
    categoria: 'Neurología y urgencias',
    altoRiesgo: true,
    aliasComerciales: ['Stesolid', 'Valium'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'BENZODIAZEPINA DE ALTO RIESGO (ISMP). Riesgo de depresión respiratoria.',
    indicaciones: [
      {
        id: 'diaz-rectal',
        nombre: 'Crisis convulsiva (vía rectal)',
        via: 'Rectal',
        dosisMin: 0.5,
        dosisMax: 0.5,
        dosisTipica: 0.5,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 10,
        nota: 'Microenemas comerciales habituales: 5 mg (< 15 kg) o 10 mg (≥ 15 kg).'
      },
      {
        id: 'diaz-iv',
        nombre: 'Crisis convulsiva / estatus (IV)',
        via: 'IV',
        dosisMin: 0.2,
        dosisMax: 0.3,
        dosisTipica: 0.2,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 10,
        dilucionNota: 'Bolo IV lento (máx. 1–2 mg/min).'
      }
    ],
    presentaciones: [
      { id: 'diaz-amp-5-1', nombre: 'Ampolla IV 10 mg/2 mL (5 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 10, concUnidad: 'mg', concVolumen: 2 },
      { id: 'diaz-rectal-5', nombre: 'Microenema rectal 5 mg/2,5 mL (2 mg/mL)', forma: 'liquido', via: 'Rectal', concCantidad: 5, concUnidad: 'mg', concVolumen: 2.5 },
      { id: 'diaz-rectal-10', nombre: 'Microenema rectal 10 mg/2,5 mL (4 mg/mL)', forma: 'liquido', via: 'Rectal', concCantidad: 10, concUnidad: 'mg', concVolumen: 2.5 }
    ]
  },
  {
    id: 'lorazepam',
    nombre: 'Lorazepam',
    principioActivo: 'Lorazepam',
    categoria: 'Neurología y urgencias',
    altoRiesgo: true,
    aliasComerciales: ['Orfidal', 'Idalprem'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'BENZODIAZEPINA DE ALTO RIESGO (ISMP).',
    indicaciones: [
      {
        id: 'lora-estatus',
        nombre: 'Estatus epiléptico (IV)',
        via: 'IV',
        dosisMin: 0.1,
        dosisMax: 0.1,
        dosisTipica: 0.1,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 4,
        dilucionNota: 'Diluir 1:1 en SF 0,9 % y pasar IV lento en 2–5 min.'
      }
    ],
    presentaciones: [
      { id: 'lora-amp-4', nombre: 'Ampolla 4 mg/mL', forma: 'liquido', via: 'IV', concCantidad: 4, concUnidad: 'mg', concVolumen: 1 },
      { id: 'lora-amp-2', nombre: 'Dilución 1:1 (2 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 2, concUnidad: 'mg', concVolumen: 1 }
    ]
  },
  {
    id: 'levetiracetam',
    nombre: 'Levetiracetam',
    principioActivo: 'Levetiracetam',
    categoria: 'Neurología y urgencias',
    aliasComerciales: ['Keppra'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'leve-estatus',
        nombre: 'Dosis de carga en estatus epiléptico (IV)',
        via: 'IV',
        dosisMin: 40,
        dosisMax: 60,
        dosisTipica: 40,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 3000,
        dilucionNota: 'Diluir en 100 mL SF 0,9 % y perfundir IV en 10–15 min.'
      },
      {
        id: 'leve-mant',
        nombre: 'Mantenimiento epilepsia (VO/IV)',
        via: 'VO',
        dosisMin: 20,
        dosisMax: 60,
        dosisTipica: 30,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        maxDia: 3000
      }
    ],
    presentaciones: [
      { id: 'leve-vial-100', nombre: 'Vial IV 500 mg/5 mL (100 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 500, concUnidad: 'mg', concVolumen: 5 },
      { id: 'leve-sol-100', nombre: 'Solución oral 100 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 100, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 300 },
      { id: 'leve-comp-500', nombre: 'Comprimidos 500 mg', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 60 }
    ]
  },
  {
    id: 'acido-valproico',
    nombre: 'Ácido valproico (valproato)',
    principioActivo: 'Valproato sódico',
    categoria: 'Neurología y urgencias',
    altoRiesgo: true,
    aliasComerciales: ['Depakine'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Evitar en sospecha de metabolopatía / hepatopatía o < 2 años sin valoración especialista.',
    indicaciones: [
      {
        id: 'valpro-carga',
        nombre: 'Dosis de carga en estatus epiléptico (IV)',
        via: 'IV',
        dosisMin: 20,
        dosisMax: 40,
        dosisTipica: 30,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 3000,
        dilucionNota: 'Diluir en SF 0,9 % o SG 5 % y perfundir IV en 10–15 min.'
      }
    ],
    presentaciones: [
      { id: 'valpro-vial-100', nombre: 'Vial IV 400 mg/4 mL (100 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 400, concUnidad: 'mg', concVolumen: 4 },
      { id: 'valpro-sol-200', nombre: 'Solución oral 200 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 200, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 60 }
    ]
  },
  {
    id: 'fenitoina',
    nombre: 'Fenitoína sódica (IV)',
    principioActivo: 'Fenitoína',
    categoria: 'Neurología y urgencias',
    altoRiesgo: true,
    aliasComerciales: ['Epanutin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE ALTO RIESGO (ISMP). Monitorización ECG y TA continua; SOLO diluir en SF 0,9 % (precipita en glucosa).',
    indicaciones: [
      {
        id: 'feni-carga',
        nombre: 'Dosis de carga en estatus epiléptico (IV)',
        via: 'IV',
        dosisMin: 15,
        dosisMax: 20,
        dosisTipica: 20,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 1500,
        dilucionNota: 'Infundir IV lento (máx. 1 mg/kg/min y máx. 50 mg/min) en 20–30 min.'
      }
    ],
    presentaciones: [
      { id: 'feni-amp-50', nombre: 'Ampolla 250 mg/5 mL (50 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 250, concUnidad: 'mg', concVolumen: 5 }
    ]
  },
  {
    id: 'fenobarbital',
    nombre: 'Fenobarbital',
    principioActivo: 'Fenobarbital',
    categoria: 'Neurología y urgencias',
    altoRiesgo: true,
    aliasComerciales: ['Luminal', 'Luminaletas'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE ALTO RIESGO (ISMP). Vigilar depresión respiratoria e hipotensión.',
    indicaciones: [
      {
        id: 'fenob-carga',
        nombre: 'Dosis de carga convulsión neonatal / estatus (IV)',
        via: 'IV',
        dosisMin: 15,
        dosisMax: 20,
        dosisTipica: 20,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 1000,
        dilucionNota: 'Infundir IV lento en 15–20 min (máx. 1 mg/kg/min).'
      }
    ],
    presentaciones: [
      { id: 'fenob-amp-200', nombre: 'Ampolla 200 mg/mL (diluir antes de IV)', forma: 'liquido', via: 'IV', concCantidad: 200, concUnidad: 'mg', concVolumen: 1 },
      { id: 'fenob-dil-20', nombre: 'Dilución estándar 20 mg/mL', forma: 'liquido', via: 'IV', concCantidad: 20, concUnidad: 'mg', concVolumen: 1 }
    ]
  },
  {
    id: 'ketamina',
    nombre: 'Ketamina',
    principioActivo: 'Ketamina',
    categoria: 'Neurología y urgencias',
    altoRiesgo: true,
    aliasComerciales: ['Ketolar'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE ALTO RIESGO (ISMP). Uso exclusivo en entorno monitorizado con material de vía aérea.',
    indicaciones: [
      {
        id: 'keta-sedo',
        nombre: 'Sedoanalgesia para procedimientos (IV)',
        via: 'IV',
        dosisMin: 1,
        dosisMax: 2,
        dosisTipica: 1,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 100,
        dilucionNota: 'Inyectar IV lento en 1–2 min.'
      },
      {
        id: 'keta-im',
        nombre: 'Sedoanalgesia (IM)',
        via: 'IM',
        dosisMin: 3,
        dosisMax: 5,
        dosisTipica: 4,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 250
      }
    ],
    presentaciones: [
      { id: 'keta-vial-50', nombre: 'Vial 50 mg/mL (500 mg/10 mL)', forma: 'liquido', via: 'IV', concCantidad: 50, concUnidad: 'mg', concVolumen: 1 },
      { id: 'keta-dil-10', nombre: 'Dilución estándar 10 mg/mL', forma: 'liquido', via: 'IV', concCantidad: 10, concUnidad: 'mg', concVolumen: 1 }
    ]
  },
  {
    id: 'naloxona',
    nombre: 'Naloxona',
    principioActivo: 'Naloxona',
    categoria: 'Neurología y urgencias',
    altoRiesgo: true,
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'ANTÍDOTO OPIOIDES (ALTO RIESGO). Semivida más corta que la mayoría de opioides: vigilar recurrencia de depresión respiratoria.',
    indicaciones: [
      {
        id: 'nalox-rev',
        nombre: 'Reversión depresión respiratoria por opioides',
        via: 'IV',
        dosisMin: 0.01,
        dosisMax: 0.1,
        dosisTipica: 0.01,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 2,
        nota: '0,01 mg/kg inicial; hasta 0,1 mg/kg si no hay respuesta (en intoxicación grave).'
      }
    ],
    presentaciones: [
      { id: 'nalox-amp-04', nombre: 'Ampolla 0,4 mg/mL', forma: 'liquido', via: 'IV', concCantidad: 0.4, concUnidad: 'mg', concVolumen: 1 }
    ]
  },
  {
    id: 'flumazenilo',
    nombre: 'Flumazenilo',
    principioActivo: 'Flumazenilo',
    categoria: 'Neurología y urgencias',
    altoRiesgo: true,
    aliasComerciales: ['Anexate'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'ANTÍDOTO BENZODIAZEPINAS (ALTO RIESGO). Contraindicado en coingesta de tricíclicos o epilepsia en tratamiento.',
    indicaciones: [
      {
        id: 'fluma-rev',
        nombre: 'Reversión de benzodiazepinas (IV)',
        via: 'IV',
        dosisMin: 0.01,
        dosisMax: 0.01,
        dosisTipica: 0.01,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 0.2,
        dilucionNota: 'Inyectar IV en 15–30 s; puede repetirse hasta máx. acumulado de 1 mg (0,05 mg/kg).'
      }
    ],
    presentaciones: [
      { id: 'fluma-amp-01', nombre: 'Ampolla 0,1 mg/mL (0,5 mg/5 mL)', forma: 'liquido', via: 'IV', concCantidad: 0.5, concUnidad: 'mg', concVolumen: 5 }
    ]
  },
  {
    id: 'acido-tranexamico',
    nombre: 'Ácido tranexámico',
    principioActivo: 'Ácido tranexámico',
    categoria: 'Neurología y urgencias',
    aliasComerciales: ['Amchafibrin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'txa-trauma',
        nombre: 'Hemorragia grave / trauma (dosis de carga IV)',
        via: 'IV',
        dosisMin: 15,
        dosisMax: 15,
        dosisTipica: 15,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 1000,
        dilucionNota: 'Infundir IV en 10 min (preferiblemente en las primeras 3 h del traumatismo).'
      }
    ],
    presentaciones: [
      { id: 'txa-amp-100', nombre: 'Ampolla 500 mg/5 mL (100 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 500, concUnidad: 'mg', concVolumen: 5 }
    ]
  },
  {
    id: 'sulfato-magnesio',
    nombre: 'Sulfato de magnesio (IV)',
    principioActivo: 'Sulfato de magnesio',
    categoria: 'Neurología y urgencias',
    altoRiesgo: true,
    aliasComerciales: ['Sulmetin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE ALTO RIESGO (ISMP). Monitorizar TA, FC, FR y reflejos osteotendinosos.',
    indicaciones: [
      {
        id: 'mgso4-asma',
        nombre: 'Crisis asmática grave refractaria (IV)',
        via: 'IV',
        dosisMin: 25,
        dosisMax: 50,
        dosisTipica: 40,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 2000,
        dilucionNota: 'Diluir en SF 0,9 % o SG 5 % y perfundir IV en 20–30 min.'
      }
    ],
    presentaciones: [
      { id: 'mgso4-amp-150', nombre: 'Ampolla 1,5 g/10 mL (15 % = 150 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 15, concUnidad: '%' }
    ]
  }
];

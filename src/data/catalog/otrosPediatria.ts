import type { Drug } from '../../types/drug';

/**
 * Antídotos, electrolitos y otros fármacos de Urgencias y Planta Pediátrica (España).
 * TODOS marcados revisado: false hasta auditoría frente a Pediamécum / CIMA-AEMPS.
 */
export const OTROS_PEDIATRIA: Drug[] = [
  {
    id: 'atropina',
    nombre: 'Atropina (IV/IM)',
    principioActivo: 'Atropina sulfato',
    categoria: 'Antídotos, electrolitos y otros',
    altoRiesgo: true,
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE ALTO RIESGO (ISMP).',
    indicaciones: [
      {
        id: 'atro-bradi',
        nombre: 'Bradicardia sintomática (IV)',
        via: 'IV',
        dosisMin: 0.02,
        dosisMax: 0.02,
        dosisTipica: 0.02,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 0.5,
        nota: 'Dosis máxima única 0,5 mg en niños (1 mg en adolescentes). Sin dosis mínima de 0,1 mg según guías ERC/PALS actuales.'
      }
    ],
    presentaciones: [
      { id: 'atro-amp-1', nombre: 'Ampolla 1 mg/mL', forma: 'liquido', via: 'IV', concCantidad: 1, concUnidad: 'mg', concVolumen: 1 },
      { id: 'atro-dil-01', nombre: 'Dilución estándar 0,1 mg/mL', forma: 'liquido', via: 'IV', concCantidad: 0.1, concUnidad: 'mg', concVolumen: 1 }
    ]
  },
  {
    id: 'glucagon',
    nombre: 'Glucagón (IM/SC)',
    principioActivo: 'Glucagón',
    categoria: 'Antídotos, electrolitos y otros',
    altoRiesgo: true,
    aliasComerciales: ['GlucaGen HypoKit'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'gluca-hipo',
        nombre: 'Hipoglucemia grave sin acceso IV (IM/SC)',
        via: 'IM',
        dosisMin: 0.02,
        dosisMax: 0.03,
        dosisTipica: 0.03,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 1,
        nota: 'Referencia práctica habitual: 0,5 mg (< 25 kg) o 1 mg (≥ 25 kg).'
      }
    ],
    presentaciones: [
      { id: 'gluca-vial-1', nombre: 'Vial reconstituido 1 mg/mL', forma: 'liquido', via: 'IM', concCantidad: 1, concUnidad: 'mg', concVolumen: 1 }
    ]
  },
  {
    id: 'gluconato-calcico',
    nombre: 'Gluconato cálcico 10 % (IV)',
    principioActivo: 'Gluconato cálcico',
    categoria: 'Antídotos, electrolitos y otros',
    altoRiesgo: true,
    aliasComerciales: ['Suplecal'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE ALTO RIESGO (ISMP). Monitorización ECG continua; evitar extravasación (necrosis tisular). 10 % = 100 mg/mL.',
    indicaciones: [
      {
        id: 'gluca-ca-iv',
        nombre: 'Hipocalcemia sintomática / hiperpotasemia grave',
        via: 'IV',
        dosisMin: 50,
        dosisMax: 100,
        dosisTipica: 100,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 2000,
        dilucionNota: 'Diluir 1:1 en SG 5 % o SF 0,9 % y pasar IV lento en 5–10 min (100 mg/kg = 1 mL/kg al 10 %).'
      }
    ],
    presentaciones: [
      { id: 'gluca-ca-10', nombre: 'Ampolla 10 % (100 mg/mL; 1 g/10 mL)', forma: 'liquido', via: 'IV', concCantidad: 10, concUnidad: '%' }
    ]
  },
  {
    id: 'bicarbonato-sodico',
    nombre: 'Bicarbonato sódico 1 M (8,4 %, IV)',
    principioActivo: 'Bicarbonato sódico',
    categoria: 'Antídotos, electrolitos y otros',
    altoRiesgo: true,
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE ALTO RIESGO (ISMP). 1 mL de bicarbonato 1 M (8,4 %) = 84 mg = 1 mEq. En < 1 año diluir 1:1 con agua estéril o SG 5 %.',
    indicaciones: [
      {
        id: 'bicarb-acidosis',
        nombre: 'Acidosis metabólica grave (1 mEq/kg = 84 mg/kg)',
        via: 'IV',
        dosisMin: 84,
        dosisMax: 84,
        dosisTipica: 84,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 4200,
        dilucionNota: 'Equivale a 1 mL/kg de 1 M (8,4 %). Infundir lento (mín. 2–5 min; ideal 20–30 min).'
      }
    ],
    presentaciones: [
      { id: 'bicarb-84', nombre: 'Ampolla 8,4 % / 1 M (84 mg/mL = 1 mEq/mL)', forma: 'liquido', via: 'IV', concCantidad: 8.4, concUnidad: '%' }
    ]
  },
  {
    id: 'manitol',
    nombre: 'Manitol 20 % (IV)',
    principioActivo: 'Manitol',
    categoria: 'Antídotos, electrolitos y otros',
    altoRiesgo: true,
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Usar filtro en línea para cristales; vigilar osmolaridad sérica y balance hídrico.',
    indicaciones: [
      {
        id: 'mani-hic',
        nombre: 'Hipertensión intracraneal aguda',
        via: 'IV',
        dosisMin: 250,
        dosisMax: 1000,
        dosisTipica: 500,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 100000,
        dilucionNota: '0,25–1 g/kg IV en 20–30 min (500 mg/kg = 2,5 mL/kg al 20 %).'
      }
    ],
    presentaciones: [
      { id: 'mani-20', nombre: 'Frasco 20 % (200 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 20, concUnidad: '%' }
    ]
  },
  {
    id: 'acetazolamida',
    nombre: 'Acetazolamida',
    principioActivo: 'Acetazolamida',
    categoria: 'Antídotos, electrolitos y otros',
    aliasComerciales: ['Edemox'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'aceta-glaucoma',
        nombre: 'HTIC idiopática / edema / glaucoma',
        via: 'VO',
        dosisMin: 10,
        dosisMax: 30,
        dosisTipica: 15,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        maxDia: 1000
      }
    ],
    presentaciones: [
      { id: 'aceta-comp-250', nombre: 'Comprimidos 250 mg', forma: 'comprimido', via: 'VO', concCantidad: 250, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'n-acetilcisteina',
    nombre: 'N-acetilcisteína (antídoto IV)',
    principioActivo: 'Acetilcisteína',
    categoria: 'Antídotos, electrolitos y otros',
    aliasComerciales: ['Flumil antídoto'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'En intoxicación por paracetamol existen pautas de 3 bolsas o 2 bolsas según protocolo toxicológico.',
    indicaciones: [
      {
        id: 'nac-carga',
        nombre: 'Intoxicación por paracetamol — 1.ª infusión (carga IV)',
        via: 'IV',
        dosisMin: 150,
        dosisMax: 150,
        dosisTipica: 150,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 15000,
        dilucionNota: 'Diluir en SG 5 % (ajustar volumen en < 20 kg) e infundir en 60 min.'
      }
    ],
    presentaciones: [
      { id: 'nac-vial-200', nombre: 'Vial IV 20 % (200 mg/mL; 2 g/10 mL)', forma: 'liquido', via: 'IV', concCantidad: 20, concUnidad: '%' }
    ]
  }
];

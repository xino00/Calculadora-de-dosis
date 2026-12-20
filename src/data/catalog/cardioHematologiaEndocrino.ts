import type { Drug } from '../../types/drug';

/**
 * Cardiología, Hematología y Vitaminas habituales en Pediatría (España).
 * TODOS marcados revisado: false hasta auditoría frente a Pediamécum / CIMA-AEMPS.
 */
export const CARDIO_HEMATOLOGIA_ENDOCRINO: Drug[] = [
  {
    id: 'furosemida',
    nombre: 'Furosemida',
    principioActivo: 'Furosemida',
    categoria: 'Cardio, hematología y vitaminas',
    aliasComerciales: ['Seguril'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'furo-iv',
        nombre: 'Edema / insuficiencia cardiaca (IV/IM)',
        via: 'IV',
        dosisMin: 0.5,
        dosisMax: 2,
        dosisTipica: 1,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c12',
        frecuenciasPermitidas: ['c24', 'c12', 'c8', 'c6'],
        maxToma: 80,
        maxDia: 240,
        dilucionNota: 'Inyectar IV lento (máx. 0,5 mg/kg/min) por riesgo de ototoxicidad.'
      },
      {
        id: 'furo-vo',
        nombre: 'Diurético de asa (VO)',
        via: 'VO',
        dosisMin: 1,
        dosisMax: 2,
        dosisTipica: 1,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c12',
        maxToma: 80
      }
    ],
    presentaciones: [
      { id: 'furo-amp-10', nombre: 'Ampolla IV 20 mg/2 mL (10 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 20, concUnidad: 'mg', concVolumen: 2 },
      { id: 'furo-fm-10', nombre: 'Solución oral 10 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 10, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 60 },
      { id: 'furo-comp-40', nombre: 'Comprimidos 40 mg', forma: 'comprimido', via: 'VO', concCantidad: 40, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 30 }
    ]
  },
  {
    id: 'espironolactona',
    nombre: 'Espironolactona',
    principioActivo: 'Espironolactona',
    categoria: 'Cardio, hematología y vitaminas',
    aliasComerciales: ['Aldactone'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'espiro-ic',
        nombre: 'Insuficiencia cardiaca / diurético ahorrador K+',
        via: 'VO',
        dosisMin: 1,
        dosisMax: 3,
        dosisTipica: 2,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        maxDia: 100
      }
    ],
    presentaciones: [
      { id: 'espiro-fm-5', nombre: 'Fórmula magistral oral 5 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 5, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 100 },
      { id: 'espiro-comp-25', nombre: 'Comprimidos 25 mg', forma: 'comprimido', via: 'VO', concCantidad: 25, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'captopril',
    nombre: 'Captopril',
    principioActivo: 'Captopril',
    categoria: 'Cardio, hematología y vitaminas',
    aliasComerciales: ['Capoten'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'capto-hta',
        nombre: 'HTA / insuficiencia cardiaca (inicio gradual)',
        via: 'VO',
        dosisMin: 0.3,
        dosisMax: 0.5,
        dosisTipica: 0.3,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c8',
        maxToma: 25,
        maxDia: 150
      }
    ],
    presentaciones: [
      { id: 'capto-fm-1', nombre: 'Fórmula magistral oral 1 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 1, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 100 },
      { id: 'capto-comp-25', nombre: 'Comprimidos 25 mg', forma: 'comprimido', via: 'VO', concCantidad: 25, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 60 }
    ]
  },
  {
    id: 'enalapril',
    nombre: 'Enalapril',
    principioActivo: 'Enalapril',
    categoria: 'Cardio, hematología y vitaminas',
    aliasComerciales: ['Renitec'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'enala-hta',
        nombre: 'Hipertensión arterial / insuficiencia cardiaca',
        via: 'VO',
        dosisMin: 0.08,
        dosisMax: 0.5,
        dosisTipica: 0.1,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        frecuenciasPermitidas: ['c24', 'c12'],
        maxDia: 40
      }
    ],
    presentaciones: [
      { id: 'enala-fm-1', nombre: 'Fórmula magistral oral 1 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 1, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 100 },
      { id: 'enala-comp-5', nombre: 'Comprimidos 5 mg', forma: 'comprimido', via: 'VO', concCantidad: 5, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 60 }
    ]
  },
  {
    id: 'propranolol',
    nombre: 'Propranolol',
    principioActivo: 'Propranolol',
    categoria: 'Cardio, hematología y vitaminas',
    altoRiesgo: true,
    aliasComerciales: ['Hemangiol', 'Sumial'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'BETABLOQUEANTE DE ALTO RIESGO (ISMP). Riesgo de bradicardia, broncoespasmo e hipoglucemia en ayuno.',
    indicaciones: [
      {
        id: 'propra-hemangioma',
        nombre: 'Hemangioma infantil (mantenimiento)',
        via: 'VO',
        dosisMin: 1,
        dosisMax: 3,
        dosisTipica: 2,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        maxDia: 60,
        nota: 'Administrar siempre con tomas de leche/comida para prevenir hipoglucemia.'
      }
    ],
    presentaciones: [
      { id: 'propra-sol-375', nombre: 'Solución oral 3,75 mg/mL (Hemangiol)', forma: 'liquido', via: 'VO', concCantidad: 3.75, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 120 },
      { id: 'propra-comp-10', nombre: 'Comprimidos 10 mg', forma: 'comprimido', via: 'VO', concCantidad: 10, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 50 }
    ]
  },
  {
    id: 'digoxina',
    nombre: 'Digoxina',
    principioActivo: 'Digoxina',
    categoria: 'Cardio, hematología y vitaminas',
    altoRiesgo: true,
    aliasComerciales: ['Lanacordin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE MUY ALTO RIESGO Y ESTRECHO MARGEN (ISMP). Doble verificación obligatoria de la dosis en mcg.',
    indicaciones: [
      {
        id: 'digo-mant',
        nombre: 'Mantenimiento IC / arritmia supraventricular (1–24 meses)',
        via: 'VO',
        dosisMin: 5,
        dosisMax: 10,
        dosisTipica: 8,
        unidadDosis: 'mcg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        maxDia: 250
      }
    ],
    presentaciones: [
      { id: 'digo-sol-50', nombre: 'Solución oral pediátrica 50 mcg/mL (0,05 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 50, concUnidad: 'mcg', concVolumen: 1, tamanoEnvase: 60 },
      { id: 'digo-amp-250', nombre: 'Ampolla IV 250 mcg/mL (0,25 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 250, concUnidad: 'mcg', concVolumen: 1 }
    ]
  },
  {
    id: 'adenosina',
    nombre: 'Adenosina (IV)',
    principioActivo: 'Adenosina',
    categoria: 'Cardio, hematología y vitaminas',
    altoRiesgo: true,
    aliasComerciales: ['Adenocor'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE ALTO RIESGO (ISMP). Monitorización ECG continua; bolo IV ultrarrápido seguido de lavado inmediato con SF 0,9 %.',
    indicaciones: [
      {
        id: 'adeno-tsv-1',
        nombre: 'Taquicardia supraventricular — 1.ª dosis',
        via: 'IV',
        dosisMin: 0.1,
        dosisMax: 0.1,
        dosisTipica: 0.1,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 6,
        dilucionNota: 'Bolo IV rápido (1–2 s) con llave de 3 pasos + bolo SF 0,9 % inmediato.'
      },
      {
        id: 'adeno-tsv-2',
        nombre: 'Taquicardia supraventricular — 2.ª dosis',
        via: 'IV',
        dosisMin: 0.2,
        dosisMax: 0.2,
        dosisTipica: 0.2,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 12,
        dilucionNota: 'Bolo IV rápido + lavado SF 0,9 %.'
      }
    ],
    presentaciones: [
      { id: 'adeno-vial-3', nombre: 'Vial 6 mg/2 mL (3 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 6, concUnidad: 'mg', concVolumen: 2 }
    ]
  },
  {
    id: 'sulfato-ferroso',
    nombre: 'Hierro oral (sulfato ferroso)',
    principioActivo: 'Hierro elemental (sulfato ferroso)',
    categoria: 'Cardio, hematología y vitaminas',
    aliasComerciales: ['Fer-In-Sol', 'Ferplex', 'Tardyferon'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Dosis expresada SIEMPRE en HIERRO ELEMENTAL. Riesgo de toxicidad grave por sobredosis accidental.',
    indicaciones: [
      {
        id: 'fe-tratamiento',
        nombre: 'Anemia ferropénica (hierro elemental)',
        via: 'VO',
        dosisMin: 3,
        dosisMax: 6,
        dosisTipica: 4,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        frecuenciasPermitidas: ['c24', 'c12'],
        maxDia: 200
      }
    ],
    presentaciones: [
      { id: 'fe-gotas-25', nombre: 'Gotas orales 25 mg Fe elemental/mL (20 gotas/mL)', forma: 'gotas', via: 'VO', concCantidad: 25, concUnidad: 'mg', concVolumen: 1, gotasPorMl: 20, tamanoEnvase: 30, nota: 'Verificar equivalencia exacta de mg de hierro elemental/gota del producto.' },
      { id: 'fe-sol-25', nombre: 'Solución oral 25 mg Fe elemental/mL (en mL)', forma: 'liquido', via: 'VO', concCantidad: 25, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 30 }
    ]
  },
  {
    id: 'acido-folico',
    nombre: 'Ácido fólico',
    principioActivo: 'Ácido fólico',
    categoria: 'Cardio, hematología y vitaminas',
    aliasComerciales: ['Acfol'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'folico-def',
        nombre: 'Suplementación / anemia megaloblástica',
        via: 'VO',
        dosisMin: 100,
        dosisMax: 500,
        dosisTipica: 200,
        unidadDosis: 'mcg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 5000
      }
    ],
    presentaciones: [
      { id: 'folico-comp-5mg', nombre: 'Comprimidos 5 mg (5.000 mcg)', forma: 'comprimido', via: 'VO', concCantidad: 5, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 28 }
    ]
  },
  {
    id: 'colecalciferol-vitd3',
    nombre: 'Colecalciferol (Vitamina D3)',
    principioActivo: 'Colecalciferol',
    categoria: 'Cardio, hematología y vitaminas',
    aliasComerciales: ['Deltius', 'Vitamina D3 Kern', 'Thorens'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'En lactantes sanos la profilaxis estándar es fija: 400 UI/día (no por kg).',
    indicaciones: [
      {
        id: 'vitd3-trat',
        nombre: 'Déficit / raquitismo (referencia, confirmar por edad)',
        via: 'VO',
        dosisMin: 50,
        dosisMax: 200,
        dosisTipica: 100,
        unidadDosis: 'UI',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 4000
      }
    ],
    presentaciones: [
      { id: 'vitd3-gotas-2000', nombre: 'Gotas orales 2.000 UI/mL (30 gotas/mL ≈ 67 UI/gota)', forma: 'gotas', via: 'VO', concCantidad: 2000, concUnidad: 'UI', concVolumen: 1, gotasPorMl: 30, tamanoEnvase: 10 },
      { id: 'vitd3-gotas-10000', nombre: 'Gotas orales 10.000 UI/mL (50 gotas/mL = 200 UI/gota)', forma: 'gotas', via: 'VO', concCantidad: 10000, concUnidad: 'UI', concVolumen: 1, gotasPorMl: 50, tamanoEnvase: 10 }
    ]
  }
];

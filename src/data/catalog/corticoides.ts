import type { Drug } from '../../types/drug';

/**
 * Corticoides sistémicos y nebulizados habituales en Pediatría (España).
 * TODOS marcados revisado: false hasta auditoría frente a Pediamécum / CIMA-AEMPS.
 */
export const CORTICOIDES: Drug[] = [
  {
    id: 'dexametasona',
    nombre: 'Dexametasona',
    principioActivo: 'Dexametasona',
    categoria: 'Corticoides',
    aliasComerciales: ['Fortecortin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'dexa-laringitis',
        nombre: 'Laringitis aguda (crup)',
        via: 'VO',
        dosisMin: 0.15,
        dosisMax: 0.6,
        dosisTipica: 0.15,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 10,
        nota: '0,15 mg/kg leve-moderada; hasta 0,6 mg/kg moderada-grave (máx. 10–16 mg).'
      },
      {
        id: 'dexa-meningitis',
        nombre: 'Coadyuvante meningitis bacteriana / edema cerebral',
        via: 'IV',
        dosisMin: 0.15,
        dosisMax: 0.15,
        dosisTipica: 0.15,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c6',
        maxToma: 10,
        dilucionNota: 'Administrar IV lento (o diluido en 10–15 min).'
      }
    ],
    presentaciones: [
      { id: 'dexa-1-fm', nombre: 'Fórmula magistral oral 1 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 1, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 30, nota: 'Confirmar concentración según farmacia.' },
      { id: 'dexa-amp-4', nombre: 'Ampolla 4 mg/mL (IV/IM/VO)', forma: 'liquido', via: 'IV', concCantidad: 4, concUnidad: 'mg', concVolumen: 1 },
      { id: 'dexa-comp-1', nombre: 'Comprimidos 1 mg', forma: 'comprimido', via: 'VO', concCantidad: 1, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 30 }
    ]
  },
  {
    id: 'prednisolona',
    nombre: 'Prednisolona (gotas orales)',
    principioActivo: 'Prednisolona',
    categoria: 'Corticoides',
    aliasComerciales: ['Estilsona'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: '13,3 mg/mL de esteaglato equivalen aprox. a 7 mg/mL de prednisolona base (40 gotas/mL ≈ 0,175 mg/gota).',
    indicaciones: [
      {
        id: 'pred-asma',
        nombre: 'Crisis asmática / broncoespasmo',
        via: 'VO',
        dosisMin: 1,
        dosisMax: 2,
        dosisTipica: 1,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        frecuenciasPermitidas: ['c24', 'c12'],
        maxDia: 40,
        duracionTipicaDias: 3
      }
    ],
    presentaciones: [
      { id: 'pred-7-gotas', nombre: 'Gotas orales 7 mg/mL base (40 gotas/mL)', forma: 'gotas', via: 'VO', concCantidad: 7, concUnidad: 'mg', concVolumen: 1, gotasPorMl: 40, tamanoEnvase: 10 },
      { id: 'pred-7-ml', nombre: 'Solución oral 7 mg/mL base (medido en mL)', forma: 'liquido', via: 'VO', concCantidad: 7, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 10 }
    ]
  },
  {
    id: 'prednisona',
    nombre: 'Prednisona',
    principioActivo: 'Prednisona',
    categoria: 'Corticoides',
    aliasComerciales: ['Dacortin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'prednisona-asma',
        nombre: 'Crisis asmática / inflamación aguda',
        via: 'VO',
        dosisMin: 1,
        dosisMax: 2,
        dosisTipica: 1,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        frecuenciasPermitidas: ['c24', 'c12'],
        maxDia: 60,
        duracionTipicaDias: 5
      }
    ],
    presentaciones: [
      { id: 'prednisona-5', nombre: 'Comprimidos 5 mg', forma: 'comprimido', via: 'VO', concCantidad: 5, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 30 },
      { id: 'prednisona-10', nombre: 'Comprimidos 10 mg', forma: 'comprimido', via: 'VO', concCantidad: 10, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 30 },
      { id: 'prednisona-30', nombre: 'Comprimidos 30 mg', forma: 'comprimido', via: 'VO', concCantidad: 30, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 30 }
    ]
  },
  {
    id: 'metilprednisolona',
    nombre: 'Metilprednisolona',
    principioActivo: 'Metilprednisolona',
    categoria: 'Corticoides',
    aliasComerciales: ['Urbason', 'Solu-Moderin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'metilpred-asma',
        nombre: 'Crisis asmática grave / anafilaxia (IV/IM)',
        via: 'IV',
        dosisMin: 1,
        dosisMax: 2,
        dosisTipica: 2,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        frecuenciasPermitidas: ['c24', 'c12', 'c6'],
        maxDia: 60,
        dilucionNota: 'Inyectar IV lento en 3–15 min (o infusión).'
      }
    ],
    presentaciones: [
      { id: 'metilpred-40-2', nombre: 'Vial 40 mg/2 mL (20 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 40, concUnidad: 'mg', concVolumen: 2 },
      { id: 'metilpred-20-2', nombre: 'Vial 20 mg/2 mL (10 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 20, concUnidad: 'mg', concVolumen: 2 }
    ]
  },
  {
    id: 'hidrocortisona',
    nombre: 'Hidrocortisona',
    principioActivo: 'Hidrocortisona',
    categoria: 'Corticoides',
    aliasComerciales: ['Actocortina', 'Hidroaltesona'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'hidro-crisis',
        nombre: 'Crisis suprarrenal / anafilaxia / asma grave',
        via: 'IV',
        dosisMin: 2,
        dosisMax: 4,
        dosisTipica: 4,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c6',
        maxToma: 100,
        maxDia: 400,
        dilucionNota: 'Administrar IV en 1–10 min (dosis de estrés habitual 50–100 mg/m²/día).'
      }
    ],
    presentaciones: [
      { id: 'hidro-vial-100-2', nombre: 'Vial 100 mg/2 mL (50 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 100, concUnidad: 'mg', concVolumen: 2 }
    ]
  },
  {
    id: 'budesonida-neb',
    nombre: 'Budesonida (nebulización)',
    principioActivo: 'Budesonida',
    categoria: 'Corticoides',
    aliasComerciales: ['Pulmicort'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'bude-crup',
        nombre: 'Laringitis aguda (crup)',
        via: 'Neb',
        dosisMin: 1,
        dosisMax: 2,
        dosisTipica: 2,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 2,
        nota: 'Dosis fija habitual: 2 mg nebulizados con oxígeno.'
      }
    ],
    presentaciones: [
      { id: 'bude-amp-05', nombre: 'Ampolla nebulización 0,5 mg/mL (1 mg/2 mL)', forma: 'liquido', via: 'Neb', concCantidad: 1, concUnidad: 'mg', concVolumen: 2 },
      { id: 'bude-amp-025', nombre: 'Ampolla nebulización 0,25 mg/mL (0,5 mg/2 mL)', forma: 'liquido', via: 'Neb', concCantidad: 0.5, concUnidad: 'mg', concVolumen: 2 }
    ]
  },
  {
    id: 'deflazacort',
    nombre: 'Deflazacort',
    principioActivo: 'Deflazacort',
    categoria: 'Corticoides',
    aliasComerciales: ['Zamene', 'Dezacor'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: '6 mg de deflazacort ≈ 5 mg de prednisona.',
    indicaciones: [
      {
        id: 'defla-std',
        nombre: 'Patología inflamatoria / respiratoria',
        via: 'VO',
        dosisMin: 0.25,
        dosisMax: 1.5,
        dosisTipica: 1,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 60
      }
    ],
    presentaciones: [
      { id: 'defla-gotas', nombre: 'Gotas orales 22,75 mg/mL (23 gotas/mL ≈ 1 mg/gota)', forma: 'gotas', via: 'VO', concCantidad: 22.75, concUnidad: 'mg', concVolumen: 1, gotasPorMl: 23, tamanoEnvase: 13 },
      { id: 'defla-comp-6', nombre: 'Comprimidos 6 mg', forma: 'comprimido', via: 'VO', concCantidad: 6, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 20 }
    ]
  }
];

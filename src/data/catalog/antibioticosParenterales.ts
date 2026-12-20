import type { Drug } from '../../types/drug';

/**
 * Antibióticos parenterales habituales en Urgencias y Planta Pediátrica (España).
 * TODOS marcados revisado: false hasta auditoría frente a Pediamécum / CIMA-AEMPS.
 */
export const ANTIBIOTICOS_PARENTERALES: Drug[] = [
  {
    id: 'ampicilina-iv',
    nombre: 'Ampicilina (IV/IM)',
    principioActivo: 'Ampicilina',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Britapen'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'ampi-std',
        nombre: 'Infección moderada / neumonía',
        via: 'IV',
        dosisMin: 100,
        dosisMax: 200,
        dosisTipica: 150,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c6',
        maxDia: 8000,
        dilucionNota: 'Diluir en SF 0,9 % y pasar IV en 15–30 min.'
      },
      {
        id: 'ampi-meningitis',
        nombre: 'Sepsis / meningitis (dosis altas)',
        via: 'IV',
        dosisMin: 200,
        dosisMax: 300,
        dosisTipica: 300,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c6',
        maxDia: 12000,
        dilucionNota: 'Administrar IV en 15–30 min.'
      }
    ],
    presentaciones: [
      { id: 'ampi-vial-1000-10', nombre: 'Vial 1 g / 10 mL (100 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 1000, concUnidad: 'mg', concVolumen: 10 },
      { id: 'ampi-vial-500-5', nombre: 'Vial 500 mg / 5 mL (100 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 500, concUnidad: 'mg', concVolumen: 5 }
    ]
  },
  {
    id: 'amoxicilina-clavulanico-iv',
    nombre: 'Amoxicilina / clavulánico (IV)',
    principioActivo: 'Amoxicilina + ácido clavulánico',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Augmentine IV'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Dosis expresada en amoxicilina (relación IV 10:1 en vial 1 g/100 mg o 5:1 en 1 g/200 mg).',
    indicaciones: [
      {
        id: 'amoxclav-iv-std',
        nombre: 'Infección moderada-grave IV',
        via: 'IV',
        dosisMin: 100,
        dosisMax: 100,
        dosisTipica: 100,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        maxDia: 4000,
        dilucionNota: 'Perfusión IV en 30–40 min en SF 0,9 % (no usar suero glucosado).'
      }
    ],
    presentaciones: [
      { id: 'amoxclav-iv-1000-20', nombre: 'Vial 1 g (en 20 mL = 50 mg/mL amoxicilina)', forma: 'liquido', via: 'IV', concCantidad: 1000, concUnidad: 'mg', concVolumen: 20 }
    ]
  },
  {
    id: 'penicilina-g-iv',
    nombre: 'Penicilina G sódica (IV)',
    principioActivo: 'Bencilpenicilina sódica',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Penibiot'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'peng-std',
        nombre: 'Neumonía / infección grave por estreptococo',
        via: 'IV',
        dosisMin: 100000,
        dosisMax: 250000,
        dosisTipica: 200000,
        unidadDosis: 'UI',
        base: 'dia',
        frecuenciaDefault: 'c6',
        frecuenciasPermitidas: ['c6', 'c4'],
        maxDia: 24000000,
        dilucionNota: 'Diluir en SF 0,9 % o SG 5 % y perfundir en 15–30 min.'
      }
    ],
    presentaciones: [
      { id: 'peng-vial-1m', nombre: 'Vial 1.000.000 UI / 10 mL (100.000 UI/mL)', forma: 'liquido', via: 'IV', concCantidad: 1000000, concUnidad: 'UI', concVolumen: 10 },
      { id: 'peng-vial-5m', nombre: 'Vial 5.000.000 UI / 10 mL (500.000 UI/mL)', forma: 'liquido', via: 'IV', concCantidad: 5000000, concUnidad: 'UI', concVolumen: 10 }
    ]
  },
  {
    id: 'cloxacilina-iv',
    nombre: 'Cloxacilina (IV)',
    principioActivo: 'Cloxacilina',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Orbenin', 'Anaclosil'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'cloxa-std',
        nombre: 'Infección estafilocócica (celulitis, osteoarticular)',
        via: 'IV',
        dosisMin: 100,
        dosisMax: 200,
        dosisTipica: 150,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c6',
        maxDia: 12000,
        dilucionNota: 'Diluir y perfundir en 30 min.'
      }
    ],
    presentaciones: [
      { id: 'cloxa-vial-1g', nombre: 'Vial 1 g / 10 mL (100 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 1000, concUnidad: 'mg', concVolumen: 10 }
    ]
  },
  {
    id: 'cefazolina-iv',
    nombre: 'Cefazolina (IV)',
    principioActivo: 'Cefazolina',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Kurgan', 'Areuzolin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'cefazo-std',
        nombre: 'Piel/partes blandas / profilaxis quirúrgica',
        via: 'IV',
        dosisMin: 50,
        dosisMax: 100,
        dosisTipica: 75,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        maxDia: 6000,
        dilucionNota: 'Infusión IV en 20–30 min.'
      }
    ],
    presentaciones: [
      { id: 'cefazo-vial-1g', nombre: 'Vial 1 g / 10 mL (100 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 1000, concUnidad: 'mg', concVolumen: 10 }
    ]
  },
  {
    id: 'cefotaxima-iv',
    nombre: 'Cefotaxima (IV/IM)',
    principioActivo: 'Cefotaxima',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Claforan'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'cefotax-std',
        nombre: 'Sepsis / infección bacteriana grave',
        via: 'IV',
        dosisMin: 150,
        dosisMax: 200,
        dosisTipica: 150,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        frecuenciasPermitidas: ['c8', 'c6'],
        maxDia: 8000,
        dilucionNota: 'Infusión IV en 20–30 min. De elección frente a ceftriaxona en neonatos.'
      },
      {
        id: 'cefotax-meningitis',
        nombre: 'Meningitis bacteriana',
        via: 'IV',
        dosisMin: 200,
        dosisMax: 300,
        dosisTipica: 300,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c6',
        maxDia: 12000,
        dilucionNota: 'Infusión IV en 20–30 min.'
      }
    ],
    presentaciones: [
      { id: 'cefotax-vial-1g', nombre: 'Vial 1 g / 10 mL (100 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 1000, concUnidad: 'mg', concVolumen: 10 },
      { id: 'cefotax-vial-2g', nombre: 'Vial 2 g / 10 mL (200 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 2000, concUnidad: 'mg', concVolumen: 10 }
    ]
  },
  {
    id: 'ceftriaxona-iv',
    nombre: 'Ceftriaxona (IV/IM)',
    principioActivo: 'Ceftriaxona',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Rocefin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'NO mezclar ni administrar simultáneamente con soluciones que contengan calcio. Evitar en neonatos con hiperbilirrubinemia.',
    indicaciones: [
      {
        id: 'ceftri-std',
        nombre: 'Infección bacteriana grave / pielonefritis',
        via: 'IV',
        dosisMin: 50,
        dosisMax: 75,
        dosisTipica: 50,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 2000,
        dilucionNota: 'Infusión IV en 30 min (concentración habitual 10–40 mg/mL).'
      },
      {
        id: 'ceftri-meningitis',
        nombre: 'Meningitis bacteriana / sepsis grave',
        via: 'IV',
        dosisMin: 100,
        dosisMax: 100,
        dosisTipica: 100,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        frecuenciasPermitidas: ['c24', 'c12'],
        maxDia: 4000,
        dilucionNota: 'Infusión IV en 30 min.'
      }
    ],
    presentaciones: [
      { id: 'ceftri-vial-1g-10', nombre: 'Vial IV 1 g / 10 mL (100 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 1000, concUnidad: 'mg', concVolumen: 10 },
      { id: 'ceftri-vial-1g-im', nombre: 'Vial IM 1 g / 3,5 mL lidocaína (~285 mg/mL)', forma: 'liquido', via: 'IM', concCantidad: 1000, concUnidad: 'mg', concVolumen: 3.5, nota: 'Solo IM (contiene lidocaína).' }
    ]
  },
  {
    id: 'ceftazidima-iv',
    nombre: 'Ceftazidima (IV)',
    principioActivo: 'Ceftazidima',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Fortam'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'ceftaz-std',
        nombre: 'Sospecha de Pseudomonas / neutropenia febril',
        via: 'IV',
        dosisMin: 100,
        dosisMax: 150,
        dosisTipica: 150,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        maxDia: 6000,
        dilucionNota: 'Infusión IV en 15–30 min.'
      }
    ],
    presentaciones: [
      { id: 'ceftaz-vial-1g', nombre: 'Vial 1 g / 10 mL (100 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 1000, concUnidad: 'mg', concVolumen: 10 }
    ]
  },
  {
    id: 'cefepima-iv',
    nombre: 'Cefepima (IV)',
    principioActivo: 'Cefepima',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Maxipime'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'cefep-std',
        nombre: 'Neutropenia febril / infección nosocomial',
        via: 'IV',
        dosisMin: 100,
        dosisMax: 150,
        dosisTipica: 150,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        frecuenciasPermitidas: ['c8', 'c12'],
        maxDia: 6000,
        dilucionNota: 'Infusión IV en 30 min.'
      }
    ],
    presentaciones: [
      { id: 'cefep-vial-1g', nombre: 'Vial 1 g / 10 mL (100 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 1000, concUnidad: 'mg', concVolumen: 10 }
    ]
  },
  {
    id: 'meropenem-iv',
    nombre: 'Meropenem (IV)',
    principioActivo: 'Meropenem',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Meronem'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'mero-std',
        nombre: 'Infección grave / BLEE',
        via: 'IV',
        dosisMin: 60,
        dosisMax: 60,
        dosisTipica: 60,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        maxDia: 3000,
        dilucionNota: 'Infusión IV en 15–30 min.'
      },
      {
        id: 'mero-meningitis',
        nombre: 'Meningitis / shock séptico',
        via: 'IV',
        dosisMin: 120,
        dosisMax: 120,
        dosisTipica: 120,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        maxDia: 6000,
        dilucionNota: 'Infusión IV en 30 min.'
      }
    ],
    presentaciones: [
      { id: 'mero-vial-1g', nombre: 'Vial 1 g / 20 mL (50 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 1000, concUnidad: 'mg', concVolumen: 20 }
    ]
  },
  {
    id: 'piperacilina-tazobactam-iv',
    nombre: 'Piperacilina / tazobactam (IV)',
    principioActivo: 'Piperacilina + tazobactam',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Tazocel'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Dosis expresada en piperacilina.',
    indicaciones: [
      {
        id: 'pipetazo-std',
        nombre: 'Infección intraabdominal / Pseudomonas / neutropenia',
        via: 'IV',
        dosisMin: 240,
        dosisMax: 300,
        dosisTipica: 300,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        frecuenciasPermitidas: ['c8', 'c6'],
        maxDia: 16000,
        dilucionNota: 'Infusión IV en 30 min.'
      }
    ],
    presentaciones: [
      { id: 'pipetazo-vial-4g', nombre: 'Vial 4 g / 20 mL (200 mg/mL piperacilina)', forma: 'liquido', via: 'IV', concCantidad: 4000, concUnidad: 'mg', concVolumen: 20 }
    ]
  },
  {
    id: 'gentamicina-iv',
    nombre: 'Gentamicina (IV/IM)',
    principioActivo: 'Gentamicina',
    categoria: 'Antibióticos IV/IM',
    altoRiesgo: true,
    aliasComerciales: ['Gevramycin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Fármaco de estrecho margen terapéutico (nefro/ototoxicidad). Monitorizar niveles y función renal.',
    indicaciones: [
      {
        id: 'genta-dd',
        nombre: 'Dosis única diaria (ITU / sepsis en >1 mes)',
        via: 'IV',
        dosisMin: 5,
        dosisMax: 7.5,
        dosisTipica: 5,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 400,
        dilucionNota: 'Infusión IV en 30–60 min en SF 0,9 % o SG 5 %. En neonatos varía el intervalo.'
      }
    ],
    presentaciones: [
      { id: 'genta-amp-80-2', nombre: 'Ampolla 80 mg/2 mL (40 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 80, concUnidad: 'mg', concVolumen: 2 },
      { id: 'genta-amp-20-2', nombre: 'Vial pediátrico 20 mg/2 mL (10 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 20, concUnidad: 'mg', concVolumen: 2 }
    ]
  },
  {
    id: 'amikacina-iv',
    nombre: 'Amikacina (IV/IM)',
    principioActivo: 'Amikacina',
    categoria: 'Antibióticos IV/IM',
    altoRiesgo: true,
    aliasComerciales: ['Biclin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Estrecho margen terapéutico (nefro/ototoxicidad). Monitorizar niveles plasmáticos.',
    indicaciones: [
      {
        id: 'amika-dd',
        nombre: 'Infección grave por gramnegativos',
        via: 'IV',
        dosisMin: 15,
        dosisMax: 20,
        dosisTipica: 15,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 1500,
        dilucionNota: 'Infusión IV en 30–60 min.'
      }
    ],
    presentaciones: [
      { id: 'amika-vial-500-2', nombre: 'Vial 500 mg/2 mL (250 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 500, concUnidad: 'mg', concVolumen: 2 },
      { id: 'amika-vial-125-2', nombre: 'Vial 125 mg/2 mL (62,5 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 125, concUnidad: 'mg', concVolumen: 2 }
    ]
  },
  {
    id: 'vancomicina-iv',
    nombre: 'Vancomicina (IV)',
    principioActivo: 'Vancomicina',
    categoria: 'Antibióticos IV/IM',
    altoRiesgo: true,
    aliasComerciales: ['Diatracin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Infundir SIEMPRE lento (≥ 60 min) para evitar síndrome del hombre rojo. Monitorizar niveles valle/AUC.',
    indicaciones: [
      {
        id: 'vanco-std',
        nombre: 'Sospecha de SARM / infección grave por grampositivos',
        via: 'IV',
        dosisMin: 40,
        dosisMax: 60,
        dosisTipica: 60,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c6',
        frecuenciasPermitidas: ['c6', 'c8'],
        maxDia: 2000,
        dilucionNota: 'Concentración ≤ 5 mg/mL. Infundir mínimo en 60 min (10 mg/min máx.).'
      }
    ],
    presentaciones: [
      { id: 'vanco-vial-500-10', nombre: 'Vial reconstituido 500 mg/10 mL (50 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 500, concUnidad: 'mg', concVolumen: 10 },
      { id: 'vanco-vial-1000-20', nombre: 'Vial reconstituido 1 g/20 mL (50 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 1000, concUnidad: 'mg', concVolumen: 20 }
    ]
  },
  {
    id: 'teicoplanina-iv',
    nombre: 'Teicoplanina (IV/IM)',
    principioActivo: 'Teicoplanina',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Targocid'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'teico-mant',
        nombre: 'Mantenimiento (tras carga c/12 h × 3 dosis)',
        via: 'IV',
        dosisMin: 10,
        dosisMax: 10,
        dosisTipica: 10,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 400,
        dilucionNota: 'Infusión IV en 30 min (en neonatos carga 16 mg/kg y mantenimiento 8 mg/kg).'
      }
    ],
    presentaciones: [
      { id: 'teico-vial-400', nombre: 'Vial 400 mg/3 mL (~133,3 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 400, concUnidad: 'mg', concVolumen: 3 },
      { id: 'teico-vial-200', nombre: 'Vial 200 mg/3 mL (~66,7 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 200, concUnidad: 'mg', concVolumen: 3 }
    ]
  },
  {
    id: 'linezolid',
    nombre: 'Linezolid (IV/VO)',
    principioActivo: 'Linezolid',
    categoria: 'Antibióticos IV/IM',
    aliasComerciales: ['Zyvoxid'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'linez-ped',
        nombre: 'Infección por grampositivos resistentes (< 12 años)',
        via: 'IV',
        dosisMin: 10,
        dosisMax: 10,
        dosisTipica: 10,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c8',
        frecuenciasPermitidas: ['c8', 'c12'],
        maxToma: 600,
        maxDia: 1200,
        dilucionNota: 'Infusión IV en 30–120 min. En ≥ 12 años pauta habitual c/12 h.'
      }
    ],
    presentaciones: [
      { id: 'linez-bolsa-2', nombre: 'Bolsa IV 2 mg/mL (600 mg/300 mL)', forma: 'liquido', via: 'IV', concCantidad: 2, concUnidad: 'mg', concVolumen: 1 },
      { id: 'linez-susp-20', nombre: 'Suspensión oral 100 mg/5 mL (20 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 100, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 150 }
    ]
  }
];

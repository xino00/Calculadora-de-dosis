import type { Drug } from '../../types/drug';

/**
 * Antibióticos orales habituales en Pediatría (España).
 * TODOS marcados revisado: false hasta auditoría frente a Pediamécum / CIMA-AEMPS.
 */
export const ANTIBIOTICOS_ORALES: Drug[] = [
  {
    id: 'amoxicilina',
    nombre: 'Amoxicilina',
    principioActivo: 'Amoxicilina',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Clamoxyl', 'Hosboral', 'Ardina'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Ajustar dosis según foco infeccioso y resistencia local.',
    indicaciones: [
      {
        id: 'amox-dosis-altas',
        nombre: 'OMA / Neumonía adquirida en comunidad (dosis altas)',
        via: 'VO',
        dosisMin: 80,
        dosisMax: 90,
        dosisTipica: 80,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        frecuenciasPermitidas: ['c8', 'c12'],
        maxToma: 1000,
        maxDia: 3000,
        duracionTipicaDias: 7,
        nota: 'En OMA < 2 años o grave: 7–10 días. Tope habitual 3 g/día.'
      },
      {
        id: 'amox-faringo',
        nombre: 'Faringoamigdalitis estreptocócica (dosis estándar)',
        via: 'VO',
        dosisMin: 40,
        dosisMax: 50,
        dosisTipica: 50,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        frecuenciasPermitidas: ['c24', 'c12'],
        maxDia: 1000,
        duracionTipicaDias: 10,
        nota: 'Puede pautarse en 1 o 2 tomas diarias según protocolo.'
      }
    ],
    presentaciones: [
      { id: 'amox-susp-250-5', nombre: 'Suspensión oral 250 mg/5 mL (50 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 250, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 120 },
      { id: 'amox-susp-125-5', nombre: 'Suspensión oral 125 mg/5 mL (25 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 125, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 120 },
      { id: 'amox-sobres-500', nombre: 'Sobres 500 mg', forma: 'sobre', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 30 },
      { id: 'amox-comp-500', nombre: 'Comprimidos 500 mg', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 30 }
    ]
  },
  {
    id: 'amoxicilina-clavulanico',
    nombre: 'Amoxicilina / ácido clavulánico (8:1)',
    principioActivo: 'Amoxicilina + ácido clavulánico',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Augmentine', 'Clavumox'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Dosis y concentración expresadas en amoxicilina. Comprobar que clavulánico no supere 10 mg/kg/día.',
    indicaciones: [
      {
        id: 'amoxclav-alta',
        nombre: 'Infección respiratoria / OMA refractaria (8:1)',
        via: 'VO',
        dosisMin: 80,
        dosisMax: 90,
        dosisTipica: 80,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        maxDia: 3000,
        duracionTipicaDias: 7
      },
      {
        id: 'amoxclav-estandar',
        nombre: 'Piel/partes blandas o ITU (dosis estándar)',
        via: 'VO',
        dosisMin: 40,
        dosisMax: 50,
        dosisTipica: 45,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        maxDia: 1500,
        duracionTipicaDias: 7
      }
    ],
    presentaciones: [
      { id: 'amoxclav-100-12-5', nombre: 'Suspensión oral 100/12,5 mg/mL (8:1)', forma: 'liquido', via: 'VO', concCantidad: 100, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 120, nota: 'Expresado en amoxicilina.' },
      { id: 'amoxclav-sobres-500-62-5', nombre: 'Sobres 500/62,5 mg (8:1)', forma: 'sobre', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 30 }
    ]
  },
  {
    id: 'fenoximetilpenicilina',
    nombre: 'Fenoximetilpenicilina (Penicilina V)',
    principioActivo: 'Fenoximetilpenicilina',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Penilevel', 'Benoral'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: '1 mg de fenoximetilpenicilina potásica ≈ 1.500–1.600 UI. Preferiblemente en ayunas.',
    indicaciones: [
      {
        id: 'peniv-faringo',
        nombre: 'Faringoamigdalitis estreptocócica',
        via: 'VO',
        dosisMin: 25,
        dosisMax: 50,
        dosisTipica: 40,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        frecuenciasPermitidas: ['c12', 'c8'],
        maxDia: 2000,
        duracionTipicaDias: 10
      }
    ],
    presentaciones: [
      { id: 'peniv-250', nombre: 'Sobres 250 mg (~400.000 UI)', forma: 'sobre', via: 'VO', concCantidad: 250, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 30 },
      { id: 'peniv-500', nombre: 'Comprimidos 500 mg (~800.000 UI)', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 30 }
    ]
  },
  {
    id: 'cefadroxilo',
    nombre: 'Cefadroxilo',
    principioActivo: 'Cefadroxilo',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Duracef'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'cefadrox-std',
        nombre: 'Piel/partes blandas o faringoamigdalitis',
        via: 'VO',
        dosisMin: 30,
        dosisMax: 50,
        dosisTipica: 30,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        frecuenciasPermitidas: ['c12', 'c24'],
        maxDia: 2000,
        duracionTipicaDias: 7
      }
    ],
    presentaciones: [
      { id: 'cefadrox-250-5', nombre: 'Suspensión oral 250 mg/5 mL (50 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 250, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 60 },
      { id: 'cefadrox-500', nombre: 'Cápsulas/comprimidos 500 mg', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 24 }
    ]
  },
  {
    id: 'cefalexina',
    nombre: 'Cefalexina',
    principioActivo: 'Cefalexina',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Kefloridina'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'cefalex-std',
        nombre: 'Infección piel/partes blandas o ITU leve',
        via: 'VO',
        dosisMin: 25,
        dosisMax: 50,
        dosisTipica: 50,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        frecuenciasPermitidas: ['c12', 'c8', 'c6'],
        maxDia: 2000,
        duracionTipicaDias: 7
      }
    ],
    presentaciones: [
      { id: 'cefalex-250-5', nombre: 'Suspensión oral 250 mg/5 mL (50 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 250, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 60 },
      { id: 'cefalex-500', nombre: 'Cápsulas 500 mg', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 24 }
    ]
  },
  {
    id: 'cefuroxima-axetilo',
    nombre: 'Cefuroxima axetilo',
    principioActivo: 'Cefuroxima axetilo',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Zinnat', 'Nivador', 'Selan'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'cefurox-std',
        nombre: 'Infección respiratoria / OMA / ITU',
        via: 'VO',
        dosisMin: 20,
        dosisMax: 30,
        dosisTipica: 30,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        maxToma: 500,
        maxDia: 1000,
        duracionTipicaDias: 7
      }
    ],
    presentaciones: [
      { id: 'cefurox-250-5', nombre: 'Suspensión oral 250 mg/5 mL (50 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 250, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 60 },
      { id: 'cefurox-125-5', nombre: 'Suspensión oral 125 mg/5 mL (25 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 125, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 60 },
      { id: 'cefurox-comp-500', nombre: 'Comprimidos 500 mg', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'cefixima',
    nombre: 'Cefixima',
    principioActivo: 'Cefixima',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Denvar', 'Necopen'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'cefixima-itu',
        nombre: 'ITU / infección bacteriana sensible',
        via: 'VO',
        dosisMin: 8,
        dosisMax: 8,
        dosisTipica: 8,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        frecuenciasPermitidas: ['c24', 'c12'],
        maxDia: 400,
        duracionTipicaDias: 7,
        edadMinima: '6 meses',
        nota: 'En pielonefritis algunos protocolos usan 16 mg/kg/día el primer día.'
      }
    ],
    presentaciones: [
      { id: 'cefixima-100-5', nombre: 'Suspensión oral 100 mg/5 mL (20 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 100, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 100 },
      { id: 'cefixima-comp-400', nombre: 'Comprimidos 400 mg', forma: 'comprimido', via: 'VO', concCantidad: 400, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 10 }
    ]
  },
  {
    id: 'ceftibuteno',
    nombre: 'Ceftibuteno',
    principioActivo: 'Ceftibuteno',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Cedax'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'ceftib-std',
        nombre: 'ITU / infección respiratoria alta',
        via: 'VO',
        dosisMin: 9,
        dosisMax: 9,
        dosisTipica: 9,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 400,
        duracionTipicaDias: 7,
        edadMinima: '6 meses'
      }
    ],
    presentaciones: [
      { id: 'ceftib-180-5', nombre: 'Suspensión oral 180 mg/5 mL (36 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 180, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 60 }
    ]
  },
  {
    id: 'azitromicina',
    nombre: 'Azitromicina',
    principioActivo: 'Azitromicina',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Zitromax', 'Toraseptol'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'azitro-3d',
        nombre: 'Pauta estándar 3 días (respiratoria / atípicos)',
        via: 'VO',
        dosisMin: 10,
        dosisMax: 10,
        dosisTipica: 10,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 500,
        duracionTipicaDias: 3,
        nota: 'Alternativa 5 días: 10 mg/kg día 1 y 5 mg/kg días 2–5.'
      },
      {
        id: 'azitro-faringo',
        nombre: 'Faringoamigdalitis (alergia penicilina)',
        via: 'VO',
        dosisMin: 12,
        dosisMax: 20,
        dosisTipica: 20,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 500,
        duracionTipicaDias: 3
      }
    ],
    presentaciones: [
      { id: 'azitro-200-5', nombre: 'Suspensión oral 200 mg/5 mL (40 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 200, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 30 },
      { id: 'azitro-sobres-250', nombre: 'Sobres 250 mg', forma: 'sobre', via: 'VO', concCantidad: 250, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 6 },
      { id: 'azitro-comp-500', nombre: 'Comprimidos 500 mg', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 3 }
    ]
  },
  {
    id: 'claritromicina',
    nombre: 'Claritromicina',
    principioActivo: 'Claritromicina',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Klacid', 'Bremon', 'Kofron'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'claritro-std',
        nombre: 'Infección respiratoria / atípicos',
        via: 'VO',
        dosisMin: 15,
        dosisMax: 15,
        dosisTipica: 15,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        maxToma: 500,
        maxDia: 1000,
        duracionTipicaDias: 7,
        edadMinima: '6 meses'
      }
    ],
    presentaciones: [
      { id: 'claritro-250-5', nombre: 'Suspensión oral 250 mg/5 mL (50 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 250, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 100 },
      { id: 'claritro-125-5', nombre: 'Suspensión oral 125 mg/5 mL (25 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 125, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 100 },
      { id: 'claritro-comp-500', nombre: 'Comprimidos 500 mg', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 14 }
    ]
  },
  {
    id: 'eritromicina',
    nombre: 'Eritromicina',
    principioActivo: 'Eritromicina',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Pantomicina', 'Eritrogobens'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'eritro-std',
        nombre: 'Infecciones por grampositivos / tosferina',
        via: 'VO',
        dosisMin: 30,
        dosisMax: 50,
        dosisTipica: 40,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c6',
        frecuenciasPermitidas: ['c6', 'c8', 'c12'],
        maxDia: 2000,
        duracionTipicaDias: 7
      }
    ],
    presentaciones: [
      { id: 'eritro-250-5', nombre: 'Suspensión oral 250 mg/5 mL (50 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 250, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 100 },
      { id: 'eritro-sobres-500', nombre: 'Sobres 500 mg', forma: 'sobre', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 30 }
    ]
  },
  {
    id: 'clindamicina-vo',
    nombre: 'Clindamicina (VO)',
    principioActivo: 'Clindamicina',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Dalacin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'clinda-vo-std',
        nombre: 'Piel/partes blandas / SARM / odontogénica',
        via: 'VO',
        dosisMin: 20,
        dosisMax: 30,
        dosisTipica: 30,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        frecuenciasPermitidas: ['c8', 'c6'],
        maxToma: 450,
        maxDia: 1800,
        duracionTipicaDias: 7
      }
    ],
    presentaciones: [
      { id: 'clinda-caps-150', nombre: 'Cápsulas 150 mg', forma: 'comprimido', via: 'VO', concCantidad: 150, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 24 },
      { id: 'clinda-caps-300', nombre: 'Cápsulas 300 mg', forma: 'comprimido', via: 'VO', concCantidad: 300, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 24 }
    ]
  },
  {
    id: 'cotrimoxazol',
    nombre: 'Cotrimoxazol (TMP/SMX)',
    principioActivo: 'Trimetoprima + sulfametoxazol',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Septrin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Dosis expresada en componente TRIMETOPRIMA (TMP).',
    indicaciones: [
      {
        id: 'cotri-itu',
        nombre: 'ITU / infecciones cutáneas (dosis en TMP)',
        via: 'VO',
        dosisMin: 6,
        dosisMax: 12,
        dosisTipica: 8,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        maxDia: 320,
        duracionTipicaDias: 7,
        edadMinima: '2 meses',
        nota: 'Tope orientativo habitual: 320 mg TMP/día (2 comp. forte/día).'
      }
    ],
    presentaciones: [
      { id: 'cotri-susp-40-5', nombre: 'Suspensión oral 40 mg TMP/5 mL (8 mg/mL TMP)', forma: 'liquido', via: 'VO', concCantidad: 40, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 100, nota: 'Expresado en TMP (40/200 mg por 5 mL).' },
      { id: 'cotri-comp-80', nombre: 'Comprimidos 80/400 mg (80 mg TMP)', forma: 'comprimido', via: 'VO', concCantidad: 80, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'nitrofurantoina',
    nombre: 'Nitrofurantoína',
    principioActivo: 'Nitrofurantoína',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Furantoina'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'nitro-cistitis',
        nombre: 'Cistitis aguda no complicada',
        via: 'VO',
        dosisMin: 5,
        dosisMax: 7,
        dosisTipica: 5,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c6',
        maxToma: 100,
        maxDia: 400,
        duracionTipicaDias: 5,
        edadMinima: '3 meses',
        nota: 'No útil en pielonefritis. Dar con comida.'
      }
    ],
    presentaciones: [
      { id: 'nitro-susp-50-5', nombre: 'Suspensión oral 50 mg/5 mL (10 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 50, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 120 },
      { id: 'nitro-comp-50', nombre: 'Comprimidos 50 mg', forma: 'comprimido', via: 'VO', concCantidad: 50, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 24 }
    ]
  },
  {
    id: 'fosfomicina-calcica',
    nombre: 'Fosfomicina cálcica (VO)',
    principioActivo: 'Fosfomicina cálcica',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Fosfocina'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'fosfo-vo-std',
        nombre: 'Cistitis / infección bacteriana oral',
        via: 'VO',
        dosisMin: 100,
        dosisMax: 200,
        dosisTipica: 100,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        maxDia: 3000,
        duracionTipicaDias: 5
      }
    ],
    presentaciones: [
      { id: 'fosfo-250-5', nombre: 'Suspensión oral 250 mg/5 mL (50 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 250, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 120 }
    ]
  },
  {
    id: 'metronidazol-vo',
    nombre: 'Metronidazol (VO)',
    principioActivo: 'Metronidazol',
    categoria: 'Antibióticos orales',
    aliasComerciales: ['Flagyl'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'metro-anaerobios',
        nombre: 'Anaerobios / colitis / giardiasis',
        via: 'VO',
        dosisMin: 15,
        dosisMax: 30,
        dosisTipica: 30,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        maxToma: 500,
        maxDia: 1500,
        duracionTipicaDias: 7
      }
    ],
    presentaciones: [
      { id: 'metro-susp-125-5', nombre: 'Suspensión oral 125 mg/5 mL (25 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 125, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 120 },
      { id: 'metro-comp-250', nombre: 'Comprimidos 250 mg', forma: 'comprimido', via: 'VO', concCantidad: 250, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 21 }
    ]
  }
];

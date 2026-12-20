import type { Drug } from '../../types/drug';

/**
 * Fármacos digestivos y antieméticos habituales en Pediatría (España).
 * TODOS marcados revisado: false hasta auditoría frente a Pediamécum / CIMA-AEMPS.
 */
export const DIGESTIVO_ANTIEMETICOS: Drug[] = [
  {
    id: 'ondansetron',
    nombre: 'Ondansetrón',
    principioActivo: 'Ondansetrón',
    categoria: 'Digestivo y antieméticos',
    aliasComerciales: ['Zofran', 'Yatrox'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'ondan-vomitos',
        nombre: 'Vómitos en gastroenteritis aguda (VO / SL)',
        via: 'VO',
        dosisMin: 0.15,
        dosisMax: 0.15,
        dosisTipica: 0.15,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 4,
        edadMinima: '6 meses',
        pesoMinimoKg: 8,
        nota: 'Tope orientativo en GEA: 4 mg (hasta 8 mg en adolescentes según protocolo).'
      },
      {
        id: 'ondan-iv',
        nombre: 'Vómitos intensos / antiemesis hospitalaria (IV)',
        via: 'IV',
        dosisMin: 0.1,
        dosisMax: 0.15,
        dosisTipica: 0.15,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c8',
        maxToma: 8,
        maxDia: 24,
        dilucionNota: 'Inyectar IV lento en 2–5 min (o infusión de 15 min).'
      }
    ],
    presentaciones: [
      { id: 'ondan-2-ml', nombre: 'Ampolla 2 mg/mL (4 mg/2 mL o 8 mg/4 mL)', forma: 'liquido', via: 'IV', concCantidad: 2, concUnidad: 'mg', concVolumen: 1 },
      { id: 'ondan-sol-08', nombre: 'Solución oral 4 mg/5 mL (0,8 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 4, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 50 },
      { id: 'ondan-comp-4', nombre: 'Comprimidos bucodispersables 4 mg', forma: 'comprimido', via: 'SL', concCantidad: 4, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 6 }
    ]
  },
  {
    id: 'omeprazol',
    nombre: 'Omeprazol',
    principioActivo: 'Omeprazol',
    categoria: 'Digestivo y antieméticos',
    aliasComerciales: ['Losec', 'Pepticum', 'Mopral'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'omep-erge',
        nombre: 'ERGE / úlcera / protección gástrica',
        via: 'VO',
        dosisMin: 0.7,
        dosisMax: 2,
        dosisTipica: 1,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        frecuenciasPermitidas: ['c24', 'c12'],
        maxDia: 40,
        nota: 'Administrar preferiblemente 30 min antes del desayuno.'
      }
    ],
    presentaciones: [
      { id: 'omep-fm-2', nombre: 'Fórmula magistral suspensión 2 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 2, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 100 },
      { id: 'omep-caps-10', nombre: 'Cápsulas 10 mg', forma: 'comprimido', via: 'VO', concCantidad: 10, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 28 },
      { id: 'omep-caps-20', nombre: 'Cápsulas 20 mg', forma: 'comprimido', via: 'VO', concCantidad: 20, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 28 },
      { id: 'omep-vial-40', nombre: 'Vial IV 40 mg/10 mL (4 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 40, concUnidad: 'mg', concVolumen: 10 }
    ]
  },
  {
    id: 'esomeprazol',
    nombre: 'Esomeprazol',
    principioActivo: 'Esomeprazol',
    categoria: 'Digestivo y antieméticos',
    aliasComerciales: ['Nexium'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'esomep-erge',
        nombre: 'ERGE / esofagitis erosiva',
        via: 'VO',
        dosisMin: 0.5,
        dosisMax: 1,
        dosisTipica: 1,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 40,
        edadMinima: '1 año'
      }
    ],
    presentaciones: [
      { id: 'esomep-sobre-10', nombre: 'Sobres granulado 10 mg', forma: 'sobre', via: 'VO', concCantidad: 10, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 28 },
      { id: 'esomep-vial-40', nombre: 'Vial IV 40 mg/10 mL (4 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 40, concUnidad: 'mg', concVolumen: 10 }
    ]
  },
  {
    id: 'famotidina',
    nombre: 'Famotidina',
    principioActivo: 'Famotidina',
    categoria: 'Digestivo y antieméticos',
    aliasComerciales: ['Pepcid'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'famo-std',
        nombre: 'ERGE / gastritis / urticaria refractaria',
        via: 'VO',
        dosisMin: 0.5,
        dosisMax: 1,
        dosisTipica: 1,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        maxDia: 40
      }
    ],
    presentaciones: [
      { id: 'famo-susp-8', nombre: 'Fórmula magistral suspensión 8 mg/mL (40 mg/5 mL)', forma: 'liquido', via: 'VO', concCantidad: 40, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 50 },
      { id: 'famo-comp-20', nombre: 'Comprimidos 20 mg', forma: 'comprimido', via: 'VO', concCantidad: 20, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 28 }
    ]
  },
  {
    id: 'racecadotrilo',
    nombre: 'Racecadotrilo',
    principioActivo: 'Racecadotrilo',
    categoria: 'Digestivo y antieméticos',
    aliasComerciales: ['Tiorfan'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Coadyuvante en diarrea aguda acuosa (no sustituye la rehidratación oral).',
    indicaciones: [
      {
        id: 'race-gea',
        nombre: 'Gastroenteritis aguda acuosa',
        via: 'VO',
        dosisMin: 1.5,
        dosisMax: 1.5,
        dosisTipica: 1.5,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c8',
        maxToma: 100,
        maxDia: 300,
        edadMinima: '3 meses',
        duracionTipicaDias: 5
      }
    ],
    presentaciones: [
      { id: 'race-sobre-10', nombre: 'Sobres lactantes 10 mg', forma: 'sobre', via: 'VO', concCantidad: 10, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 18 },
      { id: 'race-sobre-30', nombre: 'Sobres niños 30 mg', forma: 'sobre', via: 'VO', concCantidad: 30, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 18 }
    ]
  },
  {
    id: 'macrogol-3350',
    nombre: 'Macrogol 3350 (PEG)',
    principioActivo: 'Macrogol 3350',
    categoria: 'Digestivo y antieméticos',
    aliasComerciales: ['Movicol', 'Casenlax', 'Molaxole'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'En gramos (1.000 mg = 1 g). Ajustar según consistencia de deposiciones.',
    indicaciones: [
      {
        id: 'peg-mant',
        nombre: 'Estreñimiento funcional (mantenimiento)',
        via: 'VO',
        dosisMin: 400,
        dosisMax: 800,
        dosisTipica: 500,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        frecuenciasPermitidas: ['c24', 'c12'],
        maxDia: 20000,
        edadMinima: '6 meses',
        nota: '0,4–0,8 g/kg/día (400–800 mg/kg/día).'
      },
      {
        id: 'peg-desimp',
        nombre: 'Desimpactación fecal',
        via: 'VO',
        dosisMin: 1000,
        dosisMax: 1500,
        dosisTipica: 1200,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 30000,
        duracionTipicaDias: 3,
        nota: '1–1,5 g/kg/día durante 3–6 días.'
      }
    ],
    presentaciones: [
      { id: 'peg-sobre-4g', nombre: 'Sobres 4 g (Casenlax pediátrico)', forma: 'sobre', via: 'VO', concCantidad: 4, concUnidad: 'g', fraccionable: 1, tamanoEnvase: 20 },
      { id: 'peg-sobre-69g', nombre: 'Sobres 6,9 g (Movicol pediátrico)', forma: 'sobre', via: 'VO', concCantidad: 6.9, concUnidad: 'g', fraccionable: 1, tamanoEnvase: 30 },
      { id: 'peg-sobre-10g', nombre: 'Sobres 10 g', forma: 'sobre', via: 'VO', concCantidad: 10, concUnidad: 'g', fraccionable: 1, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'lactulosa',
    nombre: 'Lactulosa',
    principioActivo: 'Lactulosa',
    categoria: 'Digestivo y antieméticos',
    aliasComerciales: ['Duphalac'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: '670 mg/mL (3,35 g / 5 mL). Expresado en mg/kg/día (1 mL ≈ 0,67 g).',
    indicaciones: [
      {
        id: 'lactu-estren',
        nombre: 'Estreñimiento funcional (< 1 año / alternativa PEG)',
        via: 'VO',
        dosisMin: 670,
        dosisMax: 2000,
        dosisTipica: 1000,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        frecuenciasPermitidas: ['c24', 'c12'],
        maxDia: 20000,
        nota: 'Equivale aprox. a 1–3 mL/kg/día.'
      }
    ],
    presentaciones: [
      { id: 'lactu-sol-670', nombre: 'Solución oral 667 mg/mL (10 g/15 mL)', forma: 'liquido', via: 'VO', concCantidad: 667, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 200 }
    ]
  },
  {
    id: 'acido-ursodesoxicolico',
    nombre: 'Ácido ursodesoxicólico',
    principioActivo: 'Ácido ursodesoxicólico',
    categoria: 'Digestivo y antieméticos',
    aliasComerciales: ['Ursochol', 'Ursobilane'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'audc-colestasis',
        nombre: 'Colestasis / hepatopatía crónica',
        via: 'VO',
        dosisMin: 15,
        dosisMax: 20,
        dosisTipica: 15,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c12',
        maxDia: 900
      }
    ],
    presentaciones: [
      { id: 'audc-susp-250-5', nombre: 'Suspensión oral 250 mg/5 mL (50 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 250, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 250 },
      { id: 'audc-caps-300', nombre: 'Cápsulas 300 mg', forma: 'comprimido', via: 'VO', concCantidad: 300, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 60 }
    ]
  },
  {
    id: 'butilescopolamina',
    nombre: 'Butilescopolamina',
    principioActivo: 'Butilescopolamina bromuro',
    categoria: 'Digestivo y antieméticos',
    aliasComerciales: ['Buscapina'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'busc-espasmo',
        nombre: 'Espasmo gastrointestinal / cólico biliar (> 6 años)',
        via: 'IV',
        dosisMin: 0.3,
        dosisMax: 0.6,
        dosisTipica: 0.3,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c8',
        maxToma: 20,
        maxDia: 60,
        edadMinima: '6 años',
        dilucionNota: 'Inyectar IV lento en 2–5 min.'
      }
    ],
    presentaciones: [
      { id: 'busc-amp-20', nombre: 'Ampolla 20 mg/mL', forma: 'liquido', via: 'IV', concCantidad: 20, concUnidad: 'mg', concVolumen: 1 },
      { id: 'busc-comp-10', nombre: 'Comprimidos 10 mg', forma: 'comprimido', via: 'VO', concCantidad: 10, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 60 }
    ]
  },
  {
    id: 'dimenhidrinato',
    nombre: 'Dimenhidrinato',
    principioActivo: 'Dimenhidrinato',
    categoria: 'Digestivo y antieméticos',
    aliasComerciales: ['Biodramina'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'dimen-cinetosis',
        nombre: 'Cinetosis / vértigo',
        via: 'VO',
        dosisMin: 1,
        dosisMax: 1.5,
        dosisTipica: 1.25,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c6',
        maxToma: 50,
        maxDia: 150,
        edadMinima: '2 años'
      }
    ],
    presentaciones: [
      { id: 'dimen-sol-12-5', nombre: 'Solución oral 12,5 mg/4 mL (~3,125 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 12.5, concUnidad: 'mg', concVolumen: 4, tamanoEnvase: 60 },
      { id: 'dimen-comp-50', nombre: 'Comprimidos 50 mg', forma: 'comprimido', via: 'VO', concCantidad: 50, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 12 }
    ]
  }
];

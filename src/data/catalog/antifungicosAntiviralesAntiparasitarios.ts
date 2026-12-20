import type { Drug } from '../../types/drug';

/**
 * Antifúngicos, antivirales y antiparasitarios habituales en Pediatría (España).
 * TODOS marcados revisado: false hasta auditoría frente a Pediamécum / CIMA-AEMPS.
 */
export const ANTIFUNGICOS_ANTIVIRALES_ANTIPARASITARIOS: Drug[] = [
  {
    id: 'fluconazol',
    nombre: 'Fluconazol',
    principioActivo: 'Fluconazol',
    categoria: 'Antifúngicos, antivirales y antiparasitarios',
    aliasComerciales: ['Diflucan', 'Loitin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'fluco-mucosa',
        nombre: 'Candidiasis mucosa / sistémica leve',
        via: 'VO',
        dosisMin: 3,
        dosisMax: 6,
        dosisTipica: 6,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 400
      },
      {
        id: 'fluco-invasiva',
        nombre: 'Candidiasis invasiva (IV/VO)',
        via: 'IV',
        dosisMin: 6,
        dosisMax: 12,
        dosisTipica: 12,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 800,
        dilucionNota: 'Infusión IV a ≤ 10 mL/min (2 mg/mL).'
      }
    ],
    presentaciones: [
      { id: 'fluco-susp-10', nombre: 'Suspensión oral 50 mg/5 mL (10 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 50, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 35 },
      { id: 'fluco-susp-40', nombre: 'Suspensión oral 200 mg/5 mL (40 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 200, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 35 },
      { id: 'fluco-iv-2', nombre: 'Vial IV 2 mg/mL', forma: 'liquido', via: 'IV', concCantidad: 2, concUnidad: 'mg', concVolumen: 1 }
    ]
  },
  {
    id: 'nistatina',
    nombre: 'Nistatina',
    principioActivo: 'Nistatina',
    categoria: 'Antifúngicos, antivirales y antiparasitarios',
    aliasComerciales: ['Mycostatin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'En muguet oral la dosis habitual se expresa en UI (100.000 UI/mL).',
    indicaciones: [
      {
        id: 'nista-muguet',
        nombre: 'Muguet oral (candidiasis orofaríngea)',
        via: 'VO',
        dosisMin: 100000,
        dosisMax: 100000,
        dosisTipica: 100000,
        unidadDosis: 'UI',
        base: 'toma',
        frecuenciaDefault: 'c6',
        maxToma: 500000,
        duracionTipicaDias: 7,
        nota: 'Habitual dosis fija por edad (lactantes: 1–2 mL c/6 h; niños: 4–6 mL c/6 h); revise antes de prescribir.'
      }
    ],
    presentaciones: [
      { id: 'nista-susp-100k', nombre: 'Suspensión oral 100.000 UI/mL', forma: 'liquido', via: 'VO', concCantidad: 100000, concUnidad: 'UI', concVolumen: 1, tamanoEnvase: 60 }
    ]
  },
  {
    id: 'voriconazol',
    nombre: 'Voriconazol',
    principioActivo: 'Voriconazol',
    categoria: 'Antifúngicos, antivirales y antiparasitarios',
    altoRiesgo: true,
    aliasComerciales: ['Vfend'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Múltiples interacciones farmacológicas; monitorizar niveles plasmáticos y función hepática.',
    indicaciones: [
      {
        id: 'vori-mant',
        nombre: 'Aspergilosis invasiva (mantenimiento 2–12 años)',
        via: 'IV',
        dosisMin: 7,
        dosisMax: 8,
        dosisTipica: 8,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c12',
        maxToma: 350,
        dilucionNota: 'Infusión IV en 1–2 h (máx. 3 mg/kg/h).'
      }
    ],
    presentaciones: [
      { id: 'vori-vial-10', nombre: 'Vial IV reconstituido 200 mg/20 mL (10 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 200, concUnidad: 'mg', concVolumen: 20 },
      { id: 'vori-susp-40', nombre: 'Suspensión oral 40 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 40, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 75 }
    ]
  },
  {
    id: 'anfotericina-b-liposomal',
    nombre: 'Anfotericina B liposomal (IV)',
    principioActivo: 'Anfotericina B liposomal',
    categoria: 'Antifúngicos, antivirales y antiparasitarios',
    altoRiesgo: true,
    aliasComerciales: ['AmBisome'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE ALTO RIESGO (ISMP). No confundir con anfotericina B desoxicolato. Diluir SOLO en SG 5 %.',
    indicaciones: [
      {
        id: 'anfo-std',
        nombre: 'Infección fúngica invasiva / neutropenia febril',
        via: 'IV',
        dosisMin: 3,
        dosisMax: 5,
        dosisTipica: 3,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 400,
        dilucionNota: 'Diluir en SG 5 % (1–2 mg/mL) y perfundir en 60–120 min.'
      }
    ],
    presentaciones: [
      { id: 'anfo-vial-4', nombre: 'Vial reconstituido 50 mg/12,5 mL (4 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 50, concUnidad: 'mg', concVolumen: 12.5 }
    ]
  },
  {
    id: 'aciclovir',
    nombre: 'Aciclovir',
    principioActivo: 'Aciclovir',
    categoria: 'Antifúngicos, antivirales y antiparasitarios',
    aliasComerciales: ['Zovirax'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'aciclo-vo',
        nombre: 'Varicela / herpes simple (VO)',
        via: 'VO',
        dosisMin: 20,
        dosisMax: 20,
        dosisTipica: 20,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c6',
        maxToma: 800,
        duracionTipicaDias: 5
      },
      {
        id: 'aciclo-iv',
        nombre: 'Encefalitis herpética / herpes neonatal (IV)',
        via: 'IV',
        dosisMin: 10,
        dosisMax: 20,
        dosisTipica: 20,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c8',
        maxToma: 800,
        dilucionNota: 'Infundir IV en 60 min (mantener hidratación adecuada).'
      }
    ],
    presentaciones: [
      { id: 'aciclo-susp-400-5', nombre: 'Suspensión oral 400 mg/5 mL (80 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 400, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 100 },
      { id: 'aciclo-vial-250-10', nombre: 'Vial IV 250 mg/10 mL (25 mg/mL)', forma: 'liquido', via: 'IV', concCantidad: 250, concUnidad: 'mg', concVolumen: 10 },
      { id: 'aciclo-comp-200', nombre: 'Comprimidos 200 mg', forma: 'comprimido', via: 'VO', concCantidad: 200, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 25 }
    ]
  },
  {
    id: 'oseltamivir',
    nombre: 'Oseltamivir',
    principioActivo: 'Oseltamivir',
    categoria: 'Antifúngicos, antivirales y antiparasitarios',
    aliasComerciales: ['Tamiflu'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'osel-gripe',
        nombre: 'Tratamiento gripe (lactantes < 1 año / referencia)',
        via: 'VO',
        dosisMin: 2,
        dosisMax: 3,
        dosisTipica: 3,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c12',
        maxToma: 75,
        maxDia: 150,
        duracionTipicaDias: 5,
        nota: 'En ≥ 1 año se pauta por tramos de peso (30/45/60/75 mg c/12 h).'
      }
    ],
    presentaciones: [
      { id: 'osel-susp-6', nombre: 'Suspensión oral 6 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 6, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 65 }
    ]
  },
  {
    id: 'valaciclovir',
    nombre: 'Valaciclovir',
    principioActivo: 'Valaciclovir',
    categoria: 'Antifúngicos, antivirales y antiparasitarios',
    aliasComerciales: ['Valtrex'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'valaci-std',
        nombre: 'Varicela / herpes simple (> 2 años)',
        via: 'VO',
        dosisMin: 20,
        dosisMax: 20,
        dosisTipica: 20,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c8',
        maxToma: 1000,
        maxDia: 3000,
        edadMinima: '2 años',
        duracionTipicaDias: 5
      }
    ],
    presentaciones: [
      { id: 'valaci-comp-500', nombre: 'Comprimidos 500 mg', forma: 'comprimido', via: 'VO', concCantidad: 500, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 42 }
    ]
  },
  {
    id: 'mebendazol',
    nombre: 'Mebendazol',
    principioActivo: 'Mebendazol',
    categoria: 'Antifúngicos, antivirales y antiparasitarios',
    aliasComerciales: ['Lomper'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'En oxiuros (Enterobius) la dosis habitual es fija: 100 mg dosis única (repetir a las 2 semanas).',
    indicaciones: [
      {
        id: 'mebe-oxiuros',
        nombre: 'Oxiuriasis / helmintiasis (referencia)',
        via: 'VO',
        dosisMin: 10,
        dosisMax: 10,
        dosisTipica: 10,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 100,
        edadMinima: '2 años',
        nota: 'Ajustar al tope fijo de 100 mg VO (repetir en 14 días).'
      }
    ],
    presentaciones: [
      { id: 'mebe-susp-20', nombre: 'Suspensión oral 100 mg/5 mL (20 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 100, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 30 },
      { id: 'mebe-comp-100', nombre: 'Comprimidos 100 mg', forma: 'comprimido', via: 'VO', concCantidad: 100, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 6 }
    ]
  },
  {
    id: 'albendazol',
    nombre: 'Albendazol',
    principioActivo: 'Albendazol',
    categoria: 'Antifúngicos, antivirales y antiparasitarios',
    aliasComerciales: ['Eskazole'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'alben-std',
        nombre: 'Helmintiasis / giardiasis (según indicación)',
        via: 'VO',
        dosisMin: 10,
        dosisMax: 15,
        dosisTipica: 15,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 400,
        edadMinima: '1 año',
        duracionTipicaDias: 5
      }
    ],
    presentaciones: [
      { id: 'alben-comp-400', nombre: 'Comprimidos 400 mg', forma: 'comprimido', via: 'VO', concCantidad: 400, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 60 }
    ]
  },
  {
    id: 'pirantel',
    nombre: 'Pamoato de pirantel',
    principioActivo: 'Pirantel',
    categoria: 'Antifúngicos, antivirales y antiparasitarios',
    aliasComerciales: ['Trilombrin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'pira-oxiuros',
        nombre: 'Oxiuros / áscaris',
        via: 'VO',
        dosisMin: 11,
        dosisMax: 11,
        dosisTipica: 11,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 1000,
        edadMinima: '6 meses',
        nota: 'Dosis única (repetir a las 2 semanas en oxiuros).'
      }
    ],
    presentaciones: [
      { id: 'pira-susp-250-5', nombre: 'Suspensión oral 250 mg/5 mL (50 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 250, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 30 },
      { id: 'pira-comp-250', nombre: 'Comprimidos masticables 250 mg', forma: 'comprimido', via: 'VO', concCantidad: 250, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 6 }
    ]
  },
  {
    id: 'ivermectina',
    nombre: 'Ivermectina',
    principioActivo: 'Ivermectina',
    categoria: 'Antifúngicos, antivirales y antiparasitarios',
    aliasComerciales: ['Stromectol'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'iver-sarna',
        nombre: 'Escabiosis / estrongiloidiasis (≥ 15 kg)',
        via: 'VO',
        dosisMin: 200,
        dosisMax: 200,
        dosisTipica: 200,
        unidadDosis: 'mcg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 18000,
        pesoMinimoKg: 15,
        nota: '200 mcg/kg en dosis única (repetir a los 7–14 días en sarna).'
      }
    ],
    presentaciones: [
      { id: 'iver-comp-3mg', nombre: 'Comprimidos 3 mg (3.000 mcg)', forma: 'comprimido', via: 'VO', concCantidad: 3, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 4 }
    ]
  }
];

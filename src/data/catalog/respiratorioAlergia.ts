import type { Drug } from '../../types/drug';

/**
 * Fármacos respiratorios y antihistamínicos habituales en Pediatría (España).
 * TODOS marcados revisado: false hasta auditoría frente a Pediamécum / CIMA-AEMPS.
 */
export const RESPIRATORIO_ALERGIA: Drug[] = [
  {
    id: 'salbutamol-neb',
    nombre: 'Salbutamol (nebulización)',
    principioActivo: 'Salbutamol',
    categoria: 'Respiratorio y alergia',
    aliasComerciales: ['Ventolin', 'Buto-Air'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'En crisis leves-moderadas se prefiere inhalador presurizado con cámara espaciadora.',
    indicaciones: [
      {
        id: 'salbu-neb-std',
        nombre: 'Broncoespasmo moderado-grave',
        via: 'Neb',
        dosisMin: 0.15,
        dosisMax: 0.15,
        dosisTipica: 0.15,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 5,
        nota: 'Rango orientativo habitual: 2,5 mg en < 20 kg y 5 mg en ≥ 20 kg (completar con SF 0,9 % hasta 4 mL).'
      }
    ],
    presentaciones: [
      { id: 'salbu-sol-5', nombre: 'Solución para nebulización 5 mg/mL (0,5 %)', forma: 'liquido', via: 'Neb', concCantidad: 5, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 10 },
      { id: 'salbu-amp-25', nombre: 'Ampolla monodosis 2,5 mg/2,5 mL (1 mg/mL)', forma: 'liquido', via: 'Neb', concCantidad: 2.5, concUnidad: 'mg', concVolumen: 2.5 }
    ]
  },
  {
    id: 'ipratropio-neb',
    nombre: 'Bromuro de ipratropio (nebulización)',
    principioActivo: 'Bromuro de ipratropio',
    categoria: 'Respiratorio y alergia',
    aliasComerciales: ['Atrovent'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'ipra-crisis',
        nombre: 'Crisis asmática moderada-grave (coadyuvante)',
        via: 'Neb',
        dosisMin: 250,
        dosisMax: 500,
        dosisTipica: 250,
        unidadDosis: 'mcg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 500,
        nota: 'Pauta habitual por peso: 250 mcg (< 20 kg) o 500 mcg (≥ 20 kg). Comprobar con ficha técnica (dosis no estrictamente por kg).'
      }
    ],
    presentaciones: [
      { id: 'ipra-vial-250', nombre: 'Vial nebulización 250 mcg/2 mL (125 mcg/mL)', forma: 'liquido', via: 'Neb', concCantidad: 250, concUnidad: 'mcg', concVolumen: 2 },
      { id: 'ipra-vial-500', nombre: 'Vial nebulización 500 mcg/2 mL (250 mcg/mL)', forma: 'liquido', via: 'Neb', concCantidad: 500, concUnidad: 'mcg', concVolumen: 2 }
    ]
  },
  {
    id: 'adrenalina-im',
    nombre: 'Adrenalina (IM / IV RCP)',
    principioActivo: 'Epinefrina',
    categoria: 'Respiratorio y alergia',
    altoRiesgo: true,
    aliasComerciales: ['Altellus', 'Jext', 'Emerade'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE ALTO RIESGO (ISMP). Verificar SIEMPRE dilución: 1:1.000 (1 mg/mL) para IM vs 1:10.000 (0,1 mg/mL) para IV en RCP.',
    indicaciones: [
      {
        id: 'adre-anafilaxia',
        nombre: 'Anafilaxia (IM, concentración 1:1.000)',
        via: 'IM',
        dosisMin: 0.01,
        dosisMax: 0.01,
        dosisTipica: 0.01,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 0.5,
        nota: 'Administrar en cara anterolateral del muslo; puede repetirse c/5–15 min si precisa.'
      },
      {
        id: 'adre-rcp',
        nombre: 'Parada cardiorrespiratoria (IV/IO, 1:10.000)',
        via: 'IV',
        dosisMin: 0.01,
        dosisMax: 0.01,
        dosisTipica: 0.01,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 1,
        dilucionNota: 'Usar dilución 1:10.000 (0,1 mg/mL = 0,1 mL/kg) seguida de lavado con SF 0,9 %.'
      }
    ],
    presentaciones: [
      { id: 'adre-1-1000', nombre: 'Ampolla 1 mg/mL (1:1.000 — solo IM)', forma: 'liquido', via: 'IM', concCantidad: 1, concUnidad: 'mg', concVolumen: 1 },
      { id: 'adre-1-10000', nombre: 'Dilución 0,1 mg/mL (1:10.000 — IV/IO RCP)', forma: 'liquido', via: 'IV', concCantidad: 0.1, concUnidad: 'mg', concVolumen: 1 }
    ]
  },
  {
    id: 'adrenalina-neb',
    nombre: 'Adrenalina (nebulización crup)',
    principioActivo: 'Epinefrina',
    categoria: 'Respiratorio y alergia',
    altoRiesgo: true,
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'FÁRMACO DE ALTO RIESGO (ISMP). Mantener en observación 2–4 h por posible efecto rebote.',
    indicaciones: [
      {
        id: 'adre-crup',
        nombre: 'Laringitis aguda moderada-grave (crup)',
        via: 'Neb',
        dosisMin: 0.5,
        dosisMax: 0.5,
        dosisTipica: 0.5,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'unica',
        maxToma: 5,
        nota: 'Equivale a 0,5 mL/kg de adrenalina 1:1.000 (máx. 5 mL = 5 mg).'
      }
    ],
    presentaciones: [
      { id: 'adre-neb-1000', nombre: 'Ampolla 1 mg/mL (1:1.000)', forma: 'liquido', via: 'Neb', concCantidad: 1, concUnidad: 'mg', concVolumen: 1 }
    ]
  },
  {
    id: 'cetirizina',
    nombre: 'Cetirizina',
    principioActivo: 'Cetirizina',
    categoria: 'Respiratorio y alergia',
    aliasComerciales: ['Zyrtec', 'Alerlisin'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'ceti-urticaria',
        nombre: 'Urticaria / rinitis alérgica',
        via: 'VO',
        dosisMin: 0.25,
        dosisMax: 0.25,
        dosisTipica: 0.25,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        frecuenciasPermitidas: ['c24', 'c12'],
        maxDia: 10,
        edadMinima: '6 meses',
        nota: 'En ficha técnica suele ajustarse también por franja de edad (2–6 años: 2,5 mg c/12 h).'
      }
    ],
    presentaciones: [
      { id: 'ceti-1-ml', nombre: 'Solución oral 1 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 1, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 200 },
      { id: 'ceti-10-gotas', nombre: 'Gotas orales 10 mg/mL (20 gotas/mL)', forma: 'gotas', via: 'VO', concCantidad: 10, concUnidad: 'mg', concVolumen: 1, gotasPorMl: 20, tamanoEnvase: 20 },
      { id: 'ceti-comp-10', nombre: 'Comprimidos 10 mg', forma: 'comprimido', via: 'VO', concCantidad: 10, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'desloratadina',
    nombre: 'Desloratadina',
    principioActivo: 'Desloratadina',
    categoria: 'Respiratorio y alergia',
    aliasComerciales: ['Aerius', 'Azomyr'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'deslo-std',
        nombre: 'Rinitis alérgica / urticaria',
        via: 'VO',
        dosisMin: 0.1,
        dosisMax: 0.15,
        dosisTipica: 0.1,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 5,
        edadMinima: '1 año',
        nota: 'Pauta habitual por edad: 1–5 años 1,25 mg/d; 6–11 años 2,5 mg/d; ≥ 12 años 5 mg/d.'
      }
    ],
    presentaciones: [
      { id: 'deslo-05-ml', nombre: 'Solución oral 0,5 mg/mL (2,5 mg/5 mL)', forma: 'liquido', via: 'VO', concCantidad: 0.5, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 120 }
    ]
  },
  {
    id: 'loratadina',
    nombre: 'Loratadina',
    principioActivo: 'Loratadina',
    categoria: 'Respiratorio y alergia',
    aliasComerciales: ['Clarityne'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'lorat-std',
        nombre: 'Rinitis alérgica / urticaria',
        via: 'VO',
        dosisMin: 0.2,
        dosisMax: 0.2,
        dosisTipica: 0.2,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 10,
        edadMinima: '2 años',
        nota: 'Habitual: < 30 kg 5 mg/día; ≥ 30 kg 10 mg/día.'
      }
    ],
    presentaciones: [
      { id: 'lorat-1-ml', nombre: 'Jarabe 1 mg/mL (5 mg/5 mL)', forma: 'liquido', via: 'VO', concCantidad: 1, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 120 },
      { id: 'lorat-comp-10', nombre: 'Comprimidos 10 mg', forma: 'comprimido', via: 'VO', concCantidad: 10, concUnidad: 'mg', fraccionable: 0.5, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'bilastina',
    nombre: 'Bilastina',
    principioActivo: 'Bilastina',
    categoria: 'Respiratorio y alergia',
    aliasComerciales: ['Bilaxten', 'Ibis', 'Obalix'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'bilas-std',
        nombre: 'Rinitis alérgica / urticaria (6–11 años, ≥ 20 kg)',
        via: 'VO',
        dosisMin: 0.3,
        dosisMax: 0.5,
        dosisTipica: 0.4,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c24',
        maxDia: 20,
        edadMinima: '6 años',
        pesoMinimoKg: 20,
        nota: 'Dosis fija en ficha técnica: 10 mg/día (6–11 años) y 20 mg/día (≥ 12 años) en ayunas.'
      }
    ],
    presentaciones: [
      { id: 'bilas-25-ml', nombre: 'Solución oral 2,5 mg/mL', forma: 'liquido', via: 'VO', concCantidad: 2.5, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 120 },
      { id: 'bilas-comp-10', nombre: 'Comprimidos bucodispersables 10 mg', forma: 'comprimido', via: 'VO', concCantidad: 10, concUnidad: 'mg', fraccionable: 1, tamanoEnvase: 20 }
    ]
  },
  {
    id: 'hidroxicina',
    nombre: 'Hidroxicina',
    principioActivo: 'Hidroxicina',
    categoria: 'Respiratorio y alergia',
    aliasComerciales: ['Atarax'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    notasGenerales: 'Riesgo de prolongación QT (alerta AEMPS): usar la menor dosis eficaz y respetar topes.',
    indicaciones: [
      {
        id: 'hidrox-prurito',
        nombre: 'Prurito / urticaria aguda',
        via: 'VO',
        dosisMin: 1,
        dosisMax: 2,
        dosisTipica: 1,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        frecuenciasPermitidas: ['c8', 'c12', 'c6'],
        maxDia: 50,
        maxDiaPorKg: 2,
        edadMinima: '1 año',
        nota: 'Tope AEMPS en < 40 kg: 2 mg/kg/día; ≥ 40 kg: 100 mg/día.'
      }
    ],
    presentaciones: [
      { id: 'hidrox-2-ml', nombre: 'Jarabe 2 mg/mL (10 mg/5 mL)', forma: 'liquido', via: 'VO', concCantidad: 2, concUnidad: 'mg', concVolumen: 1, tamanoEnvase: 125 }
    ]
  },
  {
    id: 'dexclorfeniramina',
    nombre: 'Dexclorfeniramina',
    principioActivo: 'Dexclorfeniramina',
    categoria: 'Respiratorio y alergia',
    aliasComerciales: ['Polaramine'],
    revisado: false,
    fuente: 'Orientativo — verificar en CIMA-AEMPS / Pediamécum',
    indicaciones: [
      {
        id: 'dexclor-iv',
        nombre: 'Reacción alérgica aguda / urticaria (IV/IM)',
        via: 'IV',
        dosisMin: 0.15,
        dosisMax: 0.3,
        dosisTipica: 0.15,
        unidadDosis: 'mg',
        base: 'toma',
        frecuenciaDefault: 'c8',
        maxToma: 5,
        maxDia: 15,
        dilucionNota: 'Inyectar IV lento en 1 min.'
      },
      {
        id: 'dexclor-vo',
        nombre: 'Urticaria / prurito (VO)',
        via: 'VO',
        dosisMin: 0.15,
        dosisMax: 0.3,
        dosisTipica: 0.15,
        unidadDosis: 'mg',
        base: 'dia',
        frecuenciaDefault: 'c8',
        maxDia: 6,
        edadMinima: '2 años'
      }
    ],
    presentaciones: [
      { id: 'dexclor-amp-5', nombre: 'Ampolla 5 mg/mL (IV/IM)', forma: 'liquido', via: 'IV', concCantidad: 5, concUnidad: 'mg', concVolumen: 1 },
      { id: 'dexclor-jar-04', nombre: 'Jarabe 2 mg/5 mL (0,4 mg/mL)', forma: 'liquido', via: 'VO', concCantidad: 2, concUnidad: 'mg', concVolumen: 5, tamanoEnvase: 60 }
    ]
  }
];

import { describe, expect, it } from 'vitest';
import {
  calcular,
  calcularInverso,
  describirConcentracion,
  fmtSolido,
  parseDecimal,
  redondear,
  seleccionarJeringa
} from './index';

describe('Motor base — casos obligatorios del README original', () => {
  it('Caso 1: Amoxicilina 18 kg · 80 mg/kg/DÍA · 250 mg/5 mL · c/8 h', () => {
    const res = calcular({
      farmaco: 'Amoxicilina',
      peso: '18',
      dosis: '80',
      unidadDosis: 'mg',
      base: 'dia',
      concCantidad: '250',
      concUnidad: 'mg',
      concVolumen: '5',
      frecuencia: 'c8',
      paso: 'auto'
    });
    expect(res.estado).toBe('ok');
    expect(res.r!.conc.porMl).toBe(50);
    expect(res.r!.dosisDia).toBe(1440);
    expect(res.r!.dosisToma).toBe(480);
    expect(res.r!.volDia).toBe(28.8);
    expect(res.r!.volToma).toBe(9.6);
    expect(res.r!.red.paso).toBe(0.5);
    expect(res.r!.red.volToma).toBe(9.5);
    expect(res.r!.red.realToma).toBe(475);
    expect(redondear(res.r!.red.realKgDia!, 1)).toBe(79.2);
    expect(redondear(res.r!.red.realKgToma!, 1)).toBe(26.4);
    expect(redondear(res.r!.red.desv!, 1)).toBe(-1);
    expect(res.resumen).toBe(
      'Amoxicilina: 80 mg/kg/día × 18 kg = 1.440 mg/día → 480 mg c/8 h. Presentación 250 mg/5 mL (50 mg/mL).\n' +
        'Volumen: 9,6 mL c/8 h (28,8 mL/día). Redondeado (jeringa 0,5 mL): 9,5 mL c/8 h = 475 mg/toma (79,2 mg/kg/día; desviación -1 %).'
    );
  });

  it('Caso 2: 12 kg · 10 mg/kg/TOMA · 200 mg/5 mL · c/8 h', () => {
    const res = calcular({
      peso: '12',
      dosis: '10',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '200',
      concUnidad: 'mg',
      concVolumen: '5',
      frecuencia: 'c8'
    });
    expect(res.estado).toBe('ok');
    expect(res.r!.conc.porMl).toBe(40);
    expect(res.r!.dosisToma).toBe(120);
    expect(res.r!.volToma).toBe(3);
    expect(res.r!.dosisDia).toBe(360);
    expect(res.r!.volDia).toBe(9);
    expect(res.r!.red.paso).toBe(0.1);
    expect(res.r!.red.volToma).toBe(3);
    expect(res.r!.red.desv).toBe(0);
    expect(res.r!.porKgDia).toBe(30);
    // Sin ceros finales en texto copiado (ISMP): "3 mL"
    expect(res.resumen).toContain('Volumen: 3 mL c/8 h (9 mL/día).');
  });

  it('Caso 3: 8,5 kg · 0,15 mg/kg/TOMA · 1 mg/1 mL · Dosis única', () => {
    const res = calcular({
      peso: '8,5',
      dosis: '0,15',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '1',
      concUnidad: 'mg',
      concVolumen: '1',
      frecuencia: 'unica'
    });
    expect(res.estado).toBe('ok');
    expect(res.r!.dosisToma).toBe(1.275);
    expect(res.r!.volToma).toBe(1.275);
    expect(redondear(res.r!.volToma, 2)).toBe(1.28);
    expect(res.r!.red.paso).toBe(0.1);
    expect(res.r!.red.volToma).toBe(1.3);
    expect(res.r!.red.realToma).toBe(1.3);
    expect(redondear(res.r!.red.realKgToma!, 3)).toBe(0.153);
    expect(redondear(res.r!.red.desv!, 1)).toBe(2);
  });

  it('Caso 4: 35 kg · 80 mg/kg/DÍA · 250 mg/5 mL · c/8 h · tope diario 1500 mg/día', () => {
    const res = calcular({
      peso: '35',
      dosis: '80',
      unidadDosis: 'mg',
      base: 'dia',
      concCantidad: '250',
      concUnidad: 'mg',
      concVolumen: '5',
      frecuencia: 'c8',
      maxDia: '1500'
    });
    expect(res.estado).toBe('ok');
    expect(res.r!.dosisDia).toBe(2800);
    expect(res.r!.topes.dia!.supera).toBe(true);
    expect(res.r!.topes.dia!.exceso).toBe(1300);
    expect(redondear(res.r!.topes.dia!.excesoPct!, 1)).toBe(86.7);
    expect(res.r!.topes.dia!.volDia).toBe(30);
    expect(res.r!.topes.dia!.volToma).toBe(10);
    expect(res.r!.topes.dia!.tomaMax).toBe(500);
    expect(redondear(res.r!.volToma, 2)).toBe(18.67);
    expect(res.avisos.some((a) => a.msg.includes('supera 15 mL'))).toBe(true);
    expect(res.resumen).toBe(
      'Dosis: 80 mg/kg/día × 35 kg = 2.800 mg/día → 933,3 mg c/8 h. Presentación 250 mg/5 mL (50 mg/mL).\n' +
        'Volumen: 18,67 mL c/8 h (56 mL/día). Redondeado (jeringa 0,5 mL): 18,5 mL c/8 h = 925 mg/toma (79,3 mg/kg/día; desviación -0,9 %).\n' +
        'ATENCIÓN: la dosis diaria (2.800 mg/día) supera el tope diario introducido (1.500 mg/día); volumen al tope: 30 mL/día (10 mL c/8 h).'
    );
  });
});

describe('Motor base — validación, seguridad y casos límite', () => {
  it('Rechaza peso 0 o negativo', () => {
    for (const p of ['0', '-3']) {
      const res = calcular({
        peso: p,
        dosis: '10',
        unidadDosis: 'mg',
        base: 'toma',
        concCantidad: '100',
        concUnidad: 'mg',
        concVolumen: '5',
        frecuencia: 'c8'
      });
      expect(res.estado).toBe('error');
      expect(res.campos.peso.error).toContain('mayor que 0');
    }
  });

  it('Avisa sin bloquear para peso < 1 kg, > 50 kg y > 150 kg', () => {
    const r1 = calcular({
      peso: '0,7',
      dosis: '10',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '100',
      concUnidad: 'mg',
      concVolumen: '5',
      frecuencia: 'c8'
    });
    expect(r1.estado).toBe('ok');
    expect(r1.campos.peso.aviso).toBeTruthy();

    const r2 = calcular({
      peso: '60',
      dosis: '10',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '100',
      concUnidad: 'mg',
      concVolumen: '5',
      frecuencia: 'c8'
    });
    expect(r2.estado).toBe('ok');
    expect(r2.campos.peso.aviso).toBeTruthy();

    const r3 = calcular({
      peso: '3200',
      dosis: '10',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '100',
      concUnidad: 'mg',
      concVolumen: '5',
      frecuencia: 'c8'
    });
    expect(r3.estado).toBe('ok');
    expect(r3.avisos.some((a) => a.nivel === 'alto' && a.msg.includes('gramos'))).toBe(true);
  });

  it('Soporta peso en gramos y avisa si parece kg en gramos', () => {
    const res = calcular({
      peso: '3450',
      unidadPeso: 'g',
      dosis: '15',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '100',
      concUnidad: 'mg',
      concVolumen: '1',
      frecuencia: 'c6'
    });
    expect(res.estado).toBe('ok');
    expect(res.r!.peso).toBe(3.45);
    expect(res.r!.dosisToma).toBe(51.75);
    expect(res.pasos[0].f).toContain('3.450 g ÷ 1.000 = 3,45 kg');

    const resSospechoso = calcular({
      peso: '12',
      unidadPeso: 'g',
      dosis: '15',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '100',
      concUnidad: 'mg',
      concVolumen: '1',
      frecuencia: 'c6'
    });
    expect(resSospechoso.estado).toBe('ok');
    expect(resSospechoso.avisos.some((a) => a.nivel === 'alto' && a.msg.includes('kg'))).toBe(true);
  });

  it('Rechaza unidades incompatibles UI vs mg y formatea UI como unidades internacionales en resumen', () => {
    const rBad = calcular({
      peso: '10',
      dosis: '100',
      unidadDosis: 'UI',
      base: 'toma',
      concCantidad: '100',
      concUnidad: 'mg',
      concVolumen: '1',
      frecuencia: 'c8'
    });
    expect(rBad.estado).toBe('error');
    expect(rBad.campos.unidades.error).toContain('incompatibles');

    const rUi = calcular({
      peso: '10',
      dosis: '40',
      unidadDosis: 'UI',
      base: 'dia',
      concCantidad: '1000',
      concUnidad: 'UI',
      concVolumen: '1',
      frecuencia: 'c24'
    });
    expect(rUi.estado).toBe('ok');
    expect(rUi.resumen).toContain('unidades internacionales');
    expect(rUi.resumen).not.toMatch(/\bUI\b/);
  });

  it('Concentración % p/v y conversión mcg ↔ mg', () => {
    const rPct = calcular({
      peso: '10',
      dosis: '15',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '1',
      concUnidad: '%',
      concVolumen: '999',
      frecuencia: 'c8'
    });
    expect(rPct.estado).toBe('ok');
    expect(rPct.r!.conc.porMl).toBe(10);
    expect(rPct.r!.volToma).toBe(15);

    const rMcg = calcular({
      peso: '3',
      dosis: '10',
      unidadDosis: 'mcg',
      base: 'toma',
      concCantidad: '0,05',
      concUnidad: 'mg',
      concVolumen: '1',
      frecuencia: 'c8'
    });
    expect(rMcg.estado).toBe('ok');
    expect(rMcg.r!.conc.porMl).toBe(50);
    expect(rMcg.r!.volToma).toBe(0.6);
    expect(rMcg.resumen).toContain('50 mcg/mL');
  });

  it('Rechaza separadores de miles ambiguos y protege contra desbordamiento numérico', () => {
    expect(parseDecimal('1.500').valido).toBe(false);
    expect(parseDecimal('1.500').msg).toContain('ambiguo');

    const rOverflow = calcular({
      peso: '10000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
      dosis: '10000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '1',
      concUnidad: 'mg',
      concVolumen: '1',
      frecuencia: 'c8'
    });
    expect(rOverflow.estado).toBe('error');
  });

  it('Avisa cuando redondeo da 0 mL y detecta tope superado por redondeo', () => {
    const r0 = calcular({
      peso: '2',
      dosis: '1',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '1',
      concUnidad: 'g',
      concVolumen: '10',
      frecuencia: 'c24'
    });
    expect(r0.estado).toBe('ok');
    expect(r0.r!.red.cero).toBe(true);
    expect(r0.pautaFamilia!.bloqueadoPorTope).toBe(true);

    const rTopeRed = calcular({
      peso: '18',
      dosis: '80',
      unidadDosis: 'mg',
      base: 'dia',
      concCantidad: '250',
      concUnidad: 'mg',
      concVolumen: '5',
      frecuencia: 'c8',
      maxToma: '481',
      paso: '1'
    });
    expect(rTopeRed.estado).toBe('ok');
    expect(rTopeRed.r!.topes.toma!.supera).toBe(false);
    expect(rTopeRed.r!.topes.toma!.superaRedondeo).toBe(true);
    expect(rTopeRed.r!.topes.toma!.abajo.vol).toBe(9);
    expect(rTopeRed.r!.topes.toma!.abajo.dosisToma).toBe(450);
    expect(rTopeRed.pautaFamilia!.bloqueadoPorTope).toBe(true);
  });

  it('Frecuencia personalizada válida e inválida y bloqueo sin DÍA/TOMA', () => {
    const rOk = calcular({
      peso: '10',
      dosis: '30',
      unidadDosis: 'mg',
      base: 'dia',
      concCantidad: '40',
      concUnidad: 'mg',
      concVolumen: '1',
      frecuencia: 'personalizada',
      tomas: '5'
    });
    expect(rOk.estado).toBe('ok');
    expect(rOk.r!.frecEtiqueta).toBe('5 tomas/día');
    expect(rOk.r!.dosisToma).toBe(60);

    const rBad = calcular({
      peso: '10',
      dosis: '30',
      unidadDosis: 'mg',
      base: 'dia',
      concCantidad: '40',
      concUnidad: 'mg',
      concVolumen: '1',
      frecuencia: 'personalizada',
      tomas: '2,5'
    });
    expect(rBad.estado).toBe('error');

    const rSinBase = calcular({
      peso: '10',
      dosis: '30',
      unidadDosis: 'mg',
      base: '',
      concCantidad: '40',
      concUnidad: 'mg',
      concVolumen: '1',
      frecuencia: 'c8'
    });
    expect(rSinBase.estado).toBe('incompleto');
  });
});

describe('Nuevas formas farmacéuticas: gotas y sólidos', () => {
  it('Calcula gotas enteras (Prednisolona 7 mg/mL, 40 gotas/mL, 14 kg, 1 mg/kg/día c/24 h)', () => {
    const res = calcular({
      farmaco: 'Prednisolona',
      forma: 'gotas',
      peso: '14',
      dosis: '1',
      unidadDosis: 'mg',
      base: 'dia',
      concCantidad: '7',
      concUnidad: 'mg',
      concVolumen: '1',
      gotasPorMl: '40',
      frecuencia: 'c24'
    });
    expect(res.estado).toBe('ok');
    expect(res.r!.dosisToma).toBe(14);
    expect(res.r!.volToma).toBe(2);
    expect(res.r!.cantidadToma).toBe(80);
    expect(res.r!.red.cantidadToma).toBe(80);
    expect(res.r!.red.volEqMlToma).toBe(2);
    expect(res.avisos.some((a) => a.msg.includes('Más de 40 gotas'))).toBe(true);
    expect(res.pautaFamilia!.texto).toContain('80 gotas');
    expect(
      describirConcentracion({
        forma: 'gotas',
        concCantidad: '7',
        concUnidad: 'mg',
        concVolumen: '1',
        unidadDosis: 'mg',
        gotasPorMl: '40'
      })?.texto
    ).toContain('mg/gota');
  });

  it('Calcula comprimidos fraccionables (medios) y formatea fracciones', () => {
    expect(fmtSolido(0.5, 'comprimido')).toBe('½ comprimido');
    expect(fmtSolido(1.5, 'comprimido')).toBe('1½ comprimidos');
    expect(fmtSolido(0.75, 'comprimido')).toBe('¾ comprimido');

    const res = calcular({
      farmaco: 'Amoxicilina',
      forma: 'comprimido',
      peso: '28',
      dosis: '80',
      unidadDosis: 'mg',
      base: 'dia',
      concCantidad: '500',
      concUnidad: 'mg',
      fraccionSolido: 0.5,
      frecuencia: 'c8'
    });
    expect(res.estado).toBe('ok');
    expect(res.r!.dosisDia).toBe(2240);
    expect(redondear(res.r!.dosisToma, 1)).toBe(746.7);
    expect(res.r!.red.cantidadToma).toBe(1.5);
    expect(res.r!.red.realToma).toBe(750);
    expect(res.pautaFamilia!.texto).toContain('1½ comprimidos');
  });

  it('Avisa al fraccionar sobres y rechaza % p/v en sólidos', () => {
    const res = calcular({
      forma: 'sobre',
      peso: '12',
      dosis: '10',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '200',
      concUnidad: 'mg',
      fraccionSolido: 0.5,
      frecuencia: 'c8'
    });
    expect(res.estado).toBe('ok');
    expect(res.avisos.some((a) => a.msg.includes('Fraccionar sobres'))).toBe(true);

    const rPct = calcular({
      forma: 'comprimido',
      peso: '12',
      dosis: '10',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '1',
      concUnidad: '%',
      frecuencia: 'c8'
    });
    expect(rPct.estado).toBe('error');
  });
});

describe('Vademécum (rango terapéutico), duración/envases, jeringa y verificador inverso', () => {
  it('Detecta dosis dentro, por debajo y por encima del rango terapéutico', () => {
    const base = {
      peso: '18',
      unidadDosis: 'mg' as const,
      base: 'dia' as const,
      concCantidad: '250',
      concUnidad: 'mg' as const,
      concVolumen: '5',
      frecuencia: 'c8' as const,
      rangoMin: 80,
      rangoMax: 90,
      rangoBase: 'dia' as const,
      rangoUnidad: 'mg' as const
    };
    expect(calcular({ ...base, dosis: '85' }).r!.rango!.estado).toBe('ok');
    expect(calcular({ ...base, dosis: '50' }).r!.rango!.estado).toBe('bajo');
    expect(calcular({ ...base, dosis: '120' }).r!.rango!.estado).toBe('alto');
  });

  it('Calcula duración total y número de frascos con margen justo', () => {
    const res = calcular({
      farmaco: 'Amoxicilina',
      peso: '18',
      dosis: '80',
      unidadDosis: 'mg',
      base: 'dia',
      concCantidad: '250',
      concUnidad: 'mg',
      concVolumen: '5',
      frecuencia: 'c8',
      duracionDias: '7',
      tamanoEnvase: '100'
    });
    expect(res.estado).toBe('ok');
    // 9.5 mL * 21 tomas = 199.5 mL → 2 frascos de 100 mL = 200 mL, sobrante 0.5 mL (justo!)
    expect(res.r!.duracion!.totalTomas).toBe(21);
    expect(res.r!.duracion!.cantidadReferencia).toBe(199.5);
    expect(res.r!.duracion!.envase!.unidadesEnvase).toBe(2);
    expect(res.r!.duracion!.envase!.sobrante).toBe(0.5);
    expect(res.r!.duracion!.envase!.justo).toBe(true);
    expect(res.resumen).toContain('Duración: 7 días (21 tomas; total aprox. 199,5 mL). Envases (100 mL): 2 frascos.');
  });

  it('Selecciona la jeringa visual apropiada', () => {
    expect(seleccionarJeringa(0.6)?.capacidad).toBe(1);
    expect(seleccionarJeringa(1.8)?.capacidad).toBe(2);
    expect(seleccionarJeringa(3.5)?.capacidad).toBe(5);
    expect(seleccionarJeringa(9.5)?.capacidad).toBe(10);
    expect(seleccionarJeringa(15)?.capacidad).toBe(20);
    expect(seleccionarJeringa(25)?.exceso).toBe(true);
  });

  it('Verificador inverso (mL → mg/kg) con límites y rango', () => {
    const res = calcularInverso({
      farmaco: 'Ibuprofeno',
      peso: '12',
      cantidadToma: '6',
      concCantidad: '100',
      concUnidad: 'mg',
      concVolumen: '5',
      frecuencia: 'c8',
      rangoMin: 5,
      rangoMax: 10,
      rangoBase: 'toma',
      rangoUnidad: 'mg',
      maxDia: '400'
    });
    expect(res.estado).toBe('ok');
    expect(res.r!.dosisToma).toBe(120);
    expect(res.r!.dosisDia).toBe(360);
    expect(res.r!.porKgToma).toBe(10);
    expect(res.r!.porKgDia).toBe(30);
    expect(res.r!.rango!.estado).toBe('ok');
    expect(res.r!.topes.dia!.supera).toBe(false);
    expect(res.resumen).toContain('10 mg/kg/toma');
    expect(res.resumen).toContain('30 mg/kg/día');
  });

  it('Verificador inverso con gotas detecta sobredosis', () => {
    const res = calcularInverso({
      farmaco: 'Paracetamol',
      forma: 'gotas',
      peso: '10',
      cantidadToma: '60',
      concCantidad: '100',
      concUnidad: 'mg',
      concVolumen: '1',
      gotasPorMl: '25',
      frecuencia: 'c6',
      rangoMin: 10,
      rangoMax: 15,
      rangoBase: 'toma',
      rangoUnidad: 'mg',
      maxDia: '600'
    });
    expect(res.estado).toBe('ok');
    // 60 gotas / 25 = 2.4 mL -> 240 mg/toma = 24 mg/kg/toma -> 960 mg/día > 600 mg/día!
    expect(res.r!.volToma).toBe(2.4);
    expect(res.r!.dosisToma).toBe(240);
    expect(res.r!.porKgToma).toBe(24);
    expect(res.r!.rango!.estado).toBe('alto');
    expect(res.r!.topes.dia!.supera).toBe(true);
    expect(res.pautaFamilia!.bloqueadoPorTope).toBe(true);
  });

  it('Suprime aviso de volumen oral > 15 mL en vía IV, bloquea pauta familia y etiqueta [vía IV]', () => {
    const res = calcular({
      farmaco: 'Ceftriaxona',
      via: 'IV',
      altoRiesgo: true,
      peso: '35',
      dosis: '80',
      unidadDosis: 'mg',
      base: 'dia',
      concCantidad: '1000',
      concUnidad: 'mg',
      concVolumen: '20',
      frecuencia: 'c24'
    });
    expect(res.estado).toBe('ok');
    expect(res.r!.volToma).toBe(56);
    expect(res.avisos.some((a) => a.msg.includes('Si la vía es oral'))).toBe(false);
    expect(res.resumen).toContain('Ceftriaxona [vía IV]:');
    expect(res.pautaFamilia!.bloqueadoPorTope).toBe(true);
    expect(res.pautaFamilia!.motivoBloqueo).toContain('parenteral');
  });

  it('Aplica el menor de maxDiaPorKg y maxDia (tope diario dual)', () => {
    // Niño de 15 kg: maxDiaPorKg = 60 -> 900 mg/día (menor que 4.000 mg/día absoluto).
    // Pauta 15 mg/kg c/4 h = 6 * 225 = 1.350 mg/día -> supera 900 mg/día!
    const rNino = calcular({
      farmaco: 'Paracetamol',
      peso: '15',
      dosis: '15',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '100',
      concUnidad: 'mg',
      concVolumen: '1',
      frecuencia: 'c4',
      maxDia: '4000',
      maxDiaPorKg: '60'
    });
    expect(rNino.estado).toBe('ok');
    expect(rNino.r!.topes.dia!.max).toBe(900);
    expect(rNino.r!.topes.dia!.origenTope).toBe('por-kg');
    expect(rNino.r!.topes.dia!.supera).toBe(true);
    expect(rNino.pasos.some((p) => p.f.includes('Tope por kg:'))).toBe(true);

    // Adolescente de 80 kg: maxDiaPorKg = 60 -> 4.800 mg/día (mayor que 4.000 mg/día absoluto -> manda 4.000).
    const rAdolescente = calcular({
      farmaco: 'Paracetamol',
      peso: '80',
      dosis: '15',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '100',
      concUnidad: 'mg',
      concVolumen: '1',
      frecuencia: 'c6',
      maxDia: '4000',
      maxDiaPorKg: '60'
    });
    expect(rAdolescente.estado).toBe('ok');
    expect(rAdolescente.r!.topes.dia!.max).toBe(4000);
    expect(rAdolescente.r!.topes.dia!.origenTope).toBe('absoluto');
    expect(rAdolescente.r!.topes.dia!.supera).toBe(true);
  });

  it('Emite alerta destacada cuando el peso es inferior a pesoMinimoKg', () => {
    const res = calcular({
      farmaco: 'Ibuprofeno',
      peso: '4',
      pesoMinimoKg: 5,
      dosis: '10',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '100',
      concUnidad: 'mg',
      concVolumen: '5',
      frecuencia: 'c8'
    });
    expect(res.estado).toBe('ok');
    expect(res.avisos.some((a) => a.nivel === 'alto' && a.msg.includes('mínimo orientativo'))).toBe(true);
  });

  it('Menciona la vía no parenteral (Rectal/IN/Neb/SL) en la pauta para familia', () => {
    const res = calcular({
      farmaco: 'Diazepam',
      via: 'Rectal',
      peso: '10',
      dosis: '0,5',
      unidadDosis: 'mg',
      base: 'toma',
      concCantidad: '5',
      concUnidad: 'mg',
      concVolumen: '2,5',
      frecuencia: 'unica'
    });
    expect(res.estado).toBe('ok');
    expect(res.pautaFamilia!.bloqueadoPorTope).toBe(false);
    expect(res.pautaFamilia!.texto).toContain('por vía rectal');
    expect(res.resumen).toContain('[vía Rectal]');
  });
});

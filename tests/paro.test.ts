import { describe, it, expect } from 'vitest';
import { calcularParo } from '../src/lib/finanz-engine';

// LGSS art. 270.2 (70 % / 60 %) y 270.3 (topes sobre IPREM 600 € + 1/6 = 700 €)
describe('prestación por desempleo', () => {
  it('base 2.167 €, sin hijos: mes 7+ = 60 % topado a 1.225 €', () => {
    const r = calcularParo(2167, 720, 0);
    expect(r.prestacionMensualResto).toBeCloseTo(1225, 2);
    expect(r.topeMaximo).toBeCloseTo(1225, 2);
    expect(r.topeMinimo).toBeCloseTo(560, 2);
  });
  it('base 1.500 €: 1.050 € y luego 900 €', () => {
    const r = calcularParo(1500, 720, 0);
    expect(r.prestacionMensual180).toBeCloseTo(1050, 2);
    expect(r.prestacionMensualResto).toBeCloseTo(900, 2);
  });
  it('topes con hijos: 1.400 € / 1.575 €, mínimo 749 €', () => {
    expect(calcularParo(3000, 720, 1).topeMaximo).toBeCloseTo(1400, 2);
    expect(calcularParo(3000, 720, 2).topeMaximo).toBeCloseTo(1575, 2);
    expect(calcularParo(3000, 720, 1).topeMinimo).toBeCloseTo(749, 2);
  });
});

import { describe, it, expect } from 'vitest';
import { leerNumero } from '../src/lib/leer-numero';

describe('leerNumero selon la langue de la page', () => {
  it('anglais', () => {
    expect(leerNumero('30,000', 'en')).toBe(30000);
    expect(leerNumero('1,234.56', 'en')).toBe(1234.56);
    expect(leerNumero('3.5', 'en')).toBe(3.5);
    expect(leerNumero('1.234', 'en')).toBe(1.234);
    expect(leerNumero('3,5', 'en')).toBe(3.5);
    expect(leerNumero('30000', 'en')).toBe(30000);
  });
  it('espagnol', () => {
    expect(leerNumero('30.000', 'es')).toBe(30000);
    expect(leerNumero('1.234,56', 'es')).toBe(1234.56);
    expect(leerNumero('3,5', 'es')).toBe(3.5);
    expect(leerNumero('3.5', 'es')).toBe(3.5);
    expect(leerNumero('1,234', 'es')).toBe(1.234);
    expect(leerNumero('', 'es')).toBeNaN();
  });
});

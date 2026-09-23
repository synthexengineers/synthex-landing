import { describe, it, expect } from 'vitest';
import { evaluateSpotlightMath } from './spotlight-calculator';

describe('evaluateSpotlightMath', () => {
  it('evalúa sumas y restas básicas', () => {
    expect(evaluateSpotlightMath('25 + 75')).toEqual({
      expression: '25 + 75',
      result: '100',
      fullText: '25 + 75 = 100',
    });
    expect(evaluateSpotlightMath('100 - 35')?.result).toBe('65');
  });

  it('evalúa multiplicaciones y divisiones', () => {
    expect(evaluateSpotlightMath('25 * 4')?.result).toBe('100');
    expect(evaluateSpotlightMath('100 / 4')?.result).toBe('25');
  });

  it('soporta potencias con ^', () => {
    expect(evaluateSpotlightMath('2^8')?.result).toBe('256');
    expect(evaluateSpotlightMath('3 ^ 3')?.result).toBe('27');
  });

  it('soporta funciones seguras como sqrt y abs', () => {
    expect(evaluateSpotlightMath('sqrt(144)')?.result).toBe('12');
    expect(evaluateSpotlightMath('abs(-50) + 10')?.result).toBe('60');
  });

  it('formatea decimales limpiando ceros residuales', () => {
    expect(evaluateSpotlightMath('1 / 3')?.result).toBe('0.3333');
    expect(evaluateSpotlightMath('10 / 4')?.result).toBe('2.5');
  });

  it('devuelve null ante texto sin operadores o texto general', () => {
    expect(evaluateSpotlightMath('')).toBeNull();
    expect(evaluateSpotlightMath('   ')).toBeNull();
    expect(evaluateSpotlightMath('synthex')).toBeNull();
    expect(evaluateSpotlightMath('12345')).toBeNull();
    expect(evaluateSpotlightMath('hello + world')).toBeNull();
  });

  it('previene código arbitrario malicioso o inyecciones', () => {
    expect(evaluateSpotlightMath('window.location')).toBeNull();
    expect(evaluateSpotlightMath('alert(1)')).toBeNull();
    expect(evaluateSpotlightMath('eval("1+1")')).toBeNull();
    expect(evaluateSpotlightMath('process.exit()')).toBeNull();
  });
});

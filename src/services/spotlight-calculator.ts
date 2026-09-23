/**
 * Servicio puro de evaluación aritmética segura para Spotlight / Command Palette.
 * Cumple con SRP (Single Responsibility Principle) al aislar la lógica de cálculo
 * matemático de los controladores del DOM.
 */

export interface SpotlightCalcResult {
  expression: string;
  result: string;
  fullText: string;
}

const MATH_CHAR_PATTERN = /^[0-9+\-*/%^().\s,sqrtabsMathPIE]+$/;

export function evaluateSpotlightMath(raw: string): SpotlightCalcResult | null {
  const expr = raw.trim();
  if (!expr) return null;

  // Requiere al menos un dígito y al menos un operador matemático o función segura
  const hasMathOperatorOrFunction = /[+\-*/%^]/.test(expr) || /(sqrt|abs)\(/.test(expr);
  const hasDigitAndOp = /\d/.test(expr) && hasMathOperatorOrFunction;
  if (!MATH_CHAR_PATTERN.test(expr) || !hasDigitAndOp) {
    return null;
  }

  try {
    // Sanitizar operadores y llamadas matemáticas seguras
    const sanitized = expr
      .replace(/\^/g, '**')
      .replace(/sqrt\(/g, 'Math.sqrt(')
      .replace(/abs\(/g, 'Math.abs(');

    // Evaluación estricta y contenida
    const evaluated = Function(`"use strict"; return (${sanitized})`)();

    if (typeof evaluated === 'number' && Number.isFinite(evaluated)) {
      const formattedResult = Number.isInteger(evaluated)
        ? evaluated.toString()
        : evaluated.toFixed(4).replace(/\.?0+$/, '');

      return {
        expression: expr,
        result: formattedResult,
        fullText: `${expr} = ${formattedResult}`,
      };
    }
  } catch {
    // Expresión incompleta o en curso de edición
  }

  return null;
}

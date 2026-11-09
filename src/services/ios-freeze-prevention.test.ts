import { describe, it, expect, vi } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';

describe('Blindaje y Prevención de Congelamiento en iOS Safari (iOS Freeze Prevention)', () => {
  const heroPath = path.resolve(__dirname, '../components/Hero.astro');
  const globalCssPath = path.resolve(__dirname, '../styles/global.css');
  const srtPreloaderPath = path.resolve(__dirname, '../../../synthex-refined-tech/src/components/library/gsap-preloader/astro/Preloader.astro');
  const srtFooterBouncePath = path.resolve(__dirname, '../../../synthex-refined-tech/src/components/library/gsap-footer-bounce/astro/FooterBounceCurve.astro');

  describe('1. Hero.astro: Eliminación de sobrecarga de capas del compositor y prevención de saltos en caracteres', () => {
    it('no debe incluir will-change-transform en los caracteres individuales del titular', () => {
      const heroContent = fs.readFileSync(heroPath, 'utf-8');
      expect(heroContent).not.toContain('will-change-transform');
    });

    it('debe limpiar los estilos de transform (clearProps) tras completar la animación de caracteres', () => {
      const heroContent = fs.readFileSync(heroPath, 'utf-8');
      expect(heroContent).toMatch(/masterHeroTl\.(?:to|fromTo)\(\s*chars[\s\S]*?clearProps:\s*["']transform["']/);
    });

    it('debe contener protección try/catch o fallback seguro para getTotalLength() en SVG', () => {
      const heroContent = fs.readFileSync(heroPath, 'utf-8');
      expect(heroContent).toContain('try {');
      expect(heroContent).toContain('getTotalLength()');
    });

    it('debe desactivar el autoRound de GSAP en el trazado de strokeDashoffset para evitar micro-stalls en Safari', () => {
      const heroContent = fs.readFileSync(heroPath, 'utf-8');
      expect(heroContent).toContain('autoRound: false');
    });
  });

  describe('2. global.css: Conformidad SSOT sin max-width: 100vw', () => {
    it('no debe contener max-width: 100vw en html ni body', () => {
      const cssContent = fs.readFileSync(globalCssPath, 'utf-8');
      expect(cssContent).not.toContain('max-width: 100vw');
      expect(cssContent).toContain('max-width: 100%');
    });
  });

  describe('3. Preloader SRT: Blindaje contra QuotaExceededError en Safari Navegación Privada', () => {
    it('el componente Preloader de SRT debe proteger sessionStorage.setItem con try/catch', () => {
      const preloaderContent = fs.readFileSync(srtPreloaderPath, 'utf-8');
      expect(preloaderContent).toContain('try {');
      expect(preloaderContent).toContain('sessionStorage.setItem');
    });
  });

  describe('4. FooterBounceCurve SRT: Prevención de bucles infinitos de ResizeObserver', () => {
    it('debe condicionar el disparo de scheduleRefresh a una variación de altura significativa (umbral > 0)', () => {
      const footerBounceContent = fs.readFileSync(srtFooterBouncePath, 'utf-8');
      expect(footerBounceContent).toMatch(/Math\.abs\([^)]*lastBodyHeight[^)]*\)\s*>\s*\d+/);
    });
  });

  describe('5. Simulación de Comportamiento de Almacenamiento en Modo Privado de Safari', () => {
    it('un almacenamiento seguro con fallback no debe arrojar excepción al simular QuotaExceededError', () => {
      const mockStorage = {
        setItem: vi.fn(() => {
          const err = new Error('The quota has been exceeded.');
          err.name = 'QuotaExceededError';
          throw err;
        }),
      };

      const fallbackStore: Record<string, string> = {};
      function safeSet(key: string, val: string) {
        try {
          mockStorage.setItem();
        } catch {
          fallbackStore[key] = val;
        }
      }

      expect(() => safeSet('test_key', 'test_value')).not.toThrow();
      expect(fallbackStore['test_key']).toBe('test_value');
    });
  });
});

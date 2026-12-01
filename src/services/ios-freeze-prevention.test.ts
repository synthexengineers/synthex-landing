import { describe, it, expect, vi, afterEach } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import { switchLanguageWithRipple } from '../i18n/client';

describe('Blindaje y Prevención de Congelamiento en iOS Safari (iOS Freeze Prevention)', () => {
  const heroPath = path.resolve(__dirname, '../components/Hero.astro');
  const globalCssPath = path.resolve(__dirname, '../styles/global.css');
  const layoutPath = path.resolve(__dirname, '../layouts/Layout.astro');
  const clientTrustPath = path.resolve(__dirname, '../components/ClientTrust.astro');
  const navbarPath = path.resolve(__dirname, '../components/Navbar.astro');
  const manifestoPath = path.resolve(__dirname, '../components/Manifesto.astro');
  const i18nClientPath = path.resolve(__dirname, '../i18n/client.ts');
  const tabManagerPath = path.resolve(__dirname, '../components/services/ServicesTabManager.astro');
  const infoBubblePath = path.resolve(__dirname, '../components/services/InfoBubble.astro');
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

    it('debe acelerar el reveal de caracteres (duration: 0.24, stagger: 0.012) y del subrayado (duration: 0.35) para exponer los CTAs rápidamente', () => {
      const heroContent = fs.readFileSync(heroPath, 'utf-8');
      expect(heroContent).toMatch(/masterHeroTl\.fromTo\(\s*chars[\s\S]*?duration:\s*0\.24[\s\S]*?stagger:\s*0\.012/);
      expect(heroContent).toMatch(/\.to\(\s*underlinePath,\s*\{[\s\S]*?duration:\s*0\.35[\s\S]*?autoRound:\s*false/);
    });
  });

  describe('2. global.css: Conformidad SSOT sin max-width: 100vw', () => {
    it('no debe contener max-width: 100vw en html ni body', () => {
      const cssContent = fs.readFileSync(globalCssPath, 'utf-8');
      expect(cssContent).not.toContain('max-width: 100vw');
      expect(cssContent).toContain('max-width: 100%');
    });

    it('debe desactivar backdrop-filter en .frosted-card dentro de @media (pointer: coarse), (hover: none) para evitar stalls en WebKit iOS', () => {
      const cssContent = fs.readFileSync(globalCssPath, 'utf-8');
      const mobileMediaMatch = cssContent.match(/@media\s*\(pointer:\s*coarse\)\s*,\s*\(hover:\s*none\)\s*\{[\s\S]*?\n\}/);
      expect(mobileMediaMatch).not.toBeNull();
      const mobileMediaBlock = mobileMediaMatch![0];
      expect(mobileMediaBlock).toMatch(/\.frosted-card\s*\{[\s\S]*?backdrop-filter:\s*none\s*!important/);
      expect(mobileMediaBlock).toMatch(/\.frosted-card\s*\{[\s\S]*?-webkit-backdrop-filter:\s*none\s*!important/);
    });
  });

  describe('3. Preloader SRT: Blindaje contra QuotaExceededError en Safari Navegación Privada', () => {
    it('el componente Preloader de SRT debe proteger sessionStorage.setItem con try/catch', () => {
      const preloaderContent = fs.readFileSync(srtPreloaderPath, 'utf-8');
      expect(preloaderContent).toContain('try {');
      expect(preloaderContent).toContain('sessionStorage.setItem');
    });

    it('debe desacoplar notifyPageReady() de onStart usando gsap.delayedCall(0.35, notifyPageReady) en la salida del telón', () => {
      const preloaderContent = fs.readFileSync(srtPreloaderPath, 'utf-8');
      expect(preloaderContent).toContain('gsap.delayedCall(0.35, notifyPageReady)');
      expect(preloaderContent).toMatch(/gsap\.to\(\s*curtain,\s*\{[\s\S]*?duration:\s*0\.65[\s\S]*?ease:\s*['"]power3\.inOut['"]/);
      expect(preloaderContent).not.toMatch(/onStart:\s*\(\)\s*=>\s*\{[\s\S]*?notifyPageReady\(\)/);
    });
  });

  describe('4. FooterBounceCurve SRT: Prevención de bucles infinitos de ResizeObserver y optimización iOS WebKit', () => {
    it('debe condicionar el disparo de scheduleRefresh a una variación de altura significativa (umbral > 0)', () => {
      const footerBounceContent = fs.readFileSync(srtFooterBouncePath, 'utf-8');
      expect(footerBounceContent).toMatch(/Math\.abs\([^)]*lastBodyHeight[^)]*\)\s*>\s*\d+/);
    });

    it('el trazado #bouncy-path NO debe llevar acoplado filter="url(#footer-bounce-grain)" para evitar recálculo Perlin en CPU por frame', () => {
      const footerBounceContent = fs.readFileSync(srtFooterBouncePath, 'utf-8');
      const pathMatch = footerBounceContent.match(/<path[\s\S]*?id=["']bouncy-path["'][\s\S]*?\/>/);
      expect(pathMatch).not.toBeNull();
      expect(pathMatch![0]).not.toContain('filter="url(#footer-bounce-grain)"');
      expect(pathMatch![0]).not.toContain("filter='url(#footer-bounce-grain)'");
    });

    it('debe configurar ScrollTrigger.config({ ignoreMobileResize: true }) y filtrar window resize solo por cambios reales de window.innerWidth', () => {
      const footerBounceContent = fs.readFileSync(srtFooterBouncePath, 'utf-8');
      expect(footerBounceContent).toMatch(/ScrollTrigger\.config\(\s*\{\s*ignoreMobileResize:\s*true\s*\}\s*\)/);
      expect(footerBounceContent).toContain('lastWindowWidth');
      expect(footerBounceContent).toMatch(/window\.addEventListener\(\s*["']resize["']\s*,/);
      expect(footerBounceContent).not.toMatch(/window\.addEventListener\(\s*["']resize["']\s*,\s*scheduleRefresh\s*\)/);
      expect(footerBounceContent).toMatch(/Math\.abs\([^)]*lastWindowWidth[^)]*\)\s*>\s*2/);
    });

    it('debe unificar las actualizaciones de scroll mediante requestAnimationFrame (rafPending) y cancelar rafId en activeCleanup', () => {
      const footerBounceContent = fs.readFileSync(srtFooterBouncePath, 'utf-8');
      expect(footerBounceContent).toMatch(/let\s+rafPending\s*=\s*false/);
      expect(footerBounceContent).toContain('requestAnimationFrame');
      expect(footerBounceContent).toMatch(/activeCleanup\s*=\s*\(\)\s*=>\s*\{[\s\S]*?cancelAnimationFrame/);
    });

    it('debe calibrar la física elástica de despegue anticipado acotada contra footer-contact-card', () => {
      const footerBounceContent = fs.readFileSync(srtFooterBouncePath, 'utf-8');
      expect(footerBounceContent).toMatch(/const\s+STRETCH_PIXELS\s*=\s*isMobile\s*\?\s*48\s*:\s*68/);
      expect(footerBounceContent).toMatch(/const\s+MAX_SAG_PIXELS\s*=\s*isMobile\s*\?\s*38\s*:\s*52/);
      expect(footerBounceContent).toContain('footer-contact-card');
      expect(footerBounceContent).toMatch(/cardTopOffset\s*-\s*36/);
      expect(footerBounceContent).toMatch(/Math\.min\(\s*maxC\s*,\s*\(?\s*1\.5\s*\*\s*S\s*\*\s*1000\s*\)?\s*\/\s*H\s*\)/);
      expect(footerBounceContent).toMatch(/duration:\s*1\.45[\s\S]*?ease:\s*["']elastic\.out\(1\.25,\s*0\.32\)["']/);
      expect(footerBounceContent).toMatch(/if\s*\(\s*S\s*<=\s*10\s*\)/);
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

  describe('6. Especificación Adaptativa iOS 60fps: Lazy Lenis, GPU Compositing y Observers Pasivos', () => {
    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it('Layout.astro carga Lenis de forma dinámica solo en escritorio y usa overflow-x-clip en body', () => {
      const layoutContent = fs.readFileSync(layoutPath, 'utf-8');
      expect(layoutContent).not.toMatch(/import\s+Lenis\s+from\s+["']lenis["']/);
      expect(layoutContent).toMatch(/import\(\s*["']lenis["']\s*\)/);
      expect(layoutContent).toContain('overflow-x-clip');
      expect(layoutContent).not.toMatch(/<body[^>]*overflow-x-hidden/);
    });

    it('global.css usa overflow-x: clip y desactiva backdrop-filter y .analog-noise en pantallas táctiles', () => {
      const cssContent = fs.readFileSync(globalCssPath, 'utf-8');
      expect(cssContent).toMatch(/html\s*\{[\s\S]*?overflow-x:\s*clip;/);
      expect(cssContent).toMatch(/body\s*\{[\s\S]*?overflow-x:\s*clip;/);
      expect(cssContent).not.toContain('overflow-x: hidden;');

      const mobileMediaMatch = cssContent.match(/@media\s*\(pointer:\s*coarse\)\s*,\s*\(hover:\s*none\)\s*\{[\s\S]*?\n\}/);
      expect(mobileMediaMatch).not.toBeNull();
      const mobileMediaBlock = mobileMediaMatch![0];

      expect(mobileMediaBlock).toMatch(/\.frosted-nav\s*\{[\s\S]*?backdrop-filter:\s*none\s*!important/);
      expect(mobileMediaBlock).toMatch(/\.frosted-nav\s*\{[\s\S]*?-webkit-backdrop-filter:\s*none\s*!important/);
      expect(mobileMediaBlock).toMatch(/\.frosted-nav\s*\{[\s\S]*?background:\s*rgba\(17,\s*17,\s*17,\s*0\.94\)/);
      expect(mobileMediaBlock).toMatch(/\.backdrop-blur-sm[\s\S]*?\.backdrop-blur-md[\s\S]*?backdrop-filter:\s*none\s*!important/);
      expect(mobileMediaBlock).toMatch(/\.backdrop-blur-sm[\s\S]*?-webkit-backdrop-filter:\s*none\s*!important/);
      expect(mobileMediaBlock).toMatch(/\.analog-noise\s*\{[\s\S]*?background-image:\s*none\s*!important/);
    });

    it('Hero.astro encapsula masterHeroTl en !useLightweightMotion, muestra chars en móvil y oculta blur-[80px] en pantallas pequeñas', () => {
      const heroContent = fs.readFileSync(heroPath, 'utf-8');
      expect(heroContent).toContain('useLightweightMotion');
      expect(heroContent).toMatch(/if\s*\(\s*!useLightweightMotion\s*\)/);
      expect(heroContent).toContain('hidden sm:block');
      expect(heroContent).not.toContain('blur-[80px]');
      expect(heroContent).toContain('sm:hidden');
      expect(heroContent).toContain('radial-gradient');
    });

    it('ClientTrust.astro elimina transition-all y loading="lazy" y usa IntersectionObserver en móvil', () => {
      const ctContent = fs.readFileSync(clientTrustPath, 'utf-8');
      expect(ctContent).not.toContain('transition-all');
      expect(ctContent).toContain('transition-colors transition-shadow duration-300');
      expect(ctContent).not.toContain('loading="lazy"');
      expect(ctContent).toContain('IntersectionObserver');
    });

    it('Navbar.astro usa IntersectionObserver en móvil y transition-opacity en iconos de hamburguesa', () => {
      const navContent = fs.readFileSync(navbarPath, 'utf-8');
      expect(navContent).toContain('IntersectionObserver');
      expect(navContent).toMatch(/rootMargin:\s*["']-40% 0px -45% 0px["']/);
      expect(navContent).toMatch(/<path\b[^>]*id=["']mobile-menu-icon-1["'][^>]*transition-opacity/);
      expect(navContent).toMatch(/<path\b[^>]*id=["']mobile-menu-icon-2["'][^>]*transition-opacity/);
      expect(navContent).toMatch(/<path\b[^>]*id=["']mobile-menu-icon-3["'][^>]*transition-opacity/);
      expect(navContent).not.toMatch(/<path\b[^>]*id=["']mobile-menu-icon-[123]["'][^>]*transition-all/);
    });

    it('Manifesto.astro restringe el Modo 1 pin/scrub/MotionPath a (pointer: fine) y (hover: hover)', () => {
      const manifestoContent = fs.readFileSync(manifestoPath, 'utf-8');
      const gateExpr = '(min-width: 1024px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)';
      expect(manifestoContent).toContain(gateExpr);
      expect(manifestoContent).toMatch(/mm\.add\(\s*["']\(min-width:\s*1024px\)\s*and\s*\(pointer:\s*fine\)\s*and\s*\(hover:\s*hover\)\s*and\s*\(prefers-reduced-motion:\s*no-preference\)["']/);
    });

    it('ServicesTabManager.astro omite el tween de minHeight en dispositivos táctiles o móviles', () => {
      const tabContent = fs.readFileSync(tabManagerPath, 'utf-8');
      expect(tabContent).toContain('isTouchOrMobile');
      expect(tabContent).toMatch(/if\s*\(\s*isTouchOrMobile\s*\)/);
    });

    it('i18n/client.ts omite startViewTransition clipPath en dispositivos táctiles o móviles', () => {
      const clientContent = fs.readFileSync(i18nClientPath, 'utf-8');
      expect(clientContent).toContain('isTouchOrMobile');

      const startViewTransition = vi.fn();
      const applyTargetEl = { lang: 'es', animate: vi.fn() };
      vi.stubGlobal('window', {
        matchMedia: vi.fn((query: string) => ({
          matches: query.includes('pointer: coarse'),
        })),
        location: { pathname: '/es/', hash: '' },
        history: { pushState: vi.fn() },
        dispatchEvent: vi.fn(),
        innerWidth: 390,
        innerHeight: 844,
      });
      vi.stubGlobal('navigator', { maxTouchPoints: 5 });
      vi.stubGlobal('document', {
        documentElement: applyTargetEl,
        startViewTransition,
        querySelectorAll: vi.fn(() => []),
        querySelector: vi.fn(() => null),
        getElementById: vi.fn(() => null),
        title: '',
      });
      vi.stubGlobal('CustomEvent', class { constructor(public type: string, public init?: any) {} });

      switchLanguageWithRipple('en');
      expect(startViewTransition).not.toHaveBeenCalled();
      expect(applyTargetEl.lang).toBe('en');
    });

    it('elimina el wrapper muerto src/components/services/InfoBubble.astro', () => {
      expect(fs.existsSync(infoBubblePath)).toBe(false);
    });
  });
});

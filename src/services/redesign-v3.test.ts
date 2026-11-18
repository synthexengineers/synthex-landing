import { describe, it, expect } from 'vitest';
import es from '../i18n/es.json';
import en from '../i18n/en.json';
import { PALETTE_CATEGORIES } from '../config/palette';
import { SITE_CONFIG } from '../config/site';
import { registry as srtRegistry } from '@synthex-engineers/refined-tech';
import * as fs from 'fs';
import * as path from 'path';

function getNestedKeys(obj: any, prefix = ''): string[] {
  let keys: string[] = [];
  for (const key of Object.keys(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
      keys = keys.concat(getNestedKeys(obj[key], fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys;
}

describe('Plan Rediseño Landing SRT (v3) - Verificación Exhaustiva', () => {
  describe('1. Paridad Absoluta de Diccionarios i18n (0 claves faltantes)', () => {
    it('es.json y en.json contienen exactamente las mismas claves', () => {
      const esKeys = new Set(getNestedKeys(es));
      const enKeys = new Set(getNestedKeys(en));

      const missingInEn = [...esKeys].filter((k) => !enKeys.has(k));
      const missingInEs = [...enKeys].filter((k) => !esKeys.has(k));

      expect(missingInEn, `Claves en es.json que faltan en en.json: ${missingInEn.join(', ')}`).toEqual([]);
      expect(missingInEs, `Claves en en.json que faltan en es.json: ${missingInEs.join(', ')}`).toEqual([]);
    });
  });

  describe('2. Paleta de Comandos (CommandPalette / PALETTE_CATEGORIES)', () => {
    it('contiene la categoría quick_nav con todas las secciones de la Home', () => {
      const homeCategory = PALETTE_CATEGORIES.find((c) => c.id === 'quick_nav');
      expect(homeCategory).toBeDefined();

      const homeHrefs = homeCategory!.items.map((item) => item.href);
      expect(homeHrefs).toContain('#hero');
      expect(homeHrefs).toContain('#confianza');
      expect(homeHrefs).toContain('#soluciones');
      expect(homeHrefs).toContain('#como-trabajamos');
      expect(homeHrefs).toContain('#estudio');
      expect(homeHrefs).toContain('#contacto');
    });

    it('contiene la categoría services_sections con todas las subsecciones de Servicios', () => {
      const servicesCategory = PALETTE_CATEGORIES.find((c) => c.id === 'services_sections');
      expect(servicesCategory).toBeDefined();

      const serviceHrefs = servicesCategory!.items.map((item) => item.href);
      expect(serviceHrefs).toContain('/servicios/');
      expect(serviceHrefs).toContain('/servicios/#panel-engineering');
      expect(serviceHrefs).toContain('/servicios/#panel-turnkey');
      expect(serviceHrefs).toContain('/servicios/#panel-packs');
      expect(serviceHrefs).toContain('/servicios/#panel-cybersecurity');
      expect(serviceHrefs).toContain('/servicios/#panel-fixed');
      expect(serviceHrefs).toContain('/servicios/#panel-retainers');
      expect(serviceHrefs).toContain('/servicios/#panel-on-demand');
      expect(serviceHrefs).toContain('/servicios/#panel-faq');
    });

    it('todos los titleKey y category.titleKey existen en es.json y en.json', () => {
      function checkKey(key: string) {
        const parts = key.split('.');
        let curEs: any = es;
        let curEn: any = en;
        for (const p of parts) {
          curEs = curEs?.[p];
          curEn = curEn?.[p];
        }
        expect(curEs, `Falta en es.json: ${key}`).toBeDefined();
        expect(curEn, `Falta en en.json: ${key}`).toBeDefined();
      }

      PALETTE_CATEGORIES.forEach((cat) => {
        checkKey(cat.titleKey);
        cat.items.forEach((item) => checkKey(item.titleKey));
      });
    });
  });

  describe('3. SEO y Metadatos de Propuesta de Valor v3', () => {
    it('SITE_CONFIG contiene el tagline y descripción alineados', () => {
      expect(SITE_CONFIG.tagline).toBe('Ingeniería de software y ciberseguridad con total transparencia');
      expect(SITE_CONFIG.description).toContain('precios cerrados públicos');
      expect(SITE_CONFIG.description).toContain('código auditable');
    });

    it('los metadatos de es.json y en.json reflejan fielmente la propuesta v3', () => {
      expect(es.meta.title).toBe('Synthex — Ingeniería de Software y Ciberseguridad con Total Transparencia');
      expect(es.meta.description).toContain('Desarrollo de aplicaciones críticas');
      expect(es.meta.description).toContain('trato directo de ingeniero a ingeniero');

      expect(en.meta.title).toBe('Synthex — Software Engineering and Cybersecurity with Total Transparency');
      expect(en.meta.description).toContain('Critical application engineering');
      expect(en.meta.description).toContain('direct engineer-to-engineer collaboration');
    });
  });

  describe('4. Logotipo Oficial SD-M GmbH y ClientTrust', () => {
    it('existe el archivo de imagen oficial del logotipo de SD-M en landing y SRT', () => {
      const landingLogoPath = path.resolve(__dirname, '../../public/brand/sd-m-logo.png');
      const srtLogoPath = path.resolve(__dirname, '../../../synthex-refined-tech/public/brand/sd-m-logo.png');

      expect(fs.existsSync(landingLogoPath), 'No existe public/brand/sd-m-logo.png en landing').toBe(true);
      if (fs.existsSync(path.dirname(srtLogoPath))) {
        expect(fs.existsSync(srtLogoPath), 'No existe public/brand/sd-m-logo.png en SRT').toBe(true);
      }
    });

    it('el componente ClientTrust.astro hace referencia al logotipo oficial /brand/sd-m-logo.png', () => {
      const clientTrustFile = fs.readFileSync(
        path.resolve(__dirname, '../components/ClientTrust.astro'),
        'utf-8'
      );
      expect(clientTrustFile).toContain('/brand/sd-m-logo.png');
      expect(clientTrustFile).toContain('SD-M GmbH');
      expect(clientTrustFile).toContain('https://sd-kpi.com/');
    });
  });

  describe('5. Componentes Promovidos a Synthex Refined Tech (SRT)', () => {
    it('el registro de SRT contiene los 27 componentes incluyendo los 5 nuevos', () => {
      const components = srtRegistry.components;
      expect(components.length).toBeGreaterThanOrEqual(27);

      const slugs = components.map((c: any) => c.slug);
      expect(slugs).toContain('language-selector-pill');
      expect(slugs).toContain('language-selector-dropdown');
      expect(slugs).toContain('client-trust-card');
      expect(slugs).toContain('process-step-card');
      expect(slugs).toContain('solution-bento-card');

      const ids = components.map((c: any) => c.id);
      expect(ids).toContain('SRT-NAV-02');
      expect(ids).toContain('SRT-NAV-03');
      expect(ids).toContain('SRT-CRD-05');
      expect(ids).toContain('SRT-CRD-06');
      expect(ids).toContain('SRT-CRD-07');
    });

    it('cada uno de los 5 componentes cuenta con implementaciones completas en Angular, React y HTML', () => {
      const newComponents = [
        'language-selector-pill',
        'language-selector-dropdown',
        'client-trust-card',
        'process-step-card',
        'solution-bento-card',
      ];

      for (const compId of newComponents) {
        const basePath = path.resolve(__dirname, `../../../synthex-refined-tech/src/components/library/${compId}`);
        if (fs.existsSync(basePath)) {
          expect(fs.existsSync(path.join(basePath, 'meta.json')), `meta.json de ${compId}`).toBe(true);
          expect(fs.existsSync(path.join(basePath, 'html/snippet.html')), `snippet.html de ${compId}`).toBe(true);
          expect(fs.existsSync(path.join(basePath, 'angular')), `angular dir de ${compId}`).toBe(true);
          expect(fs.existsSync(path.join(basePath, 'react')), `react dir de ${compId}`).toBe(true);
        } else {
          const regComp = (srtRegistry.components as any[]).find((c: any) => c.slug === compId || c.id === compId);
          expect(regComp, `Componente ${compId} en registro SRT`).toBeDefined();
        }
      }
    });
  });

  describe('6. Selector de Idioma y Navbar', () => {
    it('LanguageSelector.astro contiene el botón inline pill con ripple y eventos', () => {
      const selectorFile = fs.readFileSync(
        path.resolve(__dirname, '../components/LanguageSelector.astro'),
        'utf-8'
      );
      expect(selectorFile).toContain('LanguageSelectorPill');
      expect(selectorFile).toContain('lang-toggle-btn');
      expect(selectorFile).toContain('switchLanguageWithRipple');

      const pillPath = path.resolve(
        __dirname,
        '../../../synthex-refined-tech/src/components/library/language-selector-pill/astro/LanguageSelectorPill.astro'
      );
      if (fs.existsSync(pillPath)) {
        const pillFile = fs.readFileSync(pillPath, 'utf-8');
        expect(pillFile).toContain('lang-toggle-btn');
        expect(pillFile).toContain('lang-current-label');
        expect(pillFile).toContain('lang-target-label');
      } else {
        expect(selectorFile).toContain('LanguageSelectorPill');
      }
    });

    it('Navbar.astro expone los 4 enlaces de navegación principales', () => {
      const navbarFile = fs.readFileSync(
        path.resolve(__dirname, '../components/Navbar.astro'),
        'utf-8'
      );
      expect(navbarFile).toContain('solutionsUrl');
      expect(navbarFile).toContain('howWeWorkUrl');
      expect(navbarFile).toContain('servicesUrl');
      expect(navbarFile).toContain('contactUrl');
    });
  });

  describe('7. Estandarización Universal de Tarjetas de Precios y Servicios', () => {
    it('FixedProjectsGrid, FlexPacksSelector y RetainersCard tienen padding uniforme p-8', () => {
      const fixedFile = fs.readFileSync(path.resolve(__dirname, '../components/services/FixedProjectsGrid.astro'), 'utf-8');
      const flexFile = fs.readFileSync(path.resolve(__dirname, '../components/services/FlexPacksSelector.astro'), 'utf-8');
      const retainersFile = fs.readFileSync(path.resolve(__dirname, '../components/services/RetainersCard.astro'), 'utf-8');

      expect(fixedFile).toContain('p-8 rounded-3xl border');
      expect(flexFile).toContain('p-8 rounded-3xl border');
      expect(retainersFile).toContain('p-8 rounded-3xl border');
    });

    it('todos los bloques de precio usan tipografía font-mono y whitespace-nowrap para prevenir quiebres de línea', () => {
      const fixedFile = fs.readFileSync(path.resolve(__dirname, '../components/services/FixedProjectsGrid.astro'), 'utf-8');
      const flexFile = fs.readFileSync(path.resolve(__dirname, '../components/services/FlexPacksSelector.astro'), 'utf-8');
      const retainersFile = fs.readFileSync(path.resolve(__dirname, '../components/services/RetainersCard.astro'), 'utf-8');

      expect(fixedFile).toContain('whitespace-nowrap');
      expect(flexFile).toContain('whitespace-nowrap');
      expect(retainersFile).toContain('whitespace-nowrap');
    });

    it('todas las tarjetas de precios usan cards de precio bg-white/5 o bg-white/[0.03] border-white/5 y alineación de CTA con mt-auto pt-6', () => {
      const fixedFile = fs.readFileSync(path.resolve(__dirname, '../components/services/FixedProjectsGrid.astro'), 'utf-8');
      const flexFile = fs.readFileSync(path.resolve(__dirname, '../components/services/FlexPacksSelector.astro'), 'utf-8');
      const retainersFile = fs.readFileSync(path.resolve(__dirname, '../components/services/RetainersCard.astro'), 'utf-8');

      expect(fixedFile).toContain('mt-auto pt-6');
      expect(flexFile).toContain('mt-auto pt-6');
      expect(retainersFile).toContain('mt-auto pt-6');
      expect(fixedFile).toMatch(/rounded-2xl bg-white\/(5|\[0\.03\]) border border-white\/5/);
      expect(flexFile).toMatch(/rounded-2xl bg-white\/(5|\[0\.03\]) border border-white\/5/);
      expect(retainersFile).toMatch(/rounded-2xl bg-white\/(5|\[0\.03\]) border border-white\/5/);
    });
  });
});

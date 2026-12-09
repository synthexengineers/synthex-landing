import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import es from '../i18n/es.json';
import en from '../i18n/en.json';
import pkg from '../../package.json';

function walkDir(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkDir(full));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

describe('Rediseño Dual Editorial v4 + SRT v2.1.0', () => {
  const srcDir = path.resolve(__dirname, '..');

  it('consume @synthex-engineers/refined-tech ^2.1.0 en package.json', () => {
    expect(pkg.dependencies['@synthex-engineers/refined-tech']).toBe('^2.1.0');
  });

  it('separa la sección de contacto (#contacto) del footer y mantiene 4 columnas oscuras con FooterBounceCurve variant="dark"', () => {
    const contactSection = fs.readFileSync(path.join(srcDir, 'components/ContactSection.astro'), 'utf-8');
    const footer = fs.readFileSync(path.join(srcDir, 'components/Footer.astro'), 'utf-8');
    const footerBounce = fs.readFileSync(path.join(srcDir, 'components/footer/FooterBounceCurve.astro'), 'utf-8');

    expect(contactSection).toMatch(/<section[\s\S]*?\bid=["']contacto["']/);
    expect(contactSection).toContain('bg-canvasLight');
    expect(contactSection).toContain('<ContactCard');

    expect(footer).not.toMatch(/\bid=["']contacto["']/);
    expect(footer).toContain('<FooterBounceCurve variant="dark"');
    expect(footer).toContain('lg:grid-cols-4');
    expect(footer).toContain('footer.col_nav');
    expect(footer).toContain('footer.col_services');
    expect(footer).toContain('footer.col_legal');
    expect(footer).not.toContain('status_label');
    expect(footer).toContain('<FooterBottomBar');

    expect(es.footer.location).toBe('Huelva, España');
    expect(en.footer.location).toBe('Huelva, Spain');

    expect(footerBounce).toContain("variant?: 'pistachio' | 'dark'");
  });

  it('aplica Dual Editorial en Home y Light Editorial en Services usando componentes SRT v2.1.0 con theme="light"', () => {
    const homePage = fs.readFileSync(path.join(srcDir, 'pages/[lang]/index.astro'), 'utf-8');
    const homeSolutions = fs.readFileSync(path.join(srcDir, 'components/HomeSolutions.astro'), 'utf-8');
    const howWeWork = fs.readFileSync(path.join(srcDir, 'components/HowWeWork.astro'), 'utf-8');
    const servicesPage = fs.readFileSync(path.join(srcDir, 'components/services/ServicesPage.astro'), 'utf-8');
    const servicesHero = fs.readFileSync(path.join(srcDir, 'components/services/ServicesHero.astro'), 'utf-8');
    const flexPacks = fs.readFileSync(path.join(srcDir, 'components/services/FlexPacksSelector.astro'), 'utf-8');
    const fixedGrid = fs.readFileSync(path.join(srcDir, 'components/services/FixedProjectsGrid.astro'), 'utf-8');
    const retainers = fs.readFileSync(path.join(srcDir, 'components/services/RetainersCard.astro'), 'utf-8');
    const legalPage = fs.readFileSync(path.join(srcDir, 'components/legal/LegalPage.astro'), 'utf-8');

    expect(homePage).toContain('bg-canvasLight text-inkLight');
    expect(homePage).toContain('<ContactSection lang={lang} />');
    expect(servicesPage).toContain('bg-canvasLight text-inkLight');
    expect(servicesPage).toContain('<ContactSection lang={lang} />');
    expect(legalPage).toContain('<ContactSection lang={lang} />');

    expect(homeSolutions).toContain('<SolutionBentoCard');
    expect(homeSolutions).toContain('theme="light"');
    expect(howWeWork).toContain('<ProcessStepCard');
    expect(howWeWork).toContain('theme="light"');
    expect(servicesHero).toContain('<WavyUnderlineHeading');
    expect(servicesHero).toContain('theme="light"');

    expect(flexPacks).toContain('<PricingCard');
    expect(flexPacks).toContain('theme="light"');
    expect(fixedGrid).toContain('<PricingCard');
    expect(fixedGrid).toContain('theme="light"');
    expect(retainers).toContain('<PricingCard');
    expect(retainers).toContain('theme="light"');
  });

  it('erradica por completo colores obsoletos (#CCF586, #2D4A0A y pistachio-ink) en src/', () => {
    const legacyBrightGreen = '#CCF' + '586';
    const legacyDarkOlive = '#2D4' + 'A0A';
    const legacyToken = 'pistachio-' + 'ink';

    const files = walkDir(srcDir).filter((f) => !f.endsWith('.test.ts'));
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf-8');
      expect(content.toUpperCase(), `${file} contiene color obsoleto`).not.toContain(legacyBrightGreen);
      expect(content.toUpperCase(), `${file} contiene verde oliva prohibido`).not.toContain(legacyDarkOlive);
      expect(content.toLowerCase(), `${file} contiene token pistachio-ink`).not.toContain(legacyToken);
    }
  });

  it('elimina jerga pomposa en es.json y en.json y añade claves de footer de 4 columnas con paridad 1:1', () => {
    function collectStringValues(input: unknown): string[] {
      if (typeof input === 'string') return [input];
      if (Array.isArray(input)) return input.flatMap(collectStringValues);
      if (input && typeof input === 'object') {
        return Object.values(input).flatMap(collectStringValues);
      }
      return [];
    }

    const serialized = collectStringValues({ es, en }).join('\n');
    const bannedPhrases = [
      'Paradigma',
      'Desarrollo artesanal',
      'High-precision software craftsmanship',
      'Soberanía total',
      'sistemas soberanos',
      'Flex Pack',
      'Retainer',
      'rollover',
      'diagnóstico quirúrgico',
      'Surgical Single-Issue',
      'triaje',
      'triage',
      'deterministas',
      'sin opacidad comercial',
      'without commercial opacity',
      'coordenada solicitada',
      'requested coordinate',
    ];

    for (const phrase of bannedPhrases) {
      expect(serialized.toLowerCase(), `Aparece jerga prohibida: ${phrase}`).not.toContain(phrase.toLowerCase());
    }

    const requiredFooterKeys = [
      'col_nav',
      'col_services',
      'col_legal',
      'link_home',
      'link_turnkey',
      'link_packs',
      'link_audits',
      'link_monthly',
      'link_on_demand',
      'link_faq',
    ] as const;

    for (const key of requiredFooterKeys) {
      expect((es.footer as Record<string, string>)[key], `Falta footer.${key} en es.json`).toBeTruthy();
      expect((en.footer as Record<string, string>)[key], `Falta footer.${key} en en.json`).toBeTruthy();
    }
  });
});

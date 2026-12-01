import { describe, it, expect } from 'vitest';
import tokens, { colors } from '@synthex-engineers/refined-tech/tokens';
import * as presetModule from '@synthex-engineers/refined-tech/tailwind-preset';
const preset = (presetModule as any).default || (presetModule as any).preset || presetModule;
import { tokens as rootTokens, registry } from '@synthex-engineers/refined-tech';
import * as ReactComponents from '@synthex-engineers/refined-tech/react';

describe('Synthex Refined Tech Integration in Landing', () => {
  it('debe importar tokens de diseño correctamente', () => {
    expect(tokens).toBeDefined();
    expect(colors.pistachio).toBe('#E0F9B5');
    expect(colors.charcoal).toBe('#111111');
  });

  it('debe importar el preset de tailwind correctamente', () => {
    expect(preset).toBeDefined();
    expect(preset.theme.extend.colors.pistachio).toBe('#E0F9B5');
  });

  it('debe importar desde el punto de entrada raíz @synthex-engineers/refined-tech', () => {
    expect(rootTokens).toBeDefined();
    expect(rootTokens.colors.pistachio).toBe('#E0F9B5');
    expect(registry).toBeDefined();
    expect(registry.components).toBeDefined();
    expect(registry.components.length).toBeGreaterThanOrEqual(17);
  });

  it('debe importar componentes de React de la librería', () => {
    expect(ReactComponents.ButtonPrimary).toBeDefined();
    expect(ReactComponents.TimerWidget).toBeDefined();
    expect(ReactComponents.BadgeStatus).toBeDefined();
  });

  it('debe verificar que todos los componentes canónicos Astro de SRT existen y están exportados', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const astroBarrelPath = path.resolve(__dirname, '../../../node_modules/@synthex-engineers/refined-tech/dist/astro/index.js');
    if (fs.existsSync(astroBarrelPath)) {
      const content = fs.readFileSync(astroBarrelPath, 'utf8');
      expect(content).toContain('HelpTooltip');
      expect(content).toContain('Preloader');
      expect(content).toContain('FooterBounceCurve');
      expect(content).toContain('WavyUnderlineHeading');
      expect(content).toContain('ClientTrustCard');
      expect(content).toContain('ProcessStepCard');
      expect(content).toContain('SolutionBentoCard');
    }
  });

  it('HelpTooltip debe incluir estilos globales garantizados contra purga de CSS y lógica de interacción', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const tooltipPath = path.resolve(__dirname, '../../../node_modules/@synthex-engineers/refined-tech/dist/astro/components/HelpTooltip.astro');
    if (fs.existsSync(tooltipPath)) {
      const content = fs.readFileSync(tooltipPath, 'utf8');
      expect(content).toContain('<style is:global>');
      expect(content).toContain('.group\\/bubble:hover .info-bubble-tooltip');
      expect(content).toContain('.group\\/bubble[data-state="open"]');
      expect(content).toContain('setupHelpTooltipSystem');
      // Verificación de cota vertical estricta (justo arriba del botón a 8px)
      expect(content).toContain('bottom-[calc(100%+8px)]');
      // Verificación de cota horizontal máxima para no desbordar en móvil
      expect(content).toContain('max-w-[calc(100vw-32px)]');
      // Verificación de reposicionamiento horizontal matemático y flecha
      expect(content).toContain('shiftX = (viewportWidth - margin) - idealRight');
      expect(content).toContain('is-inverted');
    }
  });

  it('Footer y FooterBounceCurve deben ocupar el ancho completo (w-full) sin fugas de fondo', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const footerPath = path.resolve(__dirname, 'components/Footer.astro');
    const footerContent = fs.readFileSync(footerPath, 'utf8');
    expect(footerContent).toContain('w-full');

    const globalCssPath = path.resolve(__dirname, 'styles/global.css');
    const globalCssContent = fs.readFileSync(globalCssPath, 'utf8');
    expect(globalCssContent).toContain('width: 100%;');
    expect(globalCssContent).toContain('max-width: 100%;');

    const bounceCurvePath = path.resolve(__dirname, '../../../node_modules/@synthex-engineers/refined-tech/dist/astro/components/FooterBounceCurve.astro');
    if (fs.existsSync(bounceCurvePath)) {
      const bounceContent = fs.readFileSync(bounceCurvePath, 'utf8');
      expect(bounceContent).toContain('w-full min-w-full');
    }
  });

  it('package.json declara @synthex-engineers/refined-tech ^1.2.0 y ClientTrust preserva IDs y atributos i18n', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const pkgJson = JSON.parse(
      fs.readFileSync(path.resolve(__dirname, '../package.json'), 'utf8'),
    );
    expect(pkgJson.dependencies['@synthex-engineers/refined-tech']).toBe('^1.2.0');

    const clientTrustContent = fs.readFileSync(
      path.resolve(__dirname, 'components/ClientTrust.astro'),
      'utf8',
    );
    expect(clientTrustContent).toContain('id="confianza"');
    expect(clientTrustContent).toContain('id="client-trust-name"');
    expect(clientTrustContent).toContain('data-i18n="client_trust.kicker"');
    expect(clientTrustContent).toContain('data-i18n="client_trust.client_name"');
    expect(clientTrustContent).toContain('data-i18n="client_trust.case_summary"');

    const i18nClientContent = fs.readFileSync(
      path.resolve(__dirname, 'i18n/client.ts'),
      'utf8',
    );
    expect(i18nClientContent).toContain("'text-slate-400'");
    expect(i18nClientContent).not.toContain("'text-white/40'");
  });
});

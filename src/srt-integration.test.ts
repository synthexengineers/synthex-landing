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
});


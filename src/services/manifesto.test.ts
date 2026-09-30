import { describe, it, expect } from 'vitest';
import es from '../i18n/es.json';
import en from '../i18n/en.json';

describe('Manifiesto i18n y Reglas de Calidad Lingüística (F-BRD-03)', () => {
  const esManifesto = es.manifesto;
  const enManifesto = en.manifesto;

  it('cuenta con paridad estructural completa entre español e inglés', () => {
    expect(esManifesto).toBeDefined();
    expect(enManifesto).toBeDefined();

    expect(esManifesto.section_kicker).toBeTruthy();
    expect(enManifesto.section_kicker).toBeTruthy();
    expect(esManifesto.section_title).toBeTruthy();
    expect(enManifesto.section_title).toBeTruthy();
    expect(esManifesto.nav_aria_label).toBeTruthy();
    expect(enManifesto.nav_aria_label).toBeTruthy();
  });

  const acts: Array<'act_1' | 'act_2' | 'act_3'> = ['act_1', 'act_2', 'act_3'];
  const requiredKeys = [
    'num',
    'name',
    'title',
    'problem_label',
    'problem_text',
    'stance_label',
    'stance_text',
  ] as const;

  acts.forEach((actKey) => {
    describe(`Validación del ${actKey}`, () => {
      it('contiene todos los campos del contrato tipado en español y no están vacíos', () => {
        const act = esManifesto[actKey];
        expect(act).toBeDefined();
        requiredKeys.forEach((k) => {
          expect(act[k]).toBeDefined();
          expect(typeof act[k]).toBe('string');
          expect((act[k] as string).trim().length).toBeGreaterThan(0);
        });
      });

      it('contiene todos los campos del contrato tipado en inglés y no están vacíos', () => {
        const act = enManifesto[actKey];
        expect(act).toBeDefined();
        requiredKeys.forEach((k) => {
          expect(act[k]).toBeDefined();
          expect(typeof act[k]).toBe('string');
          expect((act[k] as string).trim().length).toBeGreaterThan(0);
        });
      });

      it('erradica cualquier glosa o aclaración en inglés entre paréntesis pegada al español', () => {
        const act = esManifesto[actKey];
        const fullSpanishText = `${act.title} ${act.problem_text} ${act.stance_text}`;

        // Busca patrones típicos de glosas de IA: "(Shift-Left)", "(Desktop)", "(Cross-fade)", "(Stacking Cards)"
        const parentheticalEnglishGloss = /\([A-Z][a-zA-Z- ]+\)/;
        expect(parentheticalEnglishGloss.test(fullSpanishText)).toBe(false);
      });

      it('erradica términos crípticos y clichés de IA prohibidos', () => {
        const act = esManifesto[actKey];
        const fullSpanishText = `${act.title} ${act.problem_text} ${act.stance_text}`.toLowerCase();

        const forbiddenTerms = [
          'bare metal',
          'holístico',
          'paradigma cuántico',
          'zero cloud lock-in',
          'pipeline local',
        ];

        forbiddenTerms.forEach((term) => {
          expect(fullSpanishText.includes(term)).toBe(false);
        });
      });
    });
  });
});

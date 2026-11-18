import { describe, it, expect } from 'vitest';
import es from '../i18n/es.json';
import en from '../i18n/en.json';
import { PALETTE_CATEGORIES } from '../config/palette';

describe('Plan Rediseño Landing SRT (v2) - Verificación Exhaustiva', () => {
  describe('1. Compromiso Nuclear del Hero (Transparencia Absoluta)', () => {
    it('el titular y subtítulo en español comunican transparencia absoluta e ingeniería', () => {
      expect(es.hero.headline_prefix).toContain('Ingeniería de software');
      expect(es.hero.headline_highlight).toBe('total transparencia.');
      expect(es.hero.subtitle).toContain('precios claros');
      expect(es.hero.subtitle).toContain('trato directo de ingeniero a ingeniero');
      expect(es.hero.subtitle).toContain('Sin letra pequeña');
    });

    it('el titular y subtítulo en inglés comunican total transparency', () => {
      expect(en.hero.headline_prefix).toContain('Software engineering');
      expect(en.hero.headline_highlight).toBe('total transparency.');
      expect(en.hero.subtitle).toContain('clear pricing');
      expect(en.hero.subtitle).toContain('direct engineer-to-engineer communication');
    });

    it('contiene los 3 compromisos alineados en ambos idiomas', () => {
      // Compromiso 1: Transparencia
      expect(es.hero.commitments.transparency_title).toBe('Transparencia absoluta');
      expect(es.hero.commitments.transparency_desc).toContain('Tarifas públicas');
      expect(en.hero.commitments.transparency_title).toBe('Absolute transparency');

      // Compromiso 2: Propiedad Total
      expect(es.hero.commitments.sovereignty_title).toBe('Propiedad total');
      expect(es.hero.commitments.sovereignty_desc).toContain('100% tuyos');
      expect(en.hero.commitments.sovereignty_title).toBe('Complete ownership');

      // Compromiso 3: Trato Directo
      expect(es.hero.commitments.direct_title).toBe('Trato directo con ingenieros');
      expect(es.hero.commitments.direct_desc).toContain('Cero intermediarios comerciales');
      expect(en.hero.commitments.direct_title).toBe('Direct engineer contact');
    });
  });

  describe('2. Client Trust (SD-M GmbH)', () => {
    it('cuenta con la sección client_trust en español e inglés con textos sénior', () => {
      expect(es.client_trust).toBeDefined();
      expect(en.client_trust).toBeDefined();

      expect(es.client_trust.client_name).toBe('SD-M GmbH');
      expect(en.client_trust.client_name).toBe('SD-M GmbH');

      expect(es.client_trust.client_location).toBe('Darmstadt, Alemania');
      expect(en.client_trust.client_location).toBe('Darmstadt, Germany');

      expect(es.client_trust.title).toBe(
        'Ingeniería y ciberseguridad auditada en entornos financieros europeos'
      );
      expect(es.client_trust.title).not.toContain('Empresas que confían en Synthex');

      expect(en.client_trust.title).toBe(
        'Audited engineering and cybersecurity in European financial environments'
      );
      expect(en.client_trust.title).not.toContain('Companies that trust Synthex');
    });
  });

  describe('3. Home Solutions (2 Pilares Técnicos)', () => {
    it('define con precisión los dos pilares: Desarrollo y Ciberseguridad', () => {
      expect(es.solutions).toBeDefined();
      expect(en.solutions).toBeDefined();

      // Pilar 1: Desarrollo
      expect(es.solutions.software.title).toBe('Ingeniería y Desarrollo de Software');
      expect(es.solutions.software.item_1).toBeTruthy();
      expect(es.solutions.software.item_2).toBeTruthy();
      expect(es.solutions.software.item_3).toBeTruthy();
      expect(es.solutions.software.cta).toBeTruthy();

      // Pilar 2: Ciberseguridad
      expect(es.solutions.security.title).toBe('Ciberseguridad Ofensiva & DevSecOps');
      expect(es.solutions.security.item_1).toBeTruthy();
      expect(es.solutions.security.item_2).toBeTruthy();
      expect(es.solutions.security.item_3).toBeTruthy();
      expect(es.solutions.security.cta).toBeTruthy();
    });

    it('mantiene paridad 1:1 en solutions entre español e inglés', () => {
      expect(en.solutions.software.title).toBe('Software Engineering & Development');
      expect(en.solutions.security.title).toBe('Offensive Cybersecurity & DevSecOps');
      expect(en.solutions.software.cta).toBeTruthy();
      expect(en.solutions.security.cta).toBeTruthy();
    });
  });

  describe('4. Cómo Trabajamos (3 Pasos Claros y Badges Localizados)', () => {
    it('define exactamente los 3 pasos pragmáticos sin jerga de IA y con badges i18n', () => {
      const hww = es.how_we_work;
      expect(hww).toBeDefined();

      expect(hww.step_1_num).toBe('01');
      expect(hww.step_1_title).toBe('Diagnóstico y alcance cerrado');
      expect(hww.step_1_desc).toContain('presupuesto cerrado');
      expect(hww.step_1_badge).toBe('Presupuesto cerrado');

      expect(hww.step_2_num).toBe('02');
      expect(hww.step_2_title).toBe('Ingeniería y pruebas rigurosas');
      expect(hww.step_2_desc).toContain('código blindado');
      expect(hww.step_2_desc).toContain('pruebas automatizadas continuas');
      expect(hww.step_2_desc).toContain('cero deuda técnica');
      expect(hww.step_2_badge).toBe('Pruebas automáticas y código blindado');

      expect(hww.step_3_num).toBe('03');
      expect(hww.step_3_title).toBe('Puesta en marcha y entrega completa');
      expect(hww.step_3_desc).toContain('100% en tus manos');
      expect(hww.step_3_badge).toBe('Cero ataduras técnicas');
    });

    it('cuenta con paridad en inglés para how_we_work incluyendo badges', () => {
      const hwwEn = en.how_we_work;
      expect(hwwEn).toBeDefined();

      expect(hwwEn.step_1_num).toBe('01');
      expect(hwwEn.step_1_title).toBe('Diagnostic and fixed scope');
      expect(hwwEn.step_1_badge).toBe('Fixed scope & budget');

      expect(hwwEn.step_2_num).toBe('02');
      expect(hwwEn.step_2_title).toBe('Rigorous engineering and testing');
      expect(hwwEn.step_2_desc).toContain('hardened code');
      expect(hwwEn.step_2_desc).toContain('continuous automated testing');
      expect(hwwEn.step_2_desc).toContain('zero technical debt');
      expect(hwwEn.step_2_badge).toBe('Automated tests & hardened code');

      expect(hwwEn.step_3_num).toBe('03');
      expect(hwwEn.step_3_title).toBe('Deployment and complete handover');
      expect(hwwEn.step_3_badge).toBe('Zero technical lock-in');
    });
  });

  describe('5. Catálogo de Servicios y Pestañas Reestructuradas', () => {
    it('las pestañas de navegación incluyen los 2 pilares y soporte bajo demanda', () => {
      expect(es.services.nav_tabs.engineering).toBe('Ingeniería & Desarrollo');
      expect(es.services.nav_tabs.cybersecurity).toBe('Ciberseguridad & Auditorías');
      expect(es.services.nav_tabs.on_demand).toBe('Soporte Bajo Demanda');

      expect(en.services.nav_tabs.engineering).toBe('Software Engineering & Dev');
      expect(en.services.nav_tabs.cybersecurity).toBe('Cybersecurity & Audits');
      expect(en.services.nav_tabs.on_demand).toBe('On-Demand Support');
    });

    it('Pilar 1 (packs) define proyectos a medida y modernización', () => {
      expect(es.services.packs.turnkey_title).toContain('desarrollo a medida');
      expect(es.services.packs.turnkey_desc).toBeTruthy();
      expect(es.services.packs.turnkey_cta).toBeTruthy();

      expect(en.services.packs.turnkey_title).toContain('Custom development');
      expect(en.services.packs.turnkey_desc).toBeTruthy();
      expect(en.services.packs.turnkey_cta).toBeTruthy();
    });
  });

  describe('6. Desconexión de Terminal Interactiva y Orden de Navegación', () => {
    it('PALETTE_CATEGORIES no contiene la acción open-terminal', () => {
      const allItems = PALETTE_CATEGORIES.flatMap((c) => c.items);
      const terminalAction = allItems.find((item) => item.customAction === 'open-terminal');
      expect(terminalAction).toBeUndefined();
    });

    it('PALETTE_CATEGORIES sitúa Cómo trabajamos (#como-trabajamos) antes de Estudio (#estudio)', () => {
      const quickNavItems = PALETTE_CATEGORIES.find((c) => c.id === 'quick_nav')?.items || [];
      const howIndex = quickNavItems.findIndex((item) => item.id === 'nav-how-we-work');
      const studyIndex = quickNavItems.findIndex((item) => item.id === 'nav-study');

      expect(howIndex).toBeGreaterThan(-1);
      expect(studyIndex).toBeGreaterThan(-1);
      expect(howIndex).toBeLessThan(studyIndex);
    });

    it('Navbar cuenta con badge de tarifas localizado', () => {
      expect(es.nav.rates_badge).toBe('Tarifas');
      expect(en.nav.rates_badge).toBe('Rates');
    });

    it('Bento Card Focal cuenta con etiqueta de artesanía localizada', () => {
      expect(es.bento.card_focal.craftsmanship_label).toBe('Desarrollo artesanal de precisión');
      expect(en.bento.card_focal.craftsmanship_label).toBe('High-precision software craftsmanship');
    });
  });
});

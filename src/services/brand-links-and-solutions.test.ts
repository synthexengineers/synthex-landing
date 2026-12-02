import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { SITE_CONFIG } from '../config/site';
import { PALETTE_CATEGORIES } from '../config/palette';
import { getLocalizedServicesRoute } from '../config/services';
import es from '../i18n/es.json';
import en from '../i18n/en.json';

describe('Bloque 4: Enlaces Corporativos LinkedIn, Deep-Links de Soluciones y Copy Unificado', () => {
  describe('1. Configuración centralizada (src/config/site.ts)', () => {
    it('incluye linkedinCompany y linkedin personal en SITE_CONFIG.links', () => {
      const links = SITE_CONFIG.links as Record<string, string>;

      expect(links.linkedinCompany).toBe('https://www.linkedin.com/company/synthex-engineers/');
      expect(links.linkedin).toBe('https://www.linkedin.com/in/danielmarchenajimenez/');
      expect(links.github).toBe('https://github.com/mininh1206');
      expect(links.portfolio).toBe('https://mininh.es/');
    });
  });

  describe('2. Schema.org JSON-LD en Layout.astro', () => {
    it('incluye únicamente linkedinCompany en sameAs de Organization sin enlaces personales', () => {
      const layoutPath = path.resolve(__dirname, '../layouts/Layout.astro');
      const layoutContent = fs.readFileSync(layoutPath, 'utf-8');

      const sameAsMatch = layoutContent.match(/sameAs:\s*\[([\s\S]*?)\]/);
      expect(sameAsMatch, 'No se encontró el array sameAs en Layout.astro').not.toBeNull();

      const sameAsBlock = sameAsMatch![1];
      const hasCompanyLinkedin =
        sameAsBlock.includes('SITE_CONFIG.links.linkedinCompany') ||
        sameAsBlock.includes('https://www.linkedin.com/company/synthex-engineers/');

      expect(hasCompanyLinkedin, 'Falta linkedinCompany en sameAs de Layout.astro').toBe(true);
      expect(sameAsBlock, 'No debe incluir github en sameAs').not.toContain('SITE_CONFIG.links.github');
      expect(sameAsBlock, 'No debe incluir URL github en sameAs').not.toContain('https://github.com/mininh1206');
      expect(sameAsBlock, 'No debe incluir portfolio en sameAs').not.toContain('SITE_CONFIG.links.portfolio');
      expect(sameAsBlock, 'No debe incluir URL portfolio en sameAs').not.toContain('https://mininh.es');
      expect(sameAsBlock, 'No debe incluir linkedin personal en sameAs').not.toMatch(/\bSITE_CONFIG\.links\.linkedin\b/);
      expect(sameAsBlock, 'No debe incluir URL linkedin personal en sameAs').not.toContain(
        'https://www.linkedin.com/in/danielmarchenajimenez/'
      );
    });
  });

  describe('3. Enlace LinkedIn corporativo en FooterBottomBar.astro', () => {
    it('enlaza el botón LinkedIn del footer a la página de empresa SITE_CONFIG.links.linkedinCompany', () => {
      const footerBarPath = path.resolve(__dirname, '../components/footer/FooterBottomBar.astro');
      const footerBarContent = fs.readFileSync(footerBarPath, 'utf-8');

      expect(footerBarContent).toContain('href={SITE_CONFIG.links.linkedinCompany}');
    });
  });

  describe('4. Deep-links precisos en HomeSolutions.astro', () => {
    it('enlaza las tarjetas de Ingeniería y Ciberseguridad a #panel-turnkey y #panel-cybersecurity', () => {
      const solutionsPath = path.resolve(__dirname, '../components/HomeSolutions.astro');
      const solutionsContent = fs.readFileSync(solutionsPath, 'utf-8');

      const softwareCardMatch = solutionsContent.match(
        /title=\{t\.solutions\.software\.title\}[\s\S]*?ctaHref=\{([^\r\n]+)\}/
      );
      const securityCardMatch = solutionsContent.match(
        /title=\{t\.solutions\.security\.title\}[\s\S]*?ctaHref=\{([^\r\n]+)\}/
      );

      expect(softwareCardMatch, 'No se encontró ctaHref para el pilar de software').not.toBeNull();
      expect(securityCardMatch, 'No se encontró ctaHref para el pilar de seguridad').not.toBeNull();

      expect(softwareCardMatch![1]).toContain('${servicesUrl}#panel-turnkey');
      expect(securityCardMatch![1]).toContain('${servicesUrl}#panel-cybersecurity');
    });

    it('verifica que ServicesTabManager.astro soporta ambos destinos de ancla/hash', () => {
      const tabManagerPath = path.resolve(__dirname, '../components/services/ServicesTabManager.astro');
      const tabManagerContent = fs.readFileSync(tabManagerPath, 'utf-8');

      expect(tabManagerContent).toContain('id="panel-turnkey"');
      expect(tabManagerContent).toContain('id="panel-cybersecurity"');
      expect(tabManagerContent).toContain('hash === "panel-turnkey"');
      expect(tabManagerContent).toContain('hash === "panel-cybersecurity"');
    });
  });

  describe('5. Copy unificado en diccionarios i18n (es.json y en.json)', () => {
    it('actualiza solutions.section_desc en español e inglés', () => {
      expect(es.solutions.section_desc).toBe(
        'No solo detectamos vulnerabilidades en un informe: tenemos la ingeniería de software para construir y blindar la solución directamente en el código.'
      );
      expect(en.solutions.section_desc).toBe(
        "We don't just flag vulnerabilities in a report: we have the software engineering to build and harden the fix directly in your code."
      );
    });

    it('actualiza solutions.software.cta en español e inglés', () => {
      expect(es.solutions.software.cta).toBe('Explorar proyectos a medida y bolsas de horas');
      expect(en.solutions.software.cta).toBe('Explore custom projects and hour packs');
    });

    it('mantiene aislamiento de marca sin referencias prohibidas a productos verticales', () => {
      const serialized = JSON.stringify({ es, en }).toLowerCase();
      expect(serialized).not.toMatch(/synthex\s+gym/);
      expect(serialized).not.toMatch(/\bgimnasios?\b/);
      expect(serialized).not.toMatch(/\btornos?\b/);
    });
  });

  describe('6. Nuevo Copy B2B, Partners & Marca Blanca y Tono Positivo en Servicios', () => {
    it('actualiza hero.subtitle y services.packs.turnkey_desc para empresas y agencias partner en marca blanca', () => {
      expect(es.hero.subtitle).toContain('modernizamos');
      expect(es.hero.subtitle).toContain('agencias partner en marca blanca');
      expect(en.hero.subtitle).toContain('modernize');
      expect(en.hero.subtitle).toContain('white-label partner agencies');

      expect(es.services.packs.turnkey_desc).toContain('marca blanca');
      expect(es.services.packs.turnkey_desc).toContain('agencias y consultoras');
      expect(en.services.packs.turnkey_desc).toContain('white-label engineering partner');
      expect(en.services.packs.turnkey_desc).toContain('agencies and consultancies');

      expect(es.command_palette.placeholder).toBe('Buscar en Synthex o calcular...');
      expect(en.command_palette.placeholder).toBe('Search Synthex or calculate...');
    });

    it('actualiza bento.card_focal manteniendo craftsmanship_label intacto', () => {
      expect(es.bento.card_focal.title).toBe(
        'Ingeniería que resuelve el problema desde la raíz, no con parches.'
      );
      expect(es.bento.card_focal.desc).toContain('ciberseguridad ofensiva');
      expect(es.bento.card_focal.feature_1_title).toBe('Ingeniería + Seguridad');
      expect(es.bento.card_focal.feature_1_desc).toBe(
        'Detectamos el fallo en la auditoría y construimos la solución en tu código sin intermediarios.'
      );
      expect(es.bento.card_focal.craftsmanship_label).toBe('Ingeniería de software');

      expect(en.bento.card_focal.title).toBe(
        'Engineering that solves problems at the root, not with patches.'
      );
      expect(en.bento.card_focal.desc).toContain('offensive cybersecurity');
      expect(en.bento.card_focal.feature_1_title).toBe('Engineering + Security');
      expect(en.bento.card_focal.feature_1_desc).toBe(
        'We find the flaw in the audit and build the fix directly in your codebase without middlemen.'
      );
      expect(en.bento.card_focal.craftsmanship_label).toBe('Software engineering');
    });

    it('transforma bento.card_palette a Partners & Marca Blanca con paridad ES/EN conservando swatches', () => {
      expect(es.bento.card_palette.badge).toBe('Partners & Marca Blanca');
      expect(es.bento.card_palette.title).toBe('Tu brazo técnico para agencias y estudios');
      expect(es.bento.card_palette.desc).toBe(
        'Cubrimos la ciberseguridad y la ingeniería compleja de tus clientes sin ampliar tu plantilla fija.'
      );
      expect(es.bento.card_palette.p1_title).toBe('NDA y 0% conflicto comercial');
      expect(es.bento.card_palette.p1_desc).toBe(
        'Actuamos bajo tu marca o como tu equipo técnico; nunca captamos a tus clientes.'
      );
      expect(es.bento.card_palette.p2_title).toBe('15%–20% de margen directo');
      expect(es.bento.card_palette.p2_desc).toBe(
        'Tarifas preferentes en auditorías web/API, adecuación NIS2 y desarrollo a medida.'
      );
      expect(es.bento.card_palette.p3_title).toBe('Cualquier stack web o móvil');
      expect(es.bento.card_palette.p3_desc).toBe(
        'Desde e-commerce y portales corporativos hasta APIs en Go/.NET y apps en Flutter.'
      );
      expect(es.bento.card_palette.cta).toBe('Consultar acuerdo de partner →');
      expect(es.bento.card_palette.swatch_charcoal).toBeTruthy();
      expect(es.bento.card_palette.copied).toBeTruthy();

      expect(en.bento.card_palette.badge).toBe('White-Label Partners');
      expect(en.bento.card_palette.title).toBe('Technical partner for agencies & studios');
      expect(en.bento.card_palette.desc).toBe(
        'We cover cybersecurity and complex engineering for your clients without expanding your fixed payroll.'
      );
      expect(en.bento.card_palette.p1_title).toBe('NDA & 0% commercial conflict');
      expect(en.bento.card_palette.p1_desc).toBe(
        'We operate under your brand or as your technical team; we never poach your clients.'
      );
      expect(en.bento.card_palette.p2_title).toBe('15%–20% direct partner margin');
      expect(en.bento.card_palette.p2_desc).toBe(
        'Partner rates on web/API security audits, NIS2 compliance, and custom development.'
      );
      expect(en.bento.card_palette.p3_title).toBe('Any web or mobile stack');
      expect(en.bento.card_palette.p3_desc).toBe(
        'From e-commerce and corporate portals to Go/.NET APIs and Flutter mobile apps.'
      );
      expect(en.bento.card_palette.cta).toBe('Inquire about partnership →');
      expect(en.bento.card_palette.swatch_charcoal).toBeTruthy();
      expect(en.bento.card_palette.copied).toBeTruthy();
    });

    it('actualiza bento.card_standards.certification_badge a Estándares aplicados / Aligned standards', () => {
      expect(es.bento.card_standards.certification_badge).toBe('Estándares aplicados');
      expect(en.bento.card_standards.certification_badge).toBe('Aligned standards');
    });

    it('especifica plazos de 7–10 días en services.fixed.items y copy claro en NIS2 / ENS', () => {
      expect(es.services.fixed.items.web_api.scope).toContain('7–10 días laborables');
      expect(es.services.fixed.items.full_stack.scope).toContain('7–10 días laborables');
      expect(es.services.fixed.items.nis2_ens.scope).toContain('7–10 días laborables');
      expect(es.services.fixed.items.nis2_ens.subtitle).toContain('ransomware');
      expect(es.services.fixed.items.nis2_ens.subtitle).toContain('NIS2 / ENS');

      expect(en.services.fixed.items.web_api.scope).toContain('7–10 business days');
      expect(en.services.fixed.items.full_stack.scope).toContain('7–10 business days');
      expect(en.services.fixed.items.nis2_ens.scope).toContain('7–10 business days');
      expect(en.services.fixed.items.nis2_ens.subtitle).toContain('ransomware');
      expect(en.services.fixed.items.nis2_ens.subtitle).toContain('NIS2 / ENS');
    });

    it('usa tono positivo orientado a servicio en services.on_demand sin frases de rechazo', () => {
      expect(es.services.on_demand.warning_title).toBe(
        'Evaluación técnica previa para garantizar respuesta inmediata'
      );
      expect(es.services.on_demand.warning_desc).toContain('inferiores a 4 horas');
      expect(es.services.on_demand.warning_desc).toContain('agencias partner');
      expect(es.services.on_demand.warning_desc.toLowerCase()).not.toContain('rechazar');

      expect(en.services.on_demand.warning_title).toBe(
        'Prior technical assessment to guarantee immediate response'
      );
      expect(en.services.on_demand.warning_desc).toContain('sub-4-hour');
      expect(en.services.on_demand.warning_desc).toContain('partner agencies');
      expect(en.services.on_demand.warning_desc.toLowerCase()).not.toContain('decline');
    });

    it('simplifica los textos del formulario de contacto B2B en es.json y en.json', () => {
      expect(es.contact.title).toBe('Hablemos de tu proyecto o alianza.');
      expect(es.contact.desc).toContain('marca blanca');
      expect(es.contact.form.name_label).toBe('Nombre');
      expect(es.contact.form.org_label).toBe('Empresa');
      expect(es.contact.form.context_label).toBe('Mensaje');
      expect(es.contact.form.submit_btn).toBe('Enviar mensaje');

      expect(en.contact.title).toBe("Let's discuss your project or partnership.");
      expect(en.contact.desc).toContain('white-label technical partner');
      expect(en.contact.form.name_label).toBe('Name');
      expect(en.contact.form.org_label).toBe('Company');
      expect(en.contact.form.context_label).toBe('Message');
      expect(en.contact.form.submit_btn).toBe('Send message');
    });
  });

  describe('7. Footer minimalista en ContactCard.astro', () => {
    it('contiene título, subtítulo, 4 campos visibles + subject oculto, sin guarantees, section_kicker ni Gmail ↗', () => {
      const contactCardPath = path.resolve(__dirname, '../components/footer/ContactCard.astro');
      const contactCardContent = fs.readFileSync(contactCardPath, 'utf-8');

      expect(contactCardContent).toContain('contact.title');
      expect(contactCardContent).toContain('contact.desc');
      expect(contactCardContent).not.toContain('contact.guarantees');
      expect(contactCardContent).not.toContain('contact.section_kicker');
      expect(contactCardContent).not.toContain('Gmail ↗');

      const formMatch = contactCardContent.match(/<form\b[\s\S]*?<\/form>/i);
      expect(formMatch, 'No se encontró el bloque <form> en ContactCard.astro').not.toBeNull();
      const formBlock = formMatch![0];

      const subjectInputMatch = formBlock.match(/<input\b[^>]*\bname=["']subject["'][^>]*>/i);
      expect(subjectInputMatch, 'Falta el campo subject en ContactCard.astro').not.toBeNull();
      expect(subjectInputMatch![0]).toMatch(/\btype=["']hidden["']/i);

      const controlTags = [...formBlock.matchAll(/<(input|textarea)\b([^>]*)>/gi)];
      const visibleControls = controlTags.filter((match) => {
        const attrs = match[2];
        const isHiddenType = /\btype=["']hidden["']/i.test(attrs);
        const isHoneypot = /\bname=["']bot-field["']/i.test(attrs);
        return !isHiddenType && !isHoneypot;
      });

      expect(visibleControls).toHaveLength(4);
      const visibleNames = visibleControls.map((m) => {
        const nameMatch = m[2].match(/\bname=["']([^"']+)["']/i);
        return nameMatch?.[1];
      });
      expect(visibleNames).toHaveLength(4);
      expect(new Set(visibleNames)).toEqual(new Set(['name', 'email', 'organization', 'context']));
    });
  });

  describe('8. CommandPalette.astro estilo Spotlight puro', () => {
    it('mantiene #cmd-palette-results oculto inicialmente, elimina Synthex Command y retira theme_tokens', () => {
      const palettePath = path.resolve(__dirname, '../components/CommandPalette.astro');
      const paletteContent = fs.readFileSync(palettePath, 'utf-8');

      const resultsDivMatch = paletteContent.match(/<div\b[^>]*\bid=["']cmd-palette-results["'][^>]*>/i);
      expect(resultsDivMatch, 'No se encontró #cmd-palette-results en CommandPalette.astro').not.toBeNull();
      expect(resultsDivMatch![0]).toMatch(/\bclass=["'][^"']*\bhidden\b[^"']*["']/i);

      expect(paletteContent).not.toContain('Synthex Command');

      const themeTokensCategory = PALETTE_CATEGORIES.find((cat) => cat.id === 'theme_tokens');
      expect(themeTokensCategory).toBeUndefined();
    });
  });

  describe('9. Correcciones Críticas UI/UX y B2B (Auditoría Oleada 2)', () => {
    it('Hero.astro atenúa el glow ambiental a bg-brand-pistachio/5 y protege la flecha ↓ en i18n', () => {
      const heroPath = path.resolve(__dirname, '../components/Hero.astro');
      const heroContent = fs.readFileSync(heroPath, 'utf-8');

      expect(heroContent).toContain('bg-brand-pistachio/5');
      expect(heroContent).toMatch(/<span[^>]*data-i18n=["']hero\.cta_how_we_work["'][^>]*>/);
    });

    it('CommandPalette.astro usa z-[9990], contiene #copy-toast global y mejora contraste WCAG AA', () => {
      const palettePath = path.resolve(__dirname, '../components/CommandPalette.astro');
      const paletteContent = fs.readFileSync(palettePath, 'utf-8');
      const bentoPalettePath = path.resolve(__dirname, '../components/bento/BentoCardPalette.astro');
      const bentoPaletteContent = fs.readFileSync(bentoPalettePath, 'utf-8');

      expect(paletteContent).toContain('z-[9990]');
      expect(paletteContent).toContain('id="copy-toast"');
      expect(paletteContent).not.toContain('text-white/40');
      expect(bentoPaletteContent).not.toContain('id="copy-toast"');
    });

    it('FooterBottomBar.astro y BentoCardFocal.astro cumplen contraste AA y a11y', () => {
      const footerBarContent = fs.readFileSync(
        path.resolve(__dirname, '../components/footer/FooterBottomBar.astro'),
        'utf-8'
      );
      const bentoFocalContent = fs.readFileSync(
        path.resolve(__dirname, '../components/bento/BentoCardFocal.astro'),
        'utf-8'
      );

      expect(footerBarContent).not.toContain('text-brand-charcoal/50');
      expect(bentoFocalContent).toContain('aria-hidden="true"');
      expect(bentoFocalContent).not.toContain('text-white/40');
    });

    it('ContactCard.astro restaura el texto Enviar mensaje / Send message tras envío y soporta #footer-contact-topic-badge', () => {
      const contactCardContent = fs.readFileSync(
        path.resolve(__dirname, '../components/footer/ContactCard.astro'),
        'utf-8'
      );
      const contactSectionContent = fs.readFileSync(
        path.resolve(__dirname, '../components/ContactSection.astro'),
        'utf-8'
      );
      expect(contactCardContent).toContain('isEn ? "Send message" : "Enviar mensaje"');
      expect(contactCardContent).toContain('id="footer-contact-topic-badge"');
    });

    it('es.json y en.json documentan ampliación >20 endpoints y retesting 30d en NIS2/ENS', () => {
      expect(es.services.fixed.items.web_api.scope).toContain('20 endpoints');
      expect(es.services.fixed.items.web_api.scope).toMatch(/ampliaci[óo]n modular/i);
      expect(es.services.fixed.items.nis2_ens.deliverables.join(' ').toLowerCase()).toContain('retesting a 30 días incluido');

      expect(en.services.fixed.items.web_api.scope).toContain('20 endpoints');
      expect(en.services.fixed.items.web_api.scope).toMatch(/modular expansion/i);
      expect(en.services.fixed.items.nis2_ens.deliverables.join(' ').toLowerCase()).toContain('30-day retesting included');
    });
  });

  describe('10. Privacidad, Rutas Legales, Caso SD-M, Muestra Pericial y Banner Partner Marca Blanca', () => {
    it('PALETTE_CATEGORIES no expone synthexengineers@gmail.com ni contact-mail-copy y contact-mail-open apunta a #contacto', () => {
      const serialized = JSON.stringify(PALETTE_CATEGORIES);
      expect(serialized).not.toContain('synthexengineers@gmail.com');

      const allItems = PALETTE_CATEGORIES.flatMap((cat) => cat.items);
      const copyMailItem = allItems.find((item) => item.id === 'contact-mail-copy');
      expect(copyMailItem).toBeUndefined();

      const openMailItem = allItems.find((item) => item.id === 'contact-mail-open');
      expect(openMailItem).toBeDefined();
      expect(openMailItem!.href).toBe('#contacto');
    });

    it('existen las rutas legales ES/EN, LegalPage.astro con #aviso-legal/#privacidad/#terminos y mapeo i18n /es/legal/ <-> /en/legal/', () => {
      const esLegalPagePath = path.resolve(__dirname, '../pages/es/legal.astro');
      const enLegalPagePath = path.resolve(__dirname, '../pages/en/legal.astro');
      const legalComponentPath = path.resolve(__dirname, '../components/legal/LegalPage.astro');

      expect(fs.existsSync(esLegalPagePath), 'Falta src/pages/es/legal.astro').toBe(true);
      expect(fs.existsSync(enLegalPagePath), 'Falta src/pages/en/legal.astro').toBe(true);
      expect(fs.existsSync(legalComponentPath), 'Falta src/components/legal/LegalPage.astro').toBe(true);

      const legalContent = fs.readFileSync(legalComponentPath, 'utf-8');
      expect(legalContent).toMatch(/id=["']aviso-legal["']/);
      expect(legalContent).toMatch(/id=["']privacidad["']/);
      expect(legalContent).toMatch(/id=["']terminos["']/);

      expect(getLocalizedServicesRoute('/es/legal/', 'en')).toBe('/en/legal/');
      expect(getLocalizedServicesRoute('/en/legal/', 'es')).toBe('/es/legal/');
    });

    it('FooterBottomBar.astro enlaza únicamente a linkedinCompany y a /legal/ sin GitHub ni Portfolio', () => {
      const footerBarPath = path.resolve(__dirname, '../components/footer/FooterBottomBar.astro');
      const footerBarContent = fs.readFileSync(footerBarPath, 'utf-8');

      expect(footerBarContent).toContain('SITE_CONFIG.links.linkedinCompany');
      expect(footerBarContent).toContain('/legal/');
      expect(footerBarContent).not.toContain('SITE_CONFIG.links.github');
      expect(footerBarContent).not.toContain('SITE_CONFIG.links.portfolio');
    });

    it('ContactCard.astro enlaza a /legal/#privacidad con aviso discreto debajo del botón de envío', () => {
      const contactCardPath = path.resolve(__dirname, '../components/footer/ContactCard.astro');
      const contactCardContent = fs.readFileSync(contactCardPath, 'utf-8');

      expect(contactCardContent).toContain('/legal/#privacidad');
      expect(contactCardContent).toContain('contact.form.privacy_notice_prefix');
      expect(contactCardContent).toContain('contact.form.privacy_notice_link');

      const submitBtnIndex = contactCardContent.indexOf('id="footer-contact-submit-btn"');
      const privacyNoticeIndex = contactCardContent.lastIndexOf('contact.form.privacy_notice_link');
      expect(submitBtnIndex).toBeGreaterThan(-1);
      expect(privacyNoticeIndex).toBeGreaterThan(submitBtnIndex);
    });

    it('ClientTrust.astro consume exclusivamente t.client_trust de i18n sin textos de fallback inline, con kicker Caso en producción, logo diferenciado a la izquierda, nombre y descripción a la derecha y tarjeta clicable hacia sd-kpi.com', () => {
      const clientTrustPath = path.resolve(__dirname, '../components/ClientTrust.astro');
      const clientTrustContent = fs.readFileSync(clientTrustPath, 'utf-8');

      // Cero textos de fallback inline en el frontmatter de ClientTrust.astro
      expect(clientTrustContent).not.toContain('as Record<string, string>');
      expect(clientTrustContent).not.toContain('ct.kicker ??');
      expect(clientTrustContent).not.toContain('ct.case_summary ??');

      // Claves requeridas en la tarjeta minimalista según el boceto
      expect(clientTrustContent).toContain('data-i18n="client_trust.kicker"');
      expect(clientTrustContent).toContain('data-i18n="client_trust.client_name"');
      expect(clientTrustContent).toContain('data-i18n="client_trust.case_summary"');
      expect(clientTrustContent).toContain('href="https://sd-kpi.com/"');
      expect(clientTrustContent).not.toContain('Empresas que confían');

      // Kicker exacto en i18n
      expect(es.client_trust.kicker).toBe('Caso en producción');
      expect(en.client_trust.kicker).toBe('Production case study');

      // Nombre y descripción de impacto en i18n
      expect(es.client_trust.client_name).toBe('SD-M GmbH');
      expect(en.client_trust.client_name).toBe('SD-M GmbH');
      expect(es.client_trust.case_summary).toBe(
        'Ingeniería, evolución arquitectónica y refuerzo de seguridad de servicios cloud (.NET y PostgreSQL) y verificación criptográfica de identidad OpenID Connect (OIDC) para infraestructura de datos ESG utilizada por inversores institucionales.'
      );
      expect(en.client_trust.case_summary).toBe(
        'Engineering, architectural evolution, and hardening of cloud services (.NET and PostgreSQL) and OpenID Connect (OIDC) cryptographic identity verification for ESG data infrastructure used by institutional investors.'
      );
    });

    it('ServicesTabManager.astro incluye #partner-program-banner, FixedProjectsGrid incluye sample_report_cta y FAQ tiene 7 preguntas', () => {
      const tabManagerPath = path.resolve(__dirname, '../components/services/ServicesTabManager.astro');
      const tabManagerContent = fs.readFileSync(tabManagerPath, 'utf-8');
      expect(tabManagerContent).toMatch(/id=["']partner-program-banner["']/);

      const fixedGridPath = path.resolve(__dirname, '../components/services/FixedProjectsGrid.astro');
      const fixedGridContent = fs.readFileSync(fixedGridPath, 'utf-8');
      expect(fixedGridContent).toContain('sample_report_cta');

      expect(es.services.faq.items).toHaveLength(7);
      expect(en.services.faq.items).toHaveLength(7);
      expect(es.services.faq.items[6].question).toMatch(/Marca Blanca/i);
      expect(en.services.faq.items[6].question).toMatch(/White-Label/i);

      expect(es.services.partner_banner).toBeDefined();
      expect(en.services.partner_banner).toBeDefined();
      expect(es.legal).toBeDefined();
      expect(en.legal).toBeDefined();
    });

    it('ServicesHero.astro y LegalPage.astro contienen id="hero" para que funcione Volver arriba ↑', () => {
      const servicesHeroContent = fs.readFileSync(
        path.resolve(__dirname, '../components/services/ServicesHero.astro'),
        'utf-8'
      );
      const legalPageContent = fs.readFileSync(
        path.resolve(__dirname, '../components/legal/LegalPage.astro'),
        'utf-8'
      );

      expect(servicesHeroContent).toMatch(/\bid=["']hero["']/);
      expect(legalPageContent).toMatch(/\bid=["']hero["']/);
    });

    it('ServicesTabManager.astro sitúa #panel-packs junto a <FlexPacksSelector y #panel-retainers junto a <RetainersCard', () => {
      const tabManagerContent = fs.readFileSync(
        path.resolve(__dirname, '../components/services/ServicesTabManager.astro'),
        'utf-8'
      );

      const panelTurnkeyIdx = tabManagerContent.search(/\bid=["']panel-turnkey["']/);
      const turnkeyCtaIdx = tabManagerContent.indexOf('services.packs.turnkey_cta');
      const panelPacksIdx = tabManagerContent.search(/\bid=["']panel-packs["']/);
      const flexPacksIdx = tabManagerContent.indexOf('<FlexPacksSelector');

      expect(panelTurnkeyIdx).toBeGreaterThan(-1);
      expect(turnkeyCtaIdx).toBeGreaterThan(panelTurnkeyIdx);
      expect(panelPacksIdx).toBeGreaterThan(turnkeyCtaIdx);
      expect(flexPacksIdx).toBeGreaterThan(panelPacksIdx);

      const panelFixedIdx = tabManagerContent.search(/\bid=["']panel-fixed["']/);
      const fixedGridIdx = tabManagerContent.indexOf('<FixedProjectsGrid');
      const panelRetainersIdx = tabManagerContent.search(/\bid=["']panel-retainers["']/);
      const retainersIdx = tabManagerContent.indexOf('<RetainersCard');

      expect(panelFixedIdx).toBeGreaterThan(-1);
      expect(fixedGridIdx).toBeGreaterThan(panelFixedIdx);
      expect(panelRetainersIdx).toBeGreaterThan(fixedGridIdx);
      expect(retainersIdx).toBeGreaterThan(panelRetainersIdx);
    });

    it('Hero.astro incluye data-i18n-href="nav.services_url" en su CTA principal', () => {
      const heroContent = fs.readFileSync(
        path.resolve(__dirname, '../components/Hero.astro'),
        'utf-8'
      );

      expect(heroContent).toMatch(
        /<a\b[^>]*data-i18n-href=["']nav\.services_url["'][^>]*>[\s\S]*?hero\.cta_services/
      );
    });

    it('es.json y en.json actualizan command_palette.open_mail a Ir al formulario de contacto / Go to contact form', () => {
      expect(es.command_palette.open_mail).toBe('Ir al formulario de contacto');
      expect(en.command_palette.open_mail).toBe('Go to contact form');
    });

    it('Navbar [data-open-cmd] y LanguageSelectorPill #lang-toggle-btn comparten h-8 rounded-lg (sin py-1.5) y ContactCard tiene #footer-contact-card con pt-24 sm:pt-28 md:pt-32', () => {
      const navbarContent = fs.readFileSync(
        path.resolve(__dirname, '../components/Navbar.astro'),
        'utf-8'
      );
      const langPillPath = path.resolve(
        __dirname,
        '../../../synthex-refined-tech/src/components/library/language-selector-pill/astro/LanguageSelectorPill.astro'
      );
      const langPillContent = fs.readFileSync(langPillPath, 'utf-8');
      const contactCardContent = fs.readFileSync(
        path.resolve(__dirname, '../components/footer/ContactCard.astro'),
        'utf-8'
      );
      const contactSectionContent = fs.readFileSync(
        path.resolve(__dirname, '../components/ContactSection.astro'),
        'utf-8'
      );

      const openCmdMatch = navbarContent.match(/<button\b[^>]*\bdata-open-cmd\b[^>]*>/);
      expect(openCmdMatch, 'No se encontró [data-open-cmd] en Navbar.astro').not.toBeNull();
      expect(openCmdMatch![0]).toMatch(/\bh-8\b/);
      expect(openCmdMatch![0]).toMatch(/\brounded-lg\b/);
      expect(openCmdMatch![0]).not.toMatch(/\bpy-1\.5\b/);

      const langToggleMatch = langPillContent.match(/<a\b[^>]*\bid=["']lang-toggle-btn["'][^>]*>/);
      expect(langToggleMatch, 'No se encontró #lang-toggle-btn en LanguageSelectorPill.astro').not.toBeNull();
      expect(langToggleMatch![0]).toMatch(/\bh-8\b/);
      expect(langToggleMatch![0]).toMatch(/\brounded-lg\b/);
      expect(langToggleMatch![0]).not.toMatch(/\bpy-1\.5\b/);

      expect(contactCardContent).toMatch(/\bid=["']footer-contact-card["']/);
      expect(contactCardContent).toContain('bg-surfaceLight');
      expect(contactSectionContent).toMatch(/\bid=["']contacto["']/);
      expect(contactSectionContent).toContain('bg-canvasLight');
    });
  });
});

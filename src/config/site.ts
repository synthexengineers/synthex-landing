/**
 * Configuración Centralizada de la Web de Marca Synthex
 * Fuente única de verdad para URLs, dominios, correos y enlaces institucionales.
 *
 * Transición post-alta (prevista enero/febrero 2027):
 * Al formalizar el alta y activar `plannedCorporateDomain` ('synthex.es'),
 * conmuta `url`, `domain` y `contactEmail` en 1 línea cada uno hacia el dominio corporativo.
 */

export const SITE_CONFIG = {
  /** Nombre visual y marca comercial limpia (empleado en UI, navbar, hero, footer) */
  name: 'Synthex',
  /** Nombre corporativo e institucional (LinkedIn, entidades y registro) */
  corporateName: 'Synthex Engineers',
  tagline: 'Ingeniería de software y ciberseguridad con total transparencia',
  description: 'Desarrollo de aplicaciones críticas y auditorías de seguridad periciales con precios cerrados públicos, código auditable y trato directo de ingeniero a ingeniero.',
  // Etapa pre-alta: conmutar en 1 línea a 'https://synthex.es' tras formalizar el alta en enero/febrero de 2027
  url: 'https://synthex-engineers.netlify.app',
  domain: 'synthex-engineers.netlify.app',
  /** Dominio corporativo planificado tras el alta en enero/febrero de 2027 */
  plannedCorporateDomain: 'synthex.es',
  // Etapa pre-alta: conmutar en 1 línea a la dirección corporativa @synthex.es tras el alta en enero/febrero de 2027
  contactEmail: 'synthexengineers@gmail.com',
  location: 'Huelva, España',
  foundedYear: 2026,
  links: {
    github: 'https://github.com/mininh1206',
    portfolio: 'https://mininh.es/',
    linkedin: 'https://www.linkedin.com/in/danielmarchenajimenez/',
    linkedinCompany: 'https://www.linkedin.com/company/synthex-engineers/',
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;

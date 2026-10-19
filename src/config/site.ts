/**
 * Configuración Centralizada de la Web de Marca Synthex
 * Fuente única de verdad para URLs, dominios, correos y enlaces institucionales.
 */

export const SITE_CONFIG = {
  /** Nombre visual y marca comercial limpia (empleado en UI, navbar, hero, footer) */
  name: 'Synthex',
  /** Nombre corporativo e institucional (LinkedIn, entidades y registro) */
  corporateName: 'Synthex Engineers',
  tagline: 'Ingeniería de software y ciberseguridad con total transparencia',
  description: 'Desarrollo de aplicaciones críticas y auditorías de seguridad periciales con precios cerrados públicos, código auditable y trato directo de ingeniero a ingeniero.',
  url: 'https://synthex-engineers.netlify.app',
  domain: 'synthex-engineers.netlify.app',
  contactEmail: 'danielmarchenajimenez2002@gmail.com',
  location: 'Huelva, España',
  foundedYear: 2026,
  links: {
    github: 'https://github.com/mininh1206',
    portfolio: 'https://mininh.es/',
    linkedin: 'https://www.linkedin.com/in/danielmarchenajimenez/',
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;

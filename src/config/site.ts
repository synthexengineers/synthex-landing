/**
 * Configuración Centralizada de la Web de Marca Synthex
 * Fuente única de verdad para URLs, dominios, correos y enlaces institucionales.
 */

export const SITE_CONFIG = {
  /** Nombre visual y marca comercial limpia (empleado en UI, navbar, hero, footer) */
  name: 'Synthex',
  /** Nombre corporativo e institucional (LinkedIn, entidades y registro) */
  corporateName: 'Synthex Engineers',
  tagline: 'Estudio de ingeniería de software y sistemas deterministas',
  description: 'Estudio de software y tecnología de alta precisión, sistemas deterministas y soberanía técnica.',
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

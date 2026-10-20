import { SITE_CONFIG } from './site';
import { colors } from '@synthex-engineers/refined-tech/tokens';

/**
 * FUENTE ÚNICA DE VERDAD (Single Source of Truth - SSOT)
 * Toda la configuración de comandos, acciones, secciones y tokens de diseño
 * para el Command Palette (Ctrl+K / Cmd+K) reside exclusivamente en este archivo.
 * Para añadir, editar o reorganizar cualquier elemento, modifícalo únicamente aquí.
 */

export type PaletteActionType = 'link' | 'mailto' | 'copy' | 'custom-action' | 'language-toggle';

export interface PaletteCommandItem {
  id: string;
  type: PaletteActionType;
  titleKey: string;
  defaultTitle: string;
  badge?: string;
  href?: string;
  copyValue?: string;
  customAction?: string;
  colorSwatch?: string;
  textClass?: string;
}

export interface PaletteCategoryConfig {
  id: string;
  titleKey: string;
  defaultTitle: string;
  items: PaletteCommandItem[];
}

export const PALETTE_CATEGORIES: PaletteCategoryConfig[] = [
  {
    id: 'quick_nav',
    titleKey: 'command_palette.home_sections',
    defaultTitle: 'Página Principal',
    items: [
      {
        id: 'nav-hero',
        type: 'link',
        href: '#hero',
        badge: '#hero',
        titleKey: 'nav.home',
        defaultTitle: 'Inicio // Software Crítico',
      },
      {
        id: 'nav-trust',
        type: 'link',
        href: '#confianza',
        badge: '#confianza',
        titleKey: 'nav.trust',
        defaultTitle: 'Confianza Técnica y Métricas',
      },
      {
        id: 'nav-solutions',
        type: 'link',
        href: '#soluciones',
        badge: '#soluciones',
        titleKey: 'nav.solutions',
        defaultTitle: 'Soluciones e Ingeniería',
      },
      {
        id: 'nav-how-we-work',
        type: 'link',
        href: '#como-trabajamos',
        badge: '#como-trabajamos',
        titleKey: 'nav.how_we_work',
        defaultTitle: 'Cómo trabajamos',
      },
      {
        id: 'nav-study',
        type: 'link',
        href: '#estudio',
        badge: '#estudio',
        titleKey: 'nav.study',
        defaultTitle: 'Estudio y Estándares de Calidad',
      },
      {
        id: 'nav-contact',
        type: 'link',
        href: '#contacto',
        badge: '#contacto',
        titleKey: 'nav.contact',
        defaultTitle: 'Contacto Institucional',
      },
    ],
  },
  {
    id: 'services_sections',
    titleKey: 'command_palette.services_sections',
    defaultTitle: 'Servicios y Tarifas',
    items: [
      {
        id: 'nav-services-catalog',
        type: 'link',
        href: '/servicios/',
        badge: '/servicios',
        titleKey: 'command_palette.services_catalog',
        defaultTitle: 'Catálogo General de Servicios',
      },
      {
        id: 'nav-services-engineering',
        type: 'link',
        href: '/servicios/#panel-engineering',
        badge: '#engineering',
        titleKey: 'command_palette.services_engineering',
        defaultTitle: 'Ingeniería de Software y Arquitecturas Críticas',
      },
      {
        id: 'nav-services-turnkey',
        type: 'link',
        href: '/servicios/#panel-turnkey',
        badge: '#turnkey',
        titleKey: 'command_palette.services_turnkey',
        defaultTitle: 'Proyectos a Medida Llave en Mano',
      },
      {
        id: 'nav-services-packs',
        type: 'link',
        href: '/servicios/#panel-packs',
        badge: '#packs',
        titleKey: 'command_palette.services_packs',
        defaultTitle: 'Bolsas de Horas Flex Packs (20h, 40h, 60h)',
      },
      {
        id: 'nav-services-cybersecurity',
        type: 'link',
        href: '/servicios/#panel-cybersecurity',
        badge: '#cybersecurity',
        titleKey: 'command_palette.services_cybersecurity',
        defaultTitle: 'Ciberseguridad Ofensiva y Pentesting',
      },
      {
        id: 'nav-services-fixed',
        type: 'link',
        href: '/servicios/#panel-fixed',
        badge: '#fixed',
        titleKey: 'command_palette.services_fixed',
        defaultTitle: 'Auditorías Periciales a Precio Cerrado',
      },
      {
        id: 'nav-services-retainers',
        type: 'link',
        href: '/servicios/#panel-retainers',
        badge: '#retainers',
        titleKey: 'command_palette.services_retainers',
        defaultTitle: 'Retainers DevSecOps en Sprints',
      },
      {
        id: 'nav-services-on-demand',
        type: 'link',
        href: '/servicios/#panel-on-demand',
        badge: '#on-demand',
        titleKey: 'command_palette.services_on_demand',
        defaultTitle: 'Soporte Bajo Demanda',
      },
      {
        id: 'nav-services-faq',
        type: 'link',
        href: '/servicios/#panel-faq',
        badge: '#faq',
        titleKey: 'command_palette.services_faq',
        defaultTitle: 'Preguntas Frecuentes (FAQ)',
      },
    ],
  },
  {
    id: 'contact_support',
    titleKey: 'command_palette.contact_support',
    defaultTitle: 'Contacto y Soporte',
    items: [
      {
        id: 'contact-mail-open',
        type: 'mailto',
        href: `mailto:${SITE_CONFIG.contactEmail}?subject=Consulta%20de%20Ingenier%C3%ADa`,
        badge: SITE_CONFIG.contactEmail,
        titleKey: 'command_palette.open_mail',
        defaultTitle: 'Abrir Correo de Ingeniería',
        textClass: 'text-brand-pistachio',
      },
      {
        id: 'contact-mail-copy',
        type: 'copy',
        copyValue: SITE_CONFIG.contactEmail,
        badge: 'Copiar',
        titleKey: 'command_palette.copy_mail',
        defaultTitle: 'Copiar Dirección de Correo',
      },
    ],
  },
  {
    id: 'theme_tokens',
    titleKey: 'command_palette.theme_tokens',
    defaultTitle: 'Tokens de Diseño',
    items: [
      {
        id: 'token-pistachio',
        type: 'copy',
        copyValue: colors.pistachio,
        colorSwatch: colors.pistachio,
        badge: colors.pistachio,
        titleKey: 'command_palette.swatch_pistachio',
        defaultTitle: 'Verde Pistacho',
        textClass: 'text-brand-pistachio',
      },
      {
        id: 'token-snow',
        type: 'copy',
        copyValue: colors.snow,
        colorSwatch: colors.snow,
        badge: colors.snow,
        titleKey: 'command_palette.swatch_snow',
        defaultTitle: 'Blanco Nieve',
        textClass: 'text-brand-snow',
      },
      {
        id: 'token-slate',
        type: 'copy',
        copyValue: colors.slateBorder,
        colorSwatch: colors.slateBorder,
        badge: colors.slateBorder,
        titleKey: 'command_palette.swatch_slate',
        defaultTitle: 'Gris Pizarra',
        textClass: 'text-white/60',
      },
      {
        id: 'token-charcoal',
        type: 'copy',
        copyValue: colors.charcoal,
        colorSwatch: colors.charcoal,
        badge: colors.charcoal,
        titleKey: 'command_palette.swatch_charcoal',
        defaultTitle: 'Negro Carbón',
        textClass: 'text-white/50',
      },
    ],
  },
  {
    id: 'system_actions',
    titleKey: 'command_palette.system_actions',
    defaultTitle: 'Acciones del Sistema',
    items: [
      {
        id: 'action-lang',
        type: 'language-toggle',
        titleKey: 'command_palette.action_lang',
        defaultTitle: 'Cambiar idioma',
      },
    ],
  },
];

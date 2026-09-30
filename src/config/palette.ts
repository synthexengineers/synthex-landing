import { SITE_CONFIG } from './site';
import { colors } from '@synthex/refined-tech/tokens';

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
    titleKey: 'command_palette.quick_nav',
    defaultTitle: 'Navegación Rápida',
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
        id: 'nav-study',
        type: 'link',
        href: '#estudio',
        badge: '#estudio',
        titleKey: 'nav.study',
        defaultTitle: 'Estudio',
      },
      {
        id: 'nav-manifesto',
        type: 'link',
        href: '#manifiesto',
        badge: '#manifiesto',
        titleKey: 'nav.manifesto',
        defaultTitle: 'Manifiesto',
      },
      {
        id: 'nav-services',
        type: 'link',
        href: '/es/servicios/',
        badge: '/servicios',
        titleKey: 'nav.services',
        defaultTitle: 'Servicios y Tarifas Públicas',
      },
      {
        id: 'nav-contact',
        type: 'link',
        href: '#contacto',
        badge: '#contacto',
        titleKey: 'nav.contact',
        defaultTitle: 'Contacto',
      },
    ],
  },
  {
    id: 'tools',
    titleKey: 'command_palette.tools',
    defaultTitle: 'Herramientas de Ingeniería',
    items: [
      {
        id: 'tool-terminal',
        type: 'custom-action',
        customAction: 'open-terminal',
        badge: 'Terminal',
        titleKey: 'command_palette.open_terminal',
        defaultTitle: 'Abrir Terminal Interactiva',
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

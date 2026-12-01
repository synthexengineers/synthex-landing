import es from './es.json';
import en from './en.json';
import { type Language } from './ui';
import { getLocalizedServicesRoute } from '../config/services';
export type { Language };

export const dictionaries = { es, en } as const;

function getNestedValue(obj: Record<string, any>, path: string): string | undefined {
  const parts = path.split('.');
  let current: any = obj;
  for (const part of parts) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return undefined;
    }
    current = current[part];
  }
  return typeof current === 'string' ? current : undefined;
}

export function getCurrentLang(): Language {
  const htmlLang = document.documentElement.lang as Language;
  if (htmlLang === 'es' || htmlLang === 'en') return htmlLang;
  return location.pathname.startsWith('/en') ? 'en' : 'es';
}

export function applyLanguage(targetLang: Language): void {
  const dict = dictionaries[targetLang];
  if (!dict) return;

  document.documentElement.lang = targetLang;

  // Actualizar todos los nodos con data-i18n
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    let val = getNestedValue(dict, key);
    if (val !== undefined) {
      const paramsAttr = el.getAttribute('data-i18n-params');
      if (paramsAttr) {
        try {
          const params = JSON.parse(paramsAttr);
          for (const [pKey, pVal] of Object.entries(params)) {
            val = val.replace(new RegExp(`\\{${pKey}\\}`, 'g'), String(pVal));
          }
        } catch {}
      }
      el.textContent = val;
    }
  });

  // Actualizar placeholders de formularios
  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (!key) return;
    const val = getNestedValue(dict, key);
    if (val !== undefined) {
      el.placeholder = val;
    }
  });

  // Actualizar atributos aria-label
  document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (!key) return;
    const val = getNestedValue(dict, key);
    if (val !== undefined) {
      el.setAttribute('aria-label', val);
    }
  });

  // Actualizar metadatos de página
  if (dict.meta?.title) {
    document.title = dict.meta.title;
  }
  const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (metaDesc && dict.meta?.description) {
    metaDesc.content = dict.meta.description;
  }

  // Actualizar atributos href
  document.querySelectorAll<HTMLAnchorElement>('[data-i18n-href]').forEach((el) => {
    const key = el.getAttribute('data-i18n-href');
    if (!key) return;
    const val = getNestedValue(dict, key);
    if (val !== undefined) {
      el.setAttribute('href', val);
    }
  });

  // Actualizar selector de idioma en Navbar
  const toggleBtn = document.getElementById('lang-toggle-btn');
  if (toggleBtn) {
    const nextLang = targetLang === 'es' ? 'en' : 'es';
    const nextHref = getLocalizedServicesRoute(window.location.pathname, nextLang);
    toggleBtn.setAttribute('data-target-lang', nextLang);
    toggleBtn.setAttribute('href', nextHref);
    const targetLangName = nextLang === 'es' ? 'Español' : 'English';
    const switchPattern = dict.a11y?.switch_lang_to || (targetLang === 'es' ? 'Switch language to {lang}' : 'Cambiar idioma a {lang}');
    const switchText = switchPattern.replace('{lang}', targetLangName);
    toggleBtn.setAttribute(
      'aria-label',
      `${targetLang.toUpperCase()} / ${nextLang.toUpperCase()} - ${switchText}`
    );

    const currentSpan = toggleBtn.querySelector('.lang-current-label');
    const targetSpan = toggleBtn.querySelector('.lang-target-label');
    if (currentSpan) {
      currentSpan.textContent = targetLang.toUpperCase();
      // Mantener el idioma activo resaltado en pistacho
      currentSpan.classList.remove('text-slate-400');
      currentSpan.classList.add('text-brand-pistachio', 'font-bold');
    }
    if (targetSpan) {
      targetSpan.textContent = nextLang.toUpperCase();
      // El destino permanece en gris pizarra con contraste WCAG AA
      targetSpan.classList.remove('text-brand-pistachio', 'font-bold', 'text-white');
      targetSpan.classList.add('text-slate-400');
    }
    toggleBtn.blur();
  }

  // Sincronizar URL limpia en historial del navegador preservando subrutas y hash activo
  const newPath = getLocalizedServicesRoute(window.location.pathname, targetLang) + window.location.hash;
  if (window.location.pathname + window.location.hash !== newPath) {
    window.history.pushState({ lang: targetLang }, '', newPath);
  }

  window.dispatchEvent(new CustomEvent('synthex:lang-changed', { detail: { lang: targetLang } }));
}

export function switchLanguageWithRipple(
  targetLang: Language,
  origin?: { x: number; y: number }
): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchOrMobile =
    window.matchMedia('(max-width: 768px)').matches ||
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(hover: none)').matches ||
    (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);

  if (
    typeof (document as any).startViewTransition !== 'function' ||
    prefersReducedMotion ||
    isTouchOrMobile
  ) {
    applyLanguage(targetLang);
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = (document as any).startViewTransition(() => {
    applyLanguage(targetLang);
  });

  if (transition?.ready) {
    transition.ready.then(() => {
      const duration = 1600;

      // Expansión radial circular continua a 1.6s: inicio decidido, desarrollo suave y asentamiento orgánico sin saltos
      document.documentElement.animate(
        [
          { clipPath: `circle(0px at ${x}px ${y}px)` },
          { clipPath: `circle(${endRadius}px at ${x}px ${y}px)` },
        ],
        {
          duration,
          easing: 'cubic-bezier(0.35, 0, 0.15, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  }
}

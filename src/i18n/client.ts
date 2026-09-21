import es from './es.json';
import en from './en.json';
import { type Language } from './ui';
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
    const val = getNestedValue(dict, key);
    if (val !== undefined) {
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

  // Actualizar selector de idioma en Navbar
  const toggleBtn = document.getElementById('lang-toggle-btn');
  if (toggleBtn) {
    const nextLang = targetLang === 'es' ? 'en' : 'es';
    toggleBtn.setAttribute('data-target-lang', nextLang);
    toggleBtn.setAttribute('href', `/${nextLang}/`);
    toggleBtn.setAttribute(
      'aria-label',
      `Cambiar idioma a ${nextLang === 'es' ? 'Español' : 'Inglés'}`
    );

    const currentSpan = toggleBtn.querySelector('.lang-current-label');
    const targetSpan = toggleBtn.querySelector('.lang-target-label');
    if (currentSpan) currentSpan.textContent = targetLang.toUpperCase();
    if (targetSpan) targetSpan.textContent = nextLang.toUpperCase();
  }

  // Sincronizar URL limpia en historial del navegador sin recargar página
  const newPath = `/${targetLang}/`;
  if (window.location.pathname !== newPath) {
    window.history.pushState({ lang: targetLang }, '', newPath);
  }

  window.dispatchEvent(new CustomEvent('synthex:lang-changed', { detail: { lang: targetLang } }));
}

export function switchLanguageWithRipple(
  targetLang: Language,
  origin?: { x: number; y: number }
): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (
    typeof (document as any).startViewTransition !== 'function' ||
    prefersReducedMotion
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

      // Curva cinemática solicitada: empieza y termina rápido, tramo medio lento y suave
      const ringKeyframes = [
        { width: '0px', height: '0px', opacity: 1, offset: 0, easing: 'cubic-bezier(0.1, 0.9, 0.2, 1)' },
        { width: `${endRadius * 2 * 0.42}px`, height: `${endRadius * 2 * 0.42}px`, opacity: 0.95, offset: 0.20, easing: 'cubic-bezier(0.4, 0.0, 0.6, 1)' },
        { width: `${endRadius * 2 * 0.74}px`, height: `${endRadius * 2 * 0.74}px`, opacity: 0.85, offset: 0.75, easing: 'cubic-bezier(0.2, 0.0, 0.1, 1)' },
        { width: `${endRadius * 2 + 60}px`, height: `${endRadius * 2 + 60}px`, opacity: 0, offset: 1.0 },
      ];

      const clipKeyframes = [
        { clipPath: `circle(0px at ${x}px ${y}px)`, offset: 0, easing: 'cubic-bezier(0.1, 0.9, 0.2, 1)' },
        { clipPath: `circle(${endRadius * 0.42}px at ${x}px ${y}px)`, offset: 0.20, easing: 'cubic-bezier(0.4, 0.0, 0.6, 1)' },
        { clipPath: `circle(${endRadius * 0.74}px at ${x}px ${y}px)`, offset: 0.75, easing: 'cubic-bezier(0.2, 0.0, 0.1, 1)' },
        { clipPath: `circle(${endRadius}px at ${x}px ${y}px)`, offset: 1.0 },
      ];

      // Aro perimetral visual con verde pistacho canónico y brillo difuso que delimita la onda
      const ring = document.createElement('div');
      ring.id = 'synthex-ripple-ring';
      ring.style.position = 'fixed';
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      ring.style.width = '0px';
      ring.style.height = '0px';
      ring.style.borderRadius = '50%';
      ring.style.transform = 'translate(-50%, -50%)';
      ring.style.pointerEvents = 'none';
      ring.style.zIndex = '999999';
      ring.style.border = '2.5px solid rgba(204, 245, 134, 0.85)';
      ring.style.boxShadow = '0 0 20px rgba(204, 245, 134, 0.5), inset 0 0 10px rgba(204, 245, 134, 0.25)';
      document.body.appendChild(ring);

      const ringAnim = ring.animate(ringKeyframes, { duration });
      ringAnim.onfinish = () => ring.remove();

      document.documentElement.animate(clipKeyframes, {
        duration,
        pseudoElement: '::view-transition-new(root)',
      });
    });
  }
}

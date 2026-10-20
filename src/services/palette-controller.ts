import { switchLanguageWithRipple, dictionaries, type Language } from '../i18n/client';
import { evaluateSpotlightMath } from './spotlight-calculator';

/**
 * Controlador de eventos, navegación y accesibilidad para CommandPalette.
 * Cumple con SRP al desacoplar los eventos del DOM, navegación por secciones y el scroll-locking.
 */
export function initPaletteController(): void {
  const backdrop = document.getElementById('cmd-palette-backdrop');
  const modal = document.getElementById('cmd-palette-modal');
  const input = document.getElementById('cmd-palette-input') as HTMLInputElement | null;
  const resultsContainer = document.getElementById('cmd-palette-results');
  const spotlightContainer = document.getElementById('cmd-spotlight-container');
  const spotlightCard = document.getElementById('cmd-spotlight-card');
  const calcExpression = document.getElementById('cmd-calc-expression');
  const emptyState = document.getElementById('cmd-empty-state');
  const emptyQuery = document.getElementById('cmd-empty-query');

  if (!backdrop || !modal) return;

  let activeIndex = -1;
  let currentCalcResult: string | null = null;

  function getVisibleItems(): HTMLElement[] {
    const list: HTMLElement[] = [];
    if (spotlightContainer && !spotlightContainer.classList.contains('hidden') && spotlightCard) {
      list.push(spotlightCard);
    }
    const regularItems = document.querySelectorAll('.cmd-item:not(#cmd-spotlight-card)');
    regularItems.forEach((item) => {
      const el = item as HTMLElement;
      if (el.style.display !== 'none') {
        list.push(el);
      }
    });
    return list;
  }

  function updateActiveHighlight(items: HTMLElement[]) {
    items.forEach((item, idx) => {
      if (idx === activeIndex) {
        item.classList.add('bg-white/[0.12]', 'ring-1', 'ring-brand-pistachio/50', 'text-white');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('bg-white/[0.12]', 'ring-1', 'ring-brand-pistachio/50');
      }
    });
  }

  function openPalette() {
    if (!backdrop || !modal) return;
    backdrop.classList.remove('hidden');
    backdrop.classList.add('flex');

    document.documentElement.classList.add('overflow-hidden');
    document.body.classList.add('overflow-hidden');
    (window as any).__lenis?.stop();

    if (input) {
      input.value = '';
      applyMathFilter('');
      filterItems('');
    }

    requestAnimationFrame(() => {
      modal.classList.remove('scale-95');
      modal.classList.add('scale-100');
      input?.focus();
      const visible = getVisibleItems();
      activeIndex = visible.length > 0 ? 0 : -1;
      updateActiveHighlight(visible);
    });
  }

  function closePalette(immediate = false) {
    if (!backdrop || !modal) return;

    // Restaurar inmediatamente el scroll para que el navegador y Lenis respondan
    document.documentElement.classList.remove('overflow-hidden');
    document.body.classList.remove('overflow-hidden');
    (window as any).__lenis?.start();

    if (immediate) {
      modal.classList.remove('scale-100');
      modal.classList.add('scale-95');
      backdrop.classList.remove('flex');
      backdrop.classList.add('hidden');
      return;
    }

    modal.classList.remove('scale-100');
    modal.classList.add('scale-95');

    setTimeout(() => {
      backdrop.classList.remove('flex');
      backdrop.classList.add('hidden');
    }, 150);
  }

  /**
   * Navegación determinista a anclas internas resolviendo el conflicto con Lenis y overflow-hidden.
   */
  function navigateToSection(targetHash: string) {
    const targetEl = document.querySelector(targetHash);
    if (!targetEl) {
      // Si el elemento no existe en la página actual (ej: usuario en /servicios y pulsa #hero)
      const currentLang = document.documentElement.lang === 'en' ? 'en' : 'es';
      closePalette(true);
      window.location.href = `/${currentLang}/${targetHash}`;
      return;
    }

    // Desbloquear Lenis y scroll de inmediato antes de la animación
    closePalette(true);

    requestAnimationFrame(() => {
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.scrollTo === 'function') {
        lenis.scrollTo(targetHash, { offset: -80, duration: 1.2 });
      } else {
        const targetY = targetEl.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  }

  // Control de scroll de la rueda del ratón
  modal.addEventListener('wheel', (e) => {
    if (resultsContainer && !resultsContainer.contains(e.target as Node)) {
      e.preventDefault();
      resultsContainer.scrollTop += e.deltaY;
    }
  }, { passive: false });

  backdrop.addEventListener('wheel', (e) => {
    if (!modal.contains(e.target as Node)) {
      e.preventDefault();
    }
  }, { passive: false });

  // Atajos globales (Cmd+K / Ctrl+K / Escape)
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      backdrop.classList.contains('hidden') ? openPalette() : closePalette();
    } else if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) {
      e.preventDefault();
      closePalette();
    }
  });

  // Gatillos de apertura
  document.querySelectorAll('[data-open-cmd]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openPalette();
    });
  });

  // Cierre al pulsar el backdrop
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePalette();
  });

  // Enlaces de navegación de la paleta (anclas internas y enlaces de servicios)
  document.querySelectorAll<HTMLAnchorElement>('.cmd-item[href]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('mailto:')) return;

      e.preventDefault();
      e.stopPropagation();

      const isServicesPage =
        window.location.pathname.includes('/servicios') ||
        window.location.pathname.includes('/services');

      // Si es un ancla pura (ej: #hero, #como-trabajamos)
      if (href.startsWith('#')) {
        navigateToSection(href);
        return;
      }

      // Si es un enlace a servicios con ancla
      if (href.includes('#')) {
        const [targetPath, targetHash] = href.split('#');
        const hashWithPrefix = `#${targetHash}`;

        // Si ya estamos en servicios y el enlace apunta a servicios
        if (isServicesPage && (targetPath.includes('/servicios') || targetPath.includes('/services'))) {
          closePalette(true);
          const targetEl = document.querySelector(hashWithPrefix);
          if (targetEl) {
            const lenis = (window as any).__lenis;
            if (lenis && typeof lenis.scrollTo === 'function') {
              lenis.scrollTo(targetEl, { offset: -90 });
            } else {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }
          if (window.location.hash !== hashWithPrefix) {
            window.location.hash = hashWithPrefix;
          }
          return;
        }
      }

      // Para cualquier otra navegación
      closePalette(true);
      window.location.href = href;
    });
  });

  // Enlaces mailto directos
  document.querySelectorAll('.cmd-item[href^="mailto:"]').forEach((link) => {
    link.addEventListener('click', () => {
      closePalette();
    });
  });

  // Acciones personalizadas (ej: abrir terminal interactiva)
  document.querySelectorAll('[data-custom-action]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const action = btn.getAttribute('data-custom-action');
      if (action === 'open-terminal') {
        navigateToSection('#estudio');
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('synthex:open-terminal'));
        }, 400);
      }
    });
  });

  // Copiado de tokens y textos con confirmación Toast
  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy-text');
      if (text && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        closePalette();

        // Feedback toast
        const toast = document.getElementById('copy-toast');
        const toastMsg = document.getElementById('copy-toast-msg');
        if (toast && toastMsg) {
          const isEn = document.documentElement.lang === 'en';
          const dict = isEn ? dictionaries.en : dictionaries.es;
          const toastCopied = dict.command_palette?.toast_copied || (isEn ? 'copied to clipboard' : 'copiado al portapapeles');
          toastMsg.textContent = `${text} — ${toastCopied}`;
          toast.classList.remove('hidden');
          toast.classList.add('flex');
          setTimeout(() => {
            toast.classList.remove('flex');
            toast.classList.add('hidden');
          }, 2200);
        }
      }
    });
  });

  // Clic en tarjeta Spotlight Calc
  spotlightCard?.addEventListener('click', async () => {
    if (currentCalcResult !== null && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(currentCalcResult);
      closePalette();

      const toast = document.getElementById('copy-toast');
      const toastMsg = document.getElementById('copy-toast-msg');
      if (toast && toastMsg) {
        const isEn = document.documentElement.lang === 'en';
        const dict = isEn ? dictionaries.en : dictionaries.es;
        const toastCopied = dict.command_palette?.toast_copied || (isEn ? 'copied to clipboard' : 'copiado al portapapeles');
        toastMsg.textContent = `${currentCalcResult} — ${toastCopied}`;
        toast.classList.remove('hidden');
        toast.classList.add('flex');
        setTimeout(() => {
          toast.classList.remove('flex');
          toast.classList.add('hidden');
        }, 2200);
      }
    }
  });

  // Cambio de idioma desde Command Palette
  const switchLangBtn = document.getElementById('cmd-switch-lang-btn');
  switchLangBtn?.addEventListener('click', () => {
    closePalette();
    const currentLang = document.documentElement.lang === 'en' ? 'en' : 'es';
    const targetLang: Language = currentLang === 'es' ? 'en' : 'es';
    setTimeout(() => {
      switchLanguageWithRipple(targetLang);
    }, 150);
  });

  window.addEventListener('synthex:lang-changed', (e: any) => {
    const newLang = e.detail?.lang;
    const badge = document.getElementById('cmd-switch-lang-badge');
    const btn = document.getElementById('cmd-switch-lang-btn');
    if (badge && btn) {
      const nextLang = newLang === 'es' ? 'en' : 'es';
      badge.textContent = nextLang === 'es' ? 'Español' : 'English';
      btn.setAttribute('data-target-lang', nextLang);
    }
  });

  function applyMathFilter(raw: string) {
    const math = evaluateSpotlightMath(raw);
    if (math && spotlightContainer && calcExpression) {
      calcExpression.textContent = math.fullText;
      currentCalcResult = math.result;
      spotlightContainer.classList.remove('hidden');
    } else {
      spotlightContainer?.classList.add('hidden');
      currentCalcResult = null;
    }
  }

  function filterItems(query: string) {
    const filter = query.toLowerCase().trim();
    const categoryGroups = document.querySelectorAll('.palette-category-group');
    let totalVisible = 0;

    categoryGroups.forEach((group) => {
      const items = group.querySelectorAll('.cmd-item');
      let categoryHasVisible = false;

      items.forEach((item) => {
        const text = item.textContent?.toLowerCase() || '';
        const matches = !filter || text.includes(filter);
        (item as HTMLElement).style.display = matches ? 'flex' : 'none';
        if (matches) {
          categoryHasVisible = true;
          totalVisible++;
        }
      });

      const categoryHeader = group.querySelector('.cmd-category') as HTMLElement | null;
      if (categoryHeader) {
        categoryHeader.style.display = categoryHasVisible ? 'block' : 'none';
      }
    });

    if (emptyState) {
      const isSpotlightVisible = spotlightContainer && !spotlightContainer.classList.contains('hidden');
      if (totalVisible === 0 && !isSpotlightVisible && filter) {
        emptyState.classList.remove('hidden');
        if (emptyQuery) emptyQuery.textContent = filter;
      } else {
        emptyState.classList.add('hidden');
      }
    }
  }

  input?.addEventListener('input', () => {
    const val = input.value;
    applyMathFilter(val);
    filterItems(val);

    const visible = getVisibleItems();
    activeIndex = visible.length > 0 ? 0 : -1;
    updateActiveHighlight(visible);
  });

  input?.addEventListener('keydown', (e) => {
    const visible = getVisibleItems();

    if (e.key === 'ArrowDown') {
      if (visible.length === 0) return;
      e.preventDefault();
      activeIndex = (activeIndex + 1) % visible.length;
      updateActiveHighlight(visible);
    } else if (e.key === 'ArrowUp') {
      if (visible.length === 0) return;
      e.preventDefault();
      activeIndex = (activeIndex - 1 + visible.length) % visible.length;
      updateActiveHighlight(visible);
    } else if (e.key === 'Enter') {
      e.preventDefault();

      // Spotlight Calculator copiado prioritario si está activo en la posición 0
      if (
        spotlightContainer &&
        !spotlightContainer.classList.contains('hidden') &&
        (activeIndex === 0 || activeIndex === -1) &&
        currentCalcResult &&
        navigator.clipboard?.writeText
      ) {
        navigator.clipboard.writeText(currentCalcResult);
        closePalette();
        return;
      }

      if (activeIndex >= 0 && activeIndex < visible.length) {
        const selected = visible[activeIndex];
        const customAction = selected.getAttribute('data-custom-action');

        if (customAction === 'open-terminal') {
          navigateToSection('#estudio');
          setTimeout(() => {
            window.dispatchEvent(new CustomEvent('synthex:open-terminal'));
          }, 400);
        } else {
          selected.click();
        }
      }
    }
  });
}

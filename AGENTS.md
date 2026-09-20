# Memoria de Subsistema y Gobernanza Técnica: Web Corporativa de Marca (`brand/landing/`)

## 1. Visión General y Arquitectura
- **Ámbito Exclusivo:** Este archivo regula **EXCLUSIVAMENTE el directorio `brand/landing/` y sus subcomponentes**.
- **Propósito:** Web corporativa e institucional oficial de la empresa matriz (**[[Synthex]]**), concebida para proyectar serenidad, autoridad técnica y rigor ingenieril como estudio de software y tecnología de alta precisión (*Craftsmanship*, sistemas deterministas, soberanía del dato y arquitectura sin dependencias opacas).
- **Principio Rector Innegociable:** **Limpio, profesional y rápido.** Toda interacción, renderizado y animación debe transmitir solvencia, inmediatez y sofisticación sin fricción cognitiva ni sobrecarga visual.
- **Jerarquía Piramidal:** Subordinado directamente a la memoria de marca [`brand/AGENTS.md`](file:///a:/Daniel/Documents/Proyectos/synthex/brand/AGENTS.md) y a la memoria raíz [`./AGENTS.md`](file:///a:/Daniel/Documents/Proyectos/synthex/AGENTS.md).
- **Fuente Única de Verdad (SSOT):**
  - La especificación de diseño, narrativa, i18n y suite cinemática reside **EXCLUSIVAMENTE en:**
    $\rightarrow$ [`vault/Empresas/Web Corporativa y Presencia Digital de Marca.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Empresas/Web%20Corporativa%20y%20Presencia%20Digital%20de%20Marca.md).
  - La planificación de fases, tareas accionables y Definition of Done reside **EXCLUSIVAMENTE en:**
    $\rightarrow$ [`vault/Requisitos/Plan de Tareas y Roadmap - Web de Marca Synthex.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Requisitos/Plan%20de%20Tareas%20y%20Roadmap%20-%20Web%20de%20Marca%20Synthex.md).
  - El sistema de diseño y tokens residen en [`vault/Arquitecturas/Sistema de Diseño y Guía de Estilo Visual.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Arquitecturas/Sistema%20de%20Dise%C3%B1o%20y%20Gu%C3%ADa%20de%20Estilo%20Visual.md) y [`brand/02-guidelines/tokens.json`](file:///a:/Daniel/Documents/Proyectos/synthex/brand/02-guidelines/tokens.json).

---

## 2. Stack Tecnológico y Dependencias Clave (Últimas Versiones Estables)

> [!IMPORTANT]
> **Directiva Anti-CVEs Mandatoria:** Utilizar SIEMPRE la **última versión disponible y estable** de cada framework, librería, motor o paquete para garantizar el rendimiento óptimo y prevenir proactivamente vulnerabilidades de seguridad conocidas.

- **Framework Web:** **Astro (Última versión estable / Astro 5+)** (Modo SSG / Arquitectura de Islas e i18n nativo para Core Web Vitals 100/100).
- **Estilos y Maquetación:** **Tailwind CSS (Última versión)** con tokens sincronizados de `tokens.json`.
- **Motor de Animación:** **GSAP (Última versión)** con sus plugins oficiales:
  - `ScrollTrigger`: Scroll pinning y orquestación temporal basada en posición.
  - `MotionPathPlugin`: Waypoints interactivos del manifiesto y `convertToPath()` para renderizado y morphing de vectores SVG.
  - `TextPlugin` / SplitText: Animación de texto de impacto (`Animate Text`).
- **Motor de Scroll Suave:** **Lenis (Última versión)** o **GSAP ScrollSmoother** para *Smooth Scrolling* ponderado en toda la página.
- **Iconografía Oficial:** **Iconify** (mediante la skill `better-icons`, utilizando librerías canónicas como Lucide, Tabler o IconPark bajo el estándar *Pure Stroke Line-art* en 48x48 con trazo 3 o 24x24 con trazo 1.5, `fill="none"`, `stroke="currentColor"`).
- **Activos de Marca Oficiales:** Vectores maestros en [`brand/01-identity/vectors/`](file:///a:/Daniel/Documents/Proyectos/synthex/brand/01-identity/vectors/).

---

## 3. Comandos de Flujo de Trabajo y Despliegue
- **Control de Versiones (Git & GitHub):** Repositorio local inicializado en `brand/landing/` (`git init -b main`) con commits atómicos por fase, listo para conectar al repositorio GitHub `synthex-landing`.
- **Despliegue Continuo (Netlify):** Configurado vía `netlify.toml` con `publish = "dist"`, `command = "npm run build"`, cabeceras de seguridad bancarias y caché inmutable.
- **Instalación de Dependencias:** `npm install`.
- **Servidor de Desarrollo Local:** `npm run dev` (ejecuta Astro en `http://localhost:4321`).
- **Auditoría de Tipos y Linters:** `npm run check`.
- **Compilación de Producción:** `npm run build` (genera `dist/` y sitemaps XML).
- **Previsualización de Build:** `npm run preview`.

---

## 4. Estructura Proyectada del Directorio
```
brand/landing/
├── .gitignore              # Ignora node_modules, dist, .astro, .env*
├── netlify.toml            # Configuración de despliegue Netlify (synthex-landing) y cabeceras de seguridad
├── public/                 # Favicons oficiales, robots.txt, webmanifest y fuentes
│   ├── brand/              # Vectores maestros e isotipos copiados de brand/01-identity/
│   │   ├── synthex-icon-pure.svg
│   │   ├── synthex-icon-squircle-pistachio.svg
│   │   ├── synthex-icon-squircle-dark.svg
│   │   ├── synthex-logo-horizontal-light.svg
│   │   ├── synthex-logo-horizontal-lime.svg
│   │   └── favicon.svg
│   ├── robots.txt          # Directivas de rastreo con referencia al sitemap
│   └── site.webmanifest    # Metadatos PWA de la marca
├── src/
│   ├── components/         # Componentes modulares Astro
│   │   ├── Preloader.astro # Cortina de entrada con logo y convertToPath()
│   │   ├── Navbar.astro    # Isla dinámica flotante con glassmorphism y synthex-logo-horizontal-light.svg
│   │   ├── LanguageSelector.astro # Selector animado de idioma in-place (expansión radial)
│   │   ├── CommandPalette.astro   # Modal interactivo con atajo Cmd+K / Ctrl+K
│   │   ├── Hero.astro      # Tipografía monumental y Animate Text
│   │   ├── Bento.astro     # Grid asimétrico 12 columnas y telemetría interactiva
│   │   ├── Manifesto.astro # Lectura en 3 actos con MotionPath Waypoints
│   │   ├── Contact.astro   # Formulario minimalista con inputs underline
│   │   └── Footer.astro    # Footer bounce y textura de micro-grano con synthex-logo-horizontal-lime.svg
│   ├── i18n/               # Diccionarios tipados de internacionalización
│   │   ├── es.json         # Copys en español (tono riguroso de ingeniería)
│   │   ├── en.json         # Copys en inglés (tono formal de ingeniería de software)
│   │   └── ui.ts           # Helpers tipados de traducción y detección de idioma
│   ├── layouts/
│   │   └── Layout.astro    # Shell global con SmoothScroll, metadatos SEO (OpenGraph, JSON-LD, hreflang) y a11y
│   ├── middleware.ts       # Intermediario de detección de idioma del navegador y redirección
│   ├── pages/
│   │   ├── [lang]/
│   │   │   └── index.astro # Landing corporativa localizada (/es/, /en/)
│   │   ├── index.astro     # Redirección raíz
│   │   └── 404.astro       # Página de error sobria
│   ├── styles/
│   │   └── global.css      # Directivas Tailwind, utilidades de grano/noise, focus rings y reduced-motion
│   └── env.d.ts
├── astro.config.mjs        # Configuración de Astro con i18n routing, Tailwind y Sitemap
├── tailwind.config.mjs     # Configuración de Tailwind sincronizada con tokens.json
└── AGENTS.md               # Esta memoria viva de gobernanza
```

---

## 5. Reglas, Convenciones de Código y Aislamiento de Marca

1. **Aislamiento Canónico de Marca (Regla Inmutable):**
   - La web es estrictamente la carta de presentación institucional de **Synthex** como estudio de ingeniería de software.
   - **Queda taxativamente prohibido nombrar a Synthex Gym ERP, gimnasios, tornos o cualquier producto o submarca.**
   - Los departamentos a futuro (Ciberseguridad y Videojuegos) residen exclusivamente en el Vault y **no deben publicitarse en la web de marca**.
2. **Internacionalización y Enrutamiento i18n (Español e Inglés):**
   - **Idiomas Soportados:** Español (`es`) e Inglés (`en`).
   - **Idioma por Defecto:** Detección automática del idioma del navegador del visitante (`navigator.language`).
   - **Intermediario / Middleware:**
     - Si el usuario accede a la raíz (`/`) o a cualquier ruta sin prefijo, el middleware lo redirige automáticamente a `/[idioma]/[path]` (ej. un navegador en español a `/es/`).
     - Si el usuario navega explícitamente a una ruta con prefijo de idioma (como `/en/`), **se respeta incondicionalmente la URL**, sin forzar redirección aunque su navegador tenga preferencia en español.
   - **Selector de Idioma Dinámico (*In-Place* sin recarga):**
     - El cambio de idioma se ejecuta **sin recargar la página**, conmutando los textos en tiempo real.
     - Transición visual cinemática mediante una **animación de expansión radial** (*circular clip-path ripple* desde las coordenadas exactas del clic / View Transitions API) que desvela la nueva versión idiomática de forma ultra-fluida y limpia.
3. **Erradicación de Clichés de IA y Textos Vacíos:**
   - Prohibido el uso de palabras abstractas o pseudo-técnicas sin sentido real (*"paradigma cuántico"*, *"sinergia holística"*).
   - Todo texto (en `es` y `en`) debe ser claro, humano, directo y sustentado en principios tangibles de arquitectura (latencias acotadas, determinismo, código compilado y estándares abiertos).
4. **Estándares de Animación Cinematográfica:**
   - **Preloader:** No intrusivo, centrado, con el logotipo oficial animado mediante `convertToPath()`.
   - **Hero:** Animación suave tras el reveal con titulares tratados con `Animate Text`.
   - **Manifiesto:** Scroll pinning fluido con waypoints conectados por un path SVG interactivo (`MotionPath Waypoints`).
   - **Footer:** Efecto `Footer bounce` al tocar el límite inferior y fondo con textura de grano (*noise*).
   - **Scroll Global:** *Smooth scrolling* activo en toda la experiencia.
5. **Accesibilidad y Rendimiento (WCAG AAA):**
   - Contraste estricto sobre fondo Carbón (`#111111`) y tarjeta Pistacho (`#E0F9B5`).
   - Soporte para `prefers-reduced-motion` (desactivación limpia de animaciones cinéticas en usuarios que lo requieran).
6. **Uso Mandatorio de Skills:**
   - Para roadmap y tareas, aplicar `roadmap`.
   - Antes de modificar animaciones complejas, consultar `gsap-scrolltrigger`.
   - Para iconos, usar exclusivamente `better-icons` (`Iconify`).
   - Para diseño frontend y tipografía, aplicar `frontend-design` y `ui-prompt-engineer`.

---

## 6. Skills Disponibles y Especializadas
- `roadmap`: Hoja de ruta técnica, desglose de tareas accionables por capas y criterios Definition of Done.
- `astro`: Configuración, arquitectura de componentes, middleware e i18n de Astro.
- `gsap-scrolltrigger`: Implementación de pinning, scrubbing y sincronización de animaciones con el scroll.
- `better-icons`: Búsqueda y extracción de SVGs vectoriales limpios desde Iconify.
- `frontend-design`: Pautas de dirección estética, armonía espacial y jerarquía visual.
- `ui-prompt-engineer`: Diseño de interfaces distintivas sin clichés ni adornos vacíos.

---

## 7. Historial de Decisiones Técnicas y Estado Vivo
- **2026-09-20**:
  - Aprobación de la dirección de diseño híbrida oficial: Base y Bento de `proto-04`, Manifiesto y Contacto de `proto-02`, Navbar híbrida `proto-01`/`proto-04` con Command Palette (`Cmd+K` / `Ctrl+K`).
  - Definición de la suite de 5 animaciones GSAP: Preloader con `convertToPath()`, titulares con `Animate Text`, Manifiesto con `MotionPath Waypoints`, Footer con `Footer bounce` y textura de grano, y `Smooth Scrolling` global.
  - Incorporación del sistema de internacionalización i18n (`es`/`en`) con intermediario de redirección por navegador y selector animado *in-place* mediante expansión radial sin recarga.
  - Formalización del principio rector de Synthex: **Limpio, profesional y rápido**.
  - Fijada la directiva innegociable de uso de las últimas versiones estables de todo el software contra CVEs.
  - Integración de la skill `roadmap` y vinculación del plan formal de tareas en `vault/Requisitos/Plan de Tareas y Roadmap - Web de Marca Synthex.md`.
  - Configuración del despliegue en Netlify bajo el proyecto `synthex-landing` con `netlify.toml`, cabeceras de seguridad HTTP de grado bancario (HSTS, CSP, X-Frame-Options: DENY) y reglas de caché inmutable.
  - Inicialización de repositorio Git local en `brand/landing/` (`main`) con commits atómicos ordenados por fase para posterior push a GitHub por Daniel.
  - Inclusión de estándares de calidad estrictos: SEO técnico (etiquetas canónicas, `hreflang`, OpenGraph, Twitter Cards, `@astrojs/sitemap`, JSON-LD Schema), accesibilidad WCAG AAA ($\ge 7:1$, focus-visible, skip-to-content, reduced-motion) y operaciones post-lanzamiento (alta en Google Search Console, Bing Webmaster Tools, uptime monitoring y analítica ética sin cookies).


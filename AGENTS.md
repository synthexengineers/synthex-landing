# Memoria de Subsistema y Gobernanza Técnica: Web Corporativa de Marca (`brand/landing/`)

## 1. Visión General y Arquitectura
- **Ámbito Exclusivo:** Este archivo regula **EXCLUSIVAMENTE el directorio `brand/landing/` y sus subcomponentes**.
- **Propósito:** Web corporativa e institucional oficial de la empresa matriz (**[[Synthex]]**), concebida para proyectar serenidad, autoridad técnica y rigor ingenieril como estudio de software y tecnología de alta precisión (*Craftsmanship*, sistemas deterministas, soberanía del dato y arquitectura sin dependencias opacas).
- **Principio Rector Innegociable:** **Limpio, profesional y rápido.** Toda interacción, renderizado y animación debe transmitir solvencia, inmediatez y sofisticación sin fricción cognitiva ni sobrecarga visual.
- **Jerarquía Piramidal:** Subordinado directamente a la memoria de marca [`brand/AGENTS.md`](file:///a:/Daniel/Documents/Proyectos/synthex/brand/AGENTS.md) y a la memoria raíz [`./AGENTS.md`](file:///a:/Daniel/Documents/Proyectos/synthex/AGENTS.md).
- **Fuente Única de Verdad (SSOT):**
  - La especificación de diseño, narrativa, i18n y suite cinemática reside **EXCLUSIVAMENTE en:**
    $\rightarrow$ [`vault/Proyectos/Web de Marca Synthex.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Proyectos/Web%20de%20Marca%20Synthex.md).
  - La planificación de fases, tareas accionables y Definition of Done reside **EXCLUSIVAMENTE en:**
    $\rightarrow$ [`vault/Planes/Web de Marca Synthex - Web.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Planes/Web%20de%20Marca%20Synthex%20-%20Web.md).
  - El sistema de diseño y tokens residen en [`vault/Arquitecturas/Synthex - Sistema de Diseño y Guía de Estilo Visual.md`](file:///a:/Daniel/Documents/Proyectos/synthex/vault/Arquitecturas/Synthex%20-%20Sistema%20de%20Dise%C3%B1o%20y%20Gu%C3%ADa%20de%20Estilo%20Visual.md) y [`brand/02-guidelines/tokens.json`](file:///a:/Daniel/Documents/Proyectos/synthex/brand/02-guidelines/tokens.json).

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
- **Control de Versiones (Git & GitHub):** Repositorio local inicializado en `brand/landing/` (`git init -b main`) con commits atómicos por fase, conectado al repositorio GitHub `synthex-engineers`.
- **Despliegue Continuo (Netlify):** Configurado vía `netlify.toml` con `publish = "dist"`, `command = "npm run build"`, cabeceras de seguridad bancarias y caché inmutable en `https://synthex-engineers.netlify.app/`.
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
├── netlify.toml            # Configuración de despliegue Netlify (synthex-engineers) y cabeceras de seguridad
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
   - **Servicios Profesionales Públicos:** Se autoriza y regula la publicación oficial de servicios profesionales de **Ingeniería de Software (desarrollo y optimización de aplicaciones web y móviles, automatización de procesos de datos e integración, Bolsas de horas prepagadas y Retainers DevSecOps) y Auditorías de Ciberseguridad Ofensiva (Web/API/Móvil, NIS2/ENS)** con precios públicos cerrados según el Vault (`vault/Finanzas/Synthex - Catálogo de Servicios, Tarifas y Cálculo de Rentabilidades.md`). Se establece que la **Modalidad 4 (Soporte Bajo Demanda) queda obligatoriamente sujeta a estudio previo de viabilidad y capacidad técnica**, sin aceptación automática garantizada. La división de Videojuegos permanece en reserva en el Vault.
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
7. **Prohibición Taxativa de Dev Servers y Navegador sin Petición Expresa:**
   - Queda terminantemente prohibido ejecutar servidores de desarrollo en segundo plano (`npm run dev`, `astro dev`) o lanzar subagentes de navegación / herramientas de navegador a menos que Daniel lo pida explícitamente. Las verificaciones automáticas se limitan a `npm run check` y `npm run build`.
8. **Prohibición Taxativa de Marcar Tareas como Hechas:**
   - El agente NUNCA debe marcar checkboxes como completadas (`[x]`) en planes, roadmaps o documentos de tareas. La verificación y marcado de tareas completadas corresponde única y exclusivamente a Daniel.
9. **Desarrollo Guiado por Pruebas (TDD Obligatorio) y Resolución de Fallos:**
   - Toda nueva funcionalidad, módulo interactivo, refactorización o **resolución de bugs y fallos de desarrollo** debe ejecutarse obligatoriamente bajo **TDD estricto (Red -> Green -> Refactor)** con pruebas unitarias (`npm test` vía Vitest): primero escribir la prueba que reproduce el fallo, luego implementar la corrección mínima limpia y finalmente refactorizar asegurando que toda la suite pase en verde.
   - Se debe aislar la lógica nuclear en módulos TypeScript testeables de forma determinista antes de su acoplamiento visual al DOM, garantizando cobertura $\ge 80\%$, prevención estricta de XSS y cumplimiento de estándares ISO (ISO/IEC 25010, ISO/IEC 27001 e ISO/IEC/IEEE 29119).
10. **Erradicación del Lima Cinético (#CCF586) y Enfoque en Pasteles:**
    - Queda prohibido el uso de tonos lima estridentes, fosforitos o neón (`#CCF586`). Todos los acentos y superficies deben ceñirse a tonalidades suaves y pasteles derivadas del **Pistacho Corporativo (`#E0F9B5`)**, con máxima sobriedad y armonía visual.
11. **Contención Cromática Estricta (Cero Dispersión de Paleta):**
    - Queda terminantemente prohibido incorporar colores arbitrarios ajenos a la paleta oficial (rojos de alerta genéricos, púrpuras pesados o azules discordantes). La interfaz se construye exclusivamente con **Negro Carbón (`#111111`)**, **Gris Pizarra (`#1E1E1E` / `#2A2A2A`)**, **Pistacho Pastel (`#E0F9B5`)** y **Blanco Nieve (`#F4FDE4`)**.
12. **Ergonomía Tipográfica y Erradicación de Tamaños Microscópicos:**
    - Prohibido el uso de tamaños de fuente diminutos (`text-[10px]`, `text-[11px]`, abusos de `text-xs` en textos descriptivos). La jerarquía debe ser cómoda, descansada y proporcionada: mínimo 13-14px para metadatos y 15-16px para cuerpos explicativos.
13. **Experiencia de Consola Unix Real (Stream Continuo en Terminal Interactiva):**
    - En la consola interactiva (`InteractiveTerminal.astro`), la interacción debe seguir el comportamiento unificado de una terminal Linux nativa: un único flujo de texto continuo donde la línea de comandos activa y el cursor parpadeante fluyen inmediatamente tras la última línea emitida, acompañando el scroll de forma orgánica (sin divisiones rígidas de salida arriba e input estático abajo).
14. **Acabado del Footer con Grano de Película, Tono Más Oscuro y Efecto Bounce:**
    - El gradiente del pie de página debe presentar una presencia más sobria y oscura (evitando brillos blanquecinos excesivos), enriquecida con un grano analógico de película (*35mm film grain*) perceptible y palpable.
    - El borde superior debe ejecutar el efecto **Footer Bounce** inercial mediante la curva SVG animada con GSAP MorphSVG y ScrollTrigger (`getVelocity()` y `elastic.out`), hundiéndose dinámicamente según la inercia del scroll y rebotando con amortiguación elástica al entrar en pantalla o frenar.
15. **Erradicación de Términos Crípticos y Jerga Superflua (Prohibición de 'Bare Metal'):**
    - Queda taxativamente prohibido utilizar jerga críptica, artificial o pseudo-técnica como 'bare metal' en copys, botones, prompts, comentarios de cara al usuario, identificadores o nombres de componentes. La funcionalidad se denomina y programa unívocamente como **`InteractiveTerminal`** ("Terminal interactiva"), empleando un lenguaje transparente, riguroso y natural sin pretensiones rebuscadas.
16. **Autocontención Estricta de Componentes Visuales e Interactivos (Cero Lógica de Hijos en Padres):**
    - Todo componente que posea física, animaciones GSAP/ScrollTrigger o efectos visuales complejos (como `FooterBounceCurve.astro`) DEBE encapsular su lógica, scripts y listeners internamente.
    - Los componentes contenedores o padres (como `Footer.astro`) deben limitarse estrictamente a la composición declarativa, paso de props (`height`, `triggerId`, etc.) y semántica del layout.
17. **Prohibición Taxativa de Scripts Vestigiales o Boilerplate Muerto en Contenedores Agregadores:**
    - Queda terminantemente prohibido incorporar etiquetas `<script>` con importaciones o registros huérfanos de GSAP, ScrollTrigger o llamadas a `ScrollTrigger.refresh()` en componentes que actúen meramente como contenedores o agregadores de layout (como `Bento.astro`) si estos no controlan directamente ninguna animación propia.
18. **Unificación de Deformación Geométrica y Texturas en SVG Único (Single SVG SSOT):**
    - Cuando una superficie requiera deformación vectorial combinada con filtros de textura (como el grano analógico 35mm), debe implementarse en un **ÚNICO elemento `<svg>`** mediante el pipeline nativo de filtros SVG (`feTurbulence`, `feColorMatrix`, `feBlend` y `feComposite in2="SourceAlpha"`).
    - Queda prohibido desdoblar la geometría en múltiples SVGs superpuestos o mezclar fondos CSS con trazados vectoriales desfasados.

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
  - Integración de la skill `roadmap` y vinculación del plan formal de tareas en `vault/Planes/Web de Marca Synthex - Web.md`.
  - Configuración del despliegue en Netlify bajo el proyecto `synthex-landing` con `netlify.toml`, cabeceras de seguridad HTTP de grado bancario (HSTS, CSP, X-Frame-Options: DENY) y reglas de caché inmutable.
  - Inicialización de repositorio Git local en `brand/landing/` (`main`) con commits atómicos ordenados por fase para posterior push a GitHub por Daniel.
- **2026-09-21**:
  - Directiva de optimización de tokens y recursos externos: Ante la necesidad de código de CodePen u otras demos bloqueadas o restringidas, solicitárselo directamente a Daniel en lugar de ejecutar búsquedas recursivas o gastar tokens innecesarios.
  - Reestructuración del Manifiesto: Tarjetas compactas proporcionales a su contenido con apilado suave (*Stacking Cards Deck*), supresión definitiva de barras métricas innecesarias y corrección determinista del indicador de acto (`top 50%` con `onEnter` y `onLeaveBack`).
  - Convención de Títulos en Sentence Case: Todos los títulos, kickers y etiquetas deben redactarse en minúsculas con solo la primera letra en mayúscula (ej. "Manifiesto", "Declaración de principios", "Ingeniería demostrable") eliminando transformaciones forzadas con `uppercase`.
  - Reestructuración del Footer: Pantalla completa (`min-h-screen`) con color diferenciado (`#0E120D`), textura de micro-grano, eliminación de barras de telemetría y cabeceras redundantes, integración limpia del formulario de contacto (con fallback directo mailto), enlaces RRSS, marca de agua monumental, reloj en vivo en hora de España y ubicación.
  - Animación Bouncy Footer Oficial: Implementada con `MorphSVGPlugin` de GSAP para interpolación cúbica fluida entre `down` y `center` con rebote elástico (`elastic.out(1+v, 1-v)`), eliminando cualquier franja oscura o desajuste de altura con el contenedor inferior.
  - Cero Hardcoding y Mandato i18n Estricto: Absolutamente todo texto o etiqueta que aparezca en la interfaz debe provenir exclusivamente de los diccionarios `es.json` y `en.json`. Prohibido cualquier literal en el código JSX/Astro.
  - Sincronización Estricta con el Preloader: Lenis y todas las animaciones GSAP esperan al evento `synthex:page-ready` (emitido al completarse la metamorfosis del logotipo y descorrerse el telón) para prevenir que los elementos se muevan o se activen antes de tiempo.
  - Corrección de Doble Scroll en Command Palette: Event listener en modal con `{ passive: false }` redirigiendo `e.deltaY` únicamente cuando el cursor interactúa fuera de `resultsContainer`.
  - Autonomía Determinista en Bento: Supresión de botones de simulación táctil manual en la tarjeta de arquitectura local-first; sustitución por telemetría autónoma y validación criptográfica dirigida por scroll.
  - Blindaje contra Errores ERESOLVE en CI/CD (Netlify): Inclusión mandatoria de `.npmrc` con `legacy-peer-deps=true` y configuración de `NPM_FLAGS = "--legacy-peer-deps"` en `netlify.toml` `[build.environment]` para neutralizar bloqueos por peer dependencies estrictas en runners de despliegue automatizado.
- **2026-09-22**:
  - Incorporación mandatoria de TDD (Test-Driven Development) con Vitest para el desarrollo de features y lógica frontend interactiva (shells, parsers, VFS, máquinas de estado y física de juegos) en `brand/landing/`.
  - Definición de directivas estéticas puras Synthex: erradicación definitiva del Lima Cinético (`#CCF586`) en favor de tonos pasteles inspirados en el Pistacho (`#E0F9B5`), suelo tipográfico ergonómico de 13-14px para metadatos y 15-16px para cuerpos, reestructuración de la terminal bare-metal a un stream continuo nativo Unix, y oscurecimiento con grano analógico 35mm para el pie de página.
- **2026-09-26**:
  - Incorporación de directivas pedagógicas para el portal de servicios públicos (`F-BRD-02`): integración de bocadillos informativos interactivos `(?)` (tooltips/popovers accesibles) para términos técnicos (RoE, Retesting, Rollover, OWASP, SSL Pinning), casos de uso exhaustivos en las 4 modalidades abarcando desarrollo de software, modernización, automatización de procesos y ciberseguridad, y clarificación mandatoria de que la Modalidad 4 (Soporte Bajo Demanda) queda sujeta a estudio previo de viabilidad sin aceptación automática garantizada.
  - **Prevención Estricta de Parpadeo (Anti-Flicker / FOUC) en Renderizado y Pestañas:** Queda terminantemente prohibido mezclar clases utilitarias de transición CSS (`transition-opacity`) con animaciones de opacidad de GSAP (`gsap.fromTo` / `autoAlpha`). Los paneles ocultos deben usar exclusivamente `hidden` sin clases CSS transicionales intermedias que compitan con el motor de animación. Asimismo, el cambio de pestañas debe preservar la altura del contenedor (`min-height` dinámico o animación de altura suave) para erradicar saltos de scroll y recolocaciones bruscas en pantalla.
  - **Convención de Estilo UI en Páginas de Servicios:** Casos de uso y detalles técnicos siempre situados abajo, fuera de las tarjetas principales; erradicación de transformaciones `uppercase` en títulos y kickers (usar siempre *sentence case* limpio); supresión de píldoras/bundles decorativos superfluos sobre el hero; distinción clara del plan "Mejor calidad / precio" en cada modalidad; y margen inferior seguro (`pb-36` / `pb-44`) respecto al footer elástico para evitar solapamientos con la curva SVG (`FooterBounceCurve`).
- **2026-09-28**:
  - Erradicación completa de la jerga críptica 'bare metal' en toda la web de marca y componentes interactivos, renombrando la consola a `InteractiveTerminal` y normalizando los prompts a `synthex@terminal:~$` con copys naturales orientados a ingeniería de precisión y soberanía técnica.
- **2026-10-19 (Rediseño y Clarificación Integral v2 con Synthex Refined Tech)**:
  - Implementación completa del plan de clarificación y rediseño de la landing corporativa (`brand/landing/plan_rediseño_landing_srt.md`) conforme a las directivas de Synthex Refined Tech (SRT).
  - **Hero enfocado en Transparencia:** Nuevo titular y subtítulo institucional centrado en precios cerrados, código auditable y trato directo de ingeniero a ingeniero sin ataduras, respaldado por 3 compromisos clave y botones estándar SRT (`st-button-primary`, `st-button-outline`).
  - **Cliente Institucional SD-KPI / SD-M GmbH (`ClientTrust.astro`):** Presentación sobria, minimalista y veraz con logotipo SVG analítico, enlace oficial a `https://sd-kpi.com/` y desacoplamiento de accesibilidad (`aria-label`) del texto visible de dominio (`data-i18n="client_trust.domain"`), erradicando textos o descripciones técnicas inventadas.
  - **Sección Práctica "Cómo trabajamos" (`HowWeWork.astro`):** Sustitución del antiguo manifiesto denso por un flujo pragmático en 3 pasos secuenciales (01. Diagnóstico y alcance cerrado, 02. Ingeniería y pruebas rigurosas, 03. Puesta en marcha y entrega completa), con badges internacionalizados (`step_X_badge`) y cumplimiento estricto de sentence-case.
  - **Resumen de Soluciones en la Home (`HomeSolutions.astro`):** Cuadrícula Bento de 2 pilares técnicos con diseño SRT (`bento-grid-card`): Ingeniería y Desarrollo de Software & Ciberseguridad Ofensiva y DevSecOps, con CTAs directos hacia `/servicios/`.
  - **Retirada de la Terminal en la Home:** Desconexión de la terminal interactiva del flujo principal y de la Command Palette para mantener la atención del usuario en claridad de servicios y conversión.
  - **Reestructuración de `/servicios/`:** Agrupación formal en 2 pilares (Ingeniería y Desarrollo con Proyectos Llave en Mano + Bolsas Flex, y Ciberseguridad con Auditorías periciales + Retainers DevSecOps), soporte para enrutamiento directo por hash (`handleHashRoute`), inicialización `opacity: 0` en `tab-pill-indicator` para erradicar FOUC y normalización a componentes SRT.
  - **Saneamiento Cromático y de Estilo:** Erradicación de clases arbitrarias (`hover:scale-[1.02]`), eliminación de cadenas residuales `#CCF586` en foco y preloader sustituyéndolas por `#E0F9B5`, y supresión de clases `uppercase` en kickers.
  - **Validación Automatizada Rigurosa:** Suite Vitest ampliada a 90 tests unitarios en verde (`redesign-v2.test.ts`), `astro check` con 0 errores y compilación estática de producción (`npm run build`) validada con 8 rutas generadas en `dist/`.
- **2026-10-19 (Refactorización Visual, Componentes SRT, Tipografía, Navegación y SEO v3)**:
  - **Selector de Idioma Restaurado:** Vuelta al botón inline pill (`ES / EN`) interactivo en `LanguageSelector.astro` con acento pistacho y animación ripple radial por coordenadas (`switchLanguageWithRipple`) sin recarga de página.
  - **Logotipo Oficial SD-M GmbH:** Integración del activo oficial de imagen (`/brand/sd-m-logo.png`) en `ClientTrust.astro` alojado en un contenedor blanco/pizarra sobrio y estilizado con enlace verificado a `https://sd-kpi.com/`.
  - **Ergonomía Tipográfica Elevada:** Erradicación total de tamaños microscópicos (<14px). Textos descriptivos elevados a `text-sm text-muted` (14px) y `text-base` (16px), kickers en `text-sm font-mono` y títulos en `text-base sm:text-lg font-display`.
  - **Corrección de Bugs Visuales:** Eliminado `overflow-hidden` interior en Hero para lucir el isotipo completo sin recortes; compactación vertical armónica de Hero y ClientTrust eliminando `min-h-[100dvh]`; ampliación del margen inferior en Bento a `pb-40+` antes del Footer; y corrección del oscurecimiento de fondo `#0f0f0f` en `FooterBounceCurve.astro` acotando la máscara de grano a `inset-0`.
  - **Command K Exhaustivo:** Cobertura de todas las secciones de Home (`#hero`, `#confianza`, `#soluciones`, `#como-trabajamos`, `#estudio`, `#contacto`) y Servicios (`/servicios/`, `#panel-engineering`, `#panel-turnkey`, `#panel-packs`, `#panel-cybersecurity`, `#panel-fixed`, `#panel-retainers`, `#panel-on-demand`, `#panel-faq`) con enrutamiento reactivo determinista entre páginas.
  - **Navbar Enfocado:** 4 secciones nucleares de navegación: Soluciones (`#soluciones`), Cómo trabajamos (`#como-trabajamos`), Servicios (`/servicios/`) y Contacto (`#contacto`).
  - **SEO y Metadatos de Alto Impacto:** Title y Description actualizados en `site.ts`, `Layout.astro`, `es.json` y `en.json` alineados con la propuesta de ingeniería y ciberseguridad con total transparencia; Schema.org estructurado con `OfferCatalog` formal; y soporte de `canonicalPath` y `<slot name="head" />`.
  - **Verificación Exhaustiva:** 102 tests unitarios en Vitest (`redesign-v3.test.ts`), `astro check` con 0 errores y 0 warnings, y `astro build` con 8 páginas estáticas.
- **2026-10-19 (Corrección de Opacidad en Tooltips, Alineación Anti-Desborde y Titular con Subrayado Ondulado Trazado SRT)**:
  - **Corrección de Opacidad del Tooltip (`InfoBubble.astro`):** Descubierta y subsanada la causa raíz de la aparente transparencia: el uso de la clase inexistente `bg-charcoal-surface` (en el preset de Tailwind `charcoal` está declarado como valor hexadecimal escalar `#111111` y no como objeto, por lo que la clase no se generaba y dejaba el fondo en `transparent`). Sustituido por `bg-[#141414]` sólido con `border border-white/20`, sombra 2xl y flecha a juego `border-t-[#141414]`.
  - **Alineación Anti-Desborde y Clamping:** En `FlexPacksSelector.astro`, corregido `align="left"` a `align="right"` en el selector SLA para evitar que el popover se saliera por el borde derecho de la tarjeta y la pantalla. Incorporada contención horizontal y vertical dinámica en JavaScript para invertir la burbuja si colisiona con el borde superior del viewport (`rect.top < 60`).
  - **Espaciado en Sublínea de Precios:** Añadido `gap-3` y simplificado a `€/h` en `FlexPacksSelector.astro` para evitar colisión de texto entre la tarifa horaria y el ahorro en tarjetas estrechas.
  - **Promoción a SRT de Titular con Subrayado Ondulado Trazado (`wavy-underline-heading` / `SRT-GSAP-UND01`):** Creado componente canónico en `brand/synthex-refined-tech` con implementaciones nativas en Angular 19+ (`st-wavy-underline-heading`), React 19 (`<WavyUnderlineHeading />`) y HTML/Tailwind, sincronizado en el registro (28 componentes) y visor interactivo con botón de recarga.
- **2026-10-20 (Arquitectura Canónica SRT en Astro, Erradicación Total de Textos Hardcodeados 100% i18n, Blindaje de Desborde en Packs y Cero Clases Arbitrarias)**:
  - **Exportación Canónica Astro en Synthex Refined Tech (SRT):** Creado el módulo de exportación de componentes nativos Astro en `@synthex-engineers/refined-tech/astro` (`brand/synthex-refined-tech/src/components/library/astro/index.ts`) con 9 componentes de UI fundamentales (`ButtonPrimary`, `ButtonSecondary`, `ButtonOutline`, `ClientTrustCard`, `HelpTooltip`, `LanguageSelectorPill`, `ProcessStepCard`, `SolutionBentoCard`, `WavyUnderlineHeading`). Integrado en `package.json` de SRT con exportación `"./astro"`, sincronizado mediante `scripts/sync-components.js` y cubierto por tests de integración.
  - **Adopción Estricta de Componentes Canónicos SRT en la Landing:** Refactorizados los componentes locales de `brand/landing/` para consumir directamente las primitivas de SRT:
    - `ClientTrust.astro` consume `ClientTrustCard`.
    - `HowWeWork.astro` consume `ProcessStepCard`.
    - `HomeSolutions.astro` consume `SolutionBentoCard`.
    - `LanguageSelector.astro` consume `LanguageSelectorPill` con enlace de eventos dinámicos `switchLanguageWithRipple`.
    - `InfoBubble.astro` actúa como wrapper de compatibilidad universal delegando en `HelpTooltip` de SRT.
    - Componentes de precios (`FixedProjectsGrid`, `RetainersCard`, `FlexPacksSelector`, `OnDemandCard`, `LegalDisclaimer`) unificados en el consumo de `HelpTooltip`.
  - **Solución Definitiva del Desborde en Packs de Horas (`FlexPacksSelector.astro`):** Reubicado el badge de porcentaje de ahorro/descuento en la fila superior de la tarjeta junto a la etiqueta de tarifa cerrada (`closed_rate`), evitando que compita espacialmente o cause desbordes visuales horizontales en la fila de precios numéricos y tarifas por hora.
  - **Erradicación Total y Exhaustiva de Textos Hardcodeados (Mandato 100% i18n):**
    - Saneados todos los textos literales y ternarios dispersos en scripts o atributos:
      - `Hero.astro`: el listener de `synthex:lang-changed` consume dinámicamente `dictionaries[lang].hero.*` erradicando textos fijos en JavaScript.
      - `BentoCardStandards.astro` y `BentoCardPrinciples.astro`: internacionalizados badges, textos de pie y notas de certificación con `data-i18n`.
      - `BentoCardPalette.astro` y `palette-controller.ts`: mensajes de copiado toast internacionalizados mediante `dict.command_palette.toast_copied` y `dict.bento.card_palette.copied`.
      - `ServicesHero.astro`: atributo `aria-label` de navegación de pestañas internacionalizado con `data-i18n-aria="a11y.services_tabs_label"`.
      - `ServicesPage.astro`: Schema.org de servicios alimentado con descripciones localizadas (`t.services.*`).
      - `ServicesTabManager.astro`: atributos `data-service-cta` y prefijo de asunto para el formulario de contacto internacionalizados mediante claves de traducción.
      - `404.astro`: página de error 404 completamente localizada con detección de idioma preferido y enlace de retorno traducido.
    - Nuevas claves añadidas en paridad estricta entre `es.json` y `en.json` (`a11y.services_tabs_label`, `command_palette.toast_copied`, `contact.form.subject_request_prefix`, `bento.card_standards.*`, `bento.card_engineering.*`, `not_found.*`).
  - **Erradicación de Clases Arbitrarias de Escala:** Sustituidas todas las clases de corchetes manuales (`hover:scale-[1.01]`, `hover:scale-[1.02]`, `active:scale-[0.98]`, etc.) en las tarjetas de servicios y contacto por tokens estándar del sistema (`hover:scale-105 active:scale-95`).
  - **Verificación Completa de Suites:** 105 tests unitarios en Vitest pasando al 100% en `brand/landing`, 15 tests en `brand/synthex-refined-tech`, `astro check` con 0 errores, 0 warnings y 0 hints, y compilación estática de producción (`npm run build`) validada con 8 rutas estáticas generadas.
  - **Depuración Visual de Cards de Servicios, Corrección de Doble Dos Puntos y Cálculo Dinámico Reactivo de FooterBounce:**
    - **Cards de "Cómo trabajamos" (`HowWeWork.astro` / `ProcessStepCard`):** Purificación absoluta de la composición visual eliminando badges y divisiones inferiores superfluas, dejando estrictamente los 4 elementos esenciales: número de paso (`stepNumber` en font-mono verde pistacho), icono en caja redondeada con micro-borde, título en font-display blanco y subtítulo descriptivo en font-sans.
    - **Cards de Bolsas de Horas (`FlexPacksSelector.astro`):** Ampliado el ancho útil con contenedor `max-w-7xl` y `gap-6 lg:gap-8`. Erradicada la caja interior de precios sobrecargada, "TARIFA PÚBLICA ÚNICA Y CERRADA", badges de descuento cortados y cálculos redundantes de ahorro. Estructura unificada en 7 elementos precisos: horas, duración de validez, título, subtítulo, tarifa destacada + coste por hora, ventajas estructuradas con tooltips y botón CTA directo.
    - **Cards de Retainers (`RetainersCard.astro`):** Eliminado el subtítulo redundante al lado de la píldora superior. Estructura alineada estrictamente con horas/mes, título, subtítulo, cuota y coste/hora, ventajas con tooltips y botón CTA.
    - **Corrección de Doble Dos Puntos (`::`):** Corregida la clave de internacionalización `effective_rate_label` en `es.json` y `en.json` suprimiendo los dos puntos integrados en la cadena para evitar la colisión `Tarifa efectiva::` en la plantilla de retainers.
    - **Cálculo Reactivo y Determinista del Rebote del Footer (`FooterBounceCurve.astro` & `ServicesTabManager.astro`):** Implementado un `ResizeObserver` continuo en `document.body` que recalcula las coordenadas absolutas de `ScrollTrigger` mediante `ScrollTrigger.refresh()` y sincroniza el motor de scroll suave (`lenis.resize()`) ante cualquier variación en la altura de la página (conmutación entre pestañas de servicios, cambio dinámico de idioma, redimensionado de ventana o apertura/cierre de acordeones `<details>`), garantizando que el rebote elástico se dispare siempre con precisión matemática.
- **2026-10-20 (Desacople de Dependencias Relativas y Despliegue en Netlify con @synthex-engineers/refined-tech):**
  - **Sustitución de Dependencia Local `file:..` por Paquete NPM:** Sustituida la dependencia rota en CI/CD (`"@synthex/refined-tech": "file:../synthex-refined-tech"`) por el paquete versionado oficial `"@synthex-engineers/refined-tech": "^1.0.0"`. En desarrollo local se vincula vía `npm link`, permitiendo iteraciones inmediatas sin necesidad de publicar en cada micro-cambio.
  - **Migración Universal de Imports:** Actualizadas las 16 referencias en componentes (`ClientTrust`, `HomeSolutions`, `HowWeWork`, `LanguageSelector`, componentes de servicios), `tailwind.config.mjs`, `global.css` y suites de test al nuevo scope `@synthex-engineers/refined-tech`.
  - **Blindaje del CI/CD de Netlify:** Con el paquete publicado en el registro de NPM, el runner de Netlify (`synthex-engineers.netlify.app`) ejecuta `npm install` y `npm run build` de forma limpia y autónoma sin depender de rutas del sistema de archivos fuera de su árbol Git.
- **2026-10-20 (Cinemática Sticky Rubber-Band con Snap-Bounce y Estandarización de Cards de Precios):**
  - **Mecánica "Sticky Rubber-Band & Snap Bounce" (`FooterBounceCurve.astro`):**
    - Al asomar el fondo visible del footer (`wrap`) por el borde inferior de la pantalla (`start: "top bottom"`), la curva SVG se comba dinámicamente hacia abajo (`Q 720,Y`) en tiempo real proporcional al scroll recorrido (`0px` a `150px`), simulando estar físicamente adherida al fondo de la pantalla.
    - Al superar el umbral de tensión de 150px, se produce el despegue (*snap*) y se libera la energía acumulada con una oscilación elástica libre (`elastic.out(1.2, 0.35)`) de 1.8 segundos hasta alcanzar el reposo (`Y = 0`).
    - Bidireccionalidad determinista: Si el usuario invierte el scroll hacia arriba antes o durante la animación, se cancela cualquier tween libre y el punto central vuelve a anclarse suavemente al fondo de la pantalla, replegándose en proporción al scroll hasta quedar plano al salir por abajo (`onLeaveBack`).
  - **Cards de Precios Depuradas:** En `FixedProjectsGrid`, `FlexPacksSelector` y `RetainersCard`, los precios se alojan en contenedores redondeados `rounded-2xl bg-white/[0.03] border border-white/5` con divisor sutil, suprimiendo la etiqueta redundante "Tarifa pública única y cerrada" y badges de descuento desbordados.
  - **Sincronización SSOT en el Vault:** Actualizada la especificación de arquitectura cinemática en `vault/Arquitecturas/Web de Marca Synthex - Arquitectura - Suite de Animaciones GSAP.md` y la tarea correspondiente en `vault/Tareas/`.
- **2026-10-20 (Aislamiento de CI/CD en Netlify: Exclusión de Tests en tsconfig y Saneamiento de Imports):**
  - **Exclusión Mandatoria de Test Suites en `tsconfig.json`:** En proyectos Astro, `astro check` compila y valida todos los archivos incluidos en el proyecto TypeScript. Al no existir un bloque `exclude` en `tsconfig.json`, `astro check` intentaba verificar los tests unitarios (`*.test.ts`) como código fuente productivo. Se blindó `tsconfig.json` incorporando `"exclude": ["dist", "node_modules", "src/**/*.test.ts", "src/**/*.spec.ts"]`, delegando la validación de tests exclusivamente a Vitest.
  - **Saneamiento de Rutas Relativas Externas al Repositorio:** En `src/services/redesign-v3.test.ts`, se sustituyó la importación relativa que apuntaba al repositorio hermano (`../../../synthex-refined-tech/registry/components.json`) por el paquete NPM canónico `import { registry as srtRegistry } from '@synthex-engineers/refined-tech'`. Asimismo, se protegieron las comprobaciones de archivos locales con `fs.existsSync` condicionales para permitir que las pruebas pasen indistintamente en el monorepo y en runners de CI/CD aislados como Netlify.
  - **Compatibilidad Universal del Preset de Tailwind:** En `src/srt-integration.test.ts`, se refactorizó la importación del preset para garantizar compatibilidad con cualquier resolución de módulos (ESM / CJS), y en el paquete SRT se eliminó la directiva redundante `export = preset;` en `tailwind-preset.d.ts` para evitar colisiones TS1192 con `export default`.
- **2026-10-20 (Diagnóstico y Solución Definitiva de Tooltips, Saneamiento de Purga Tailwind y Adopción Universal de SRT v1.0.2):**
  - **Diagnóstico y Corrección de Tooltips Inoperativos:**
    1. *Causa Raíz Principal (Purga de Tailwind):* En `tailwind.config.mjs`, el array `content` limitaba el rastreo exclusivamente a `./src/**/*.{...}`. Al consumirse `HelpTooltip` desde el paquete `@synthex-engineers/refined-tech`, el compilador de Tailwind nunca inspeccionaba los archivos del paquete, por lo que las clases dinámicas de interacción (`group/bubble`, `group-hover/bubble:opacity-100`, `group-focus-within/bubble:opacity-100`, etc.) no existían en el CSS generado, dejando el tooltip congelado en `opacity: 0` y `pointer-events: none`.
    2. *Causa Secundaria (Falta de Soporte Táctil/Clic):* El componente carecía de manejador de eventos `click`, impidiendo su apertura en dispositivos táctiles/móviles o cuando el usuario hacía clic directo en el icono `?`.
    3. *Solución:* Se incorporó un bloque `<style is:global>` directamente en `HelpTooltip.astro` de SRT que garantiza por CSS la visibilidad en `:hover`, `:focus-within` y estados activos (`data-state="open"` / `.is-open`) independientemente de Tailwind; se implementó delegación universal de eventos para soportar clic/tap, `Escape`, *click-outside* y cierre en scroll; y se amplió el `content` de `tailwind.config.mjs` hacia `./node_modules/@synthex-engineers/refined-tech/dist/**/*.{astro,js}` y `../../node_modules/...` evitando escanear carpetas `node_modules` completas.
  - **Adopción Universal de Componentes Canónicos SRT en la Landing:**
    - `Preloader.astro`: Delegado canónicamente en `Preloader` de `@synthex-engineers/refined-tech/astro`.
    - `FooterBounceCurve.astro`: Delegado canónicamente en `FooterBounceCurve` de `@synthex-engineers/refined-tech/astro`.
    - `ServicesHero.astro`: Titular monumental con subrayado ondulado migrado a `WavyUnderlineHeading` de `@synthex-engineers/refined-tech/astro` con `as="h1"`, suprimiendo la lógica inline duplicada.
  - **Verificación Exhaustiva:** 107 tests unitarios en Vitest pasando al 100% en `brand/landing`, 15 tests en `brand/synthex-refined-tech`, `astro check` con 0 errores, 0 warnings y 0 hints, y compilación estática de producción validada en 872ms con 8 páginas generadas en `dist/`.
- **2026-10-20 (Contención Estricta de HelpTooltip en Viewport, Despeje Vertical de '?' y Fondo Completo en Footer):**
  - **Despeje Vertical y Salida Justo Arriba de '?' (`HelpTooltip.astro`):**
    - Se fijó la posición vertical del popover con `bottom: calc(100% + 8px)` y flecha de 5px hacia abajo, garantizando que el popover aparezca exactamente por encima del botón de interrogación `?` a 8px de separación sin taparlo jamás.
    - Se dotó al tooltip de inversión vertical automática (`.is-inverted`) anclándose a `top: calc(100% + 8px)` cuando el botón queda a menos de 60px del límite superior de la ventana o de la cabecera fija.
  - **Contención Horizontal Antidesbordamiento (Zero Viewport Overflow):**
    - *Causa raíz del desbordamiento anterior:* En el `<style is:global>` previo, la regla `transform: translateY(0) !important;` sobrescribía la propiedad `transform` de Tailwind, destruyendo la translación horizontal `-translate-x-1/2` del tooltip. Al perder el centrado, el popover empezaba en el centro del botón y se extendía 288px hacia la derecha, provocando un desbordamiento masivo que se salía de la pantalla en dispositivos móviles y ensanchaba el `scrollWidth` del documento.
    - *Solución Matemática Determinista:* Se eliminó la manipulación de `transform` en CSS global (usando transiciones de `opacity` y `visibility`), se acotó el ancho a `max-w-[calc(100vw-32px)]` para pantallas estrechas, y se implementó el cálculo en `reposition()`: `shiftX = (viewportWidth - margin) - idealRight`. El tooltip se desplaza horizontalmente lo justo para mantenerse dentro de la pantalla a 16px del borde, mientras que la flecha indicadora se desplaza en sentido inverso (`arrowLeft = (tooltipWidth / 2) - shiftX`) para mantenerse apuntando con precisión al centro del botón `?`.
  - **Fondo de Ancho Completo en el Footer (`Footer.astro` y `global.css`):**
    - Se aplicó `w-full` explícito a `<footer id="contacto">` y `w-full min-w-full` a `footer-bounce-wrap` en `FooterBounceCurve.astro`, expandiendo el filtro de grano SVG a `width="100%"` para abarcar pantallas de cualquier resolución (incluyendo ultra-wide).
    - En `global.css`, se sustituyó la directiva restrictiva `max-width: 100vw` por `width: 100%; max-width: 100%;` para erradicar desfases provocados por la barra de desplazamiento vertical en Windows o scrollbars que dejaban una franja negra a la derecha.
  - **Publicación y Despliegue Automatizado:** Publicado el paquete `@synthex-engineers/refined-tech@1.0.3` en NPM y actualizada la landing a `v1.0.1` con dependencia `^1.0.3`. Validados 108 tests unitarios pasando al 100% y build de Astro en 994ms.
- **2026-10-29 (Resolución de Congelación en iOS Safari, QuotaExceededError en Modo Privado, GPU Compositing y Bucle de ResizeObserver):**
  - **Diagnóstico y Causa Raíz de la Congelación de Animaciones en iOS:**
    1. *Excepción Fatal en Modo Navegación Privada de Safari (Causa Crítica Primaria):* En `Preloader.astro` (y varios componentes de la landing), se ejecutaba `sessionStorage.setItem('synthex_preloaded_session', 'true')` directamente sin bloque de captura de excepciones. En iOS Safari (especialmente en Modo Privado), el acceso o escritura en `sessionStorage` lanza de forma síncrona `QuotaExceededError` (DOMException 22). Al dispararse dentro del callback `onComplete` del preloader a los 0.7s, la excepción no capturada abortaba el *ticker* interno de `requestAnimationFrame` de GSAP. Como la animación del titular del Hero dura aproximadamente 1.71s (inicio en t=0.05s y stagger por letra), a los 0.7s (aproximadamente en la letra 25-30) el ticker de GSAP moría repentinamente, congelando las letras en pantalla e impidiendo la ejecución de las animaciones restantes (ScrollTrigger, Bento, secciones inferiores), dejando la página casi en blanco.
    2. *Sobrecarga de Composición GPU en WebKit (Stall de Hilo Compositor):* En `Hero.astro`, los 64 caracteres individuales del titular tenían asignada de forma estática en CSS la propiedad `will-change-transform`, situados encima de un resplandor ambiental con filtro `blur-[140px]`. En dispositivos iOS con memoria gráfica unificada limitada, asignar 64 capas de composición de hardware simultáneas sobre un filtro gaussiano masivo provocaba cuellos de botella severos y saturación en el hilo compositor de WebKit.
    3. *Bucle Infinito de Recálculo en ResizeObserver (`FooterBounceCurve.astro`):* Un `ResizeObserver` monitorizaba `document.body` y disparaba `ScrollTrigger.refresh()` con un debounce de 60ms. En WebKit, `ScrollTrigger.refresh()` forzaba una lectura/escritura de geometría que alteraba sutilmente la altura del scroll, disparando de nuevo el `ResizeObserver` cada 60ms de manera ininterrumpida.
  - **Medidas de Mitigación y Blindaje Aplicadas:**
    1. *Almacenamiento Seguro Resiliente:* Implementadas funciones `getSafeSessionStorage()` y `setSafeSessionStorage()` con fallback en memoria `window.__synthex_session_fallback` ante cualquier `QuotaExceededError` o `SecurityError`, protegiendo `Preloader.astro`, `FooterBounceCurve.astro`, `Layout.astro` y todas las secciones de la landing.
    2. *Optimización de Capas GPU en WebKit:* Eliminada la clase estática `will-change-transform` de las 64 letras en `Hero.astro`, añadido `clearProps: "transform"` al concluir la animación stagger para liberar memoria gráfica, reducido el blur del resplandor en móviles (`blur-[80px]` en pantallas pequeñas y `blur-[140px]` en escritorio), y protegido el cálculo de `getTotalLength()` del vector de subrayado con fallback de seguridad (320px) y `autoRound: false`.
    3. *Filtro de Umbral Delta en ResizeObserver:* Incorporado un umbral mínimo de variación de altura (`Math.abs(height - lastBodyHeight) > 15`) para abortar bucles continuos de refresco en WebKit.
  - **Actualización de Dependencias y Monorepo (Prevención Activa de CVEs):**
    - Actualizado `npm` global a `12.2.1`.
    - Actualizadas dependencias en `brand/landing/package.json`: `astro` a `^7.4.4`, `@astrojs/check` a `^0.9.12`, `gsap` a `^3.15.0`, `lenis` a `^1.3.27`, `tailwindcss` a `^3.4.19`, y `vitest` a `^5.0.5`.
    - Configurado `allowScripts` en el `package.json` raíz (`esbuild` y `sharp`) conforme a las políticas de seguridad de npm 12.
    - Subsanada la resolución de `typescript` en el monorepo instalando `typescript@^5.9.3` en `devDependencies` raíz para permitir la correcta ejecución de `@astrojs/check` sin prompts interactivos.
  - **Verificación TDD y Compilación:**
    - Suite Vitest ampliada a 117 tests unitarios pasando en verde (13 archivos de test), incluyendo 9 pruebas unitarias específicas de prevención de congelación y erradicación de saltos en caracteres (`src/services/ios-freeze-prevention.test.ts`).
    - Suite de Synthex Refined Tech con 15/15 tests en verde.
    - `astro check` ejecutado con 0 errores, 0 warnings y 0 hints, y compilación estática de producción (`npm run build:landing`) completada exitosamente generando 8 rutas estáticas en `dist/`.
  - **2026-11-09 (Release v1.0.3 - Sustitución de Mailto por Netlify Forms Nativo, Correo Corporativo y Limpieza TDD):**
    - Estandarizado el correo corporativo de contacto en `src/config/site.ts`, `ContactCard.astro` y `contact-mailto.ts` a `synthexengineers@gmail.com`.
    - El correo personal de [[Daniel Marchena Jiménez]] (`danielmarchenajimenez2002@gmail.com`) queda preservado y catalogado formalmente en el Vault (`vault/Personas/Daniel Marchena Jiménez.md`) y en la memoria global del usuario.
    - Sustituido el antiguo comportamiento `mailto:` dependiente de cliente de escritorio (que no enviaba datos en navegadores y abría Outlook como borrador) por **Netlify Forms nativo con envío AJAX directo** (`data-netlify="true"` y `fetch("/")`), proporcionando estado de carga, confirmación de éxito en la propia tarjeta, reseteo de formulario, botón para copiar correo con badge dinámico y acceso directo a Gmail Web.
    - Erradicada la referencia al dominio obsoleto `synthex.dev` por `synthex-engineers.netlify.app`.
    - Saneada la prueba unitaria en `src/services/ios-freeze-prevention.test.ts` asegurando compatibilidad con `fromTo` y `clearProps: "transform"`.
    - Validada la suite de Vitest (116/116 tests en verde) y compilación estática `astro check && astro build` exitosa con 0 errores y 0 advertencias generando la nueva versión `v1.0.3`.











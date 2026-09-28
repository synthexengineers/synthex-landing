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


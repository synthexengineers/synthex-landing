<p align="center">
  <img src="assets/banner.svg" alt="Synthex Landing - Web corporativa oficial de Synthex Engineers" width="100%" />
</p>

<h1 align="center">Synthex Landing</h1>

<p align="center">
  Web corporativa oficial de Synthex Engineers: ingenieria de software, ciberseguridad y tarifas publicas cerradas
</p>

<p align="center">
  <a href="https://app.netlify.com/projects/synthex-engineers/deploys"><img src="https://api.netlify.com/api/v1/badges/9e75bdb9-2fce-47f0-b817-87bb639133a2/deploy-status" alt="Netlify Status" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-E0F9B5?style=flat-square&labelColor=111111" alt="MIT License" /></a>
  <a href="https://github.com/synthexengineers/synthex-landing/issues"><img src="https://img.shields.io/github/issues/synthexengineers/synthex-landing?style=flat-square&labelColor=111111&color=2A2A2A" alt="Open Issues" /></a>
  <a href="https://synthex-engineers.netlify.app"><img src="https://img.shields.io/badge/Web-En%20Produccion-111111?style=flat-square&labelColor=E0F9B5" alt="Web en produccion" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> | <strong>Español</strong>
</p>

---

## Descripcion general

**Synthex Landing** (`synthexengineers/synthex-landing`) es el portal institucional publico de [Synthex Engineers](https://github.com/synthexengineers), disenado para proyectar claridad, rendimiento estatico y rigor tecnico verificable.

Construido con **Astro**, **TypeScript**, **Tailwind CSS**, **GSAP**, **Lenis** y [`@synthex-engineers/refined-tech`](https://www.npmjs.com/package/@synthex-engineers/refined-tech), expone nuestro metodo de trabajo, el programa de partners en marca blanca y el catalogo de servicios a precio cerrado en espanol e ingles.

## Caracteristicas clave

- **Arquitectura estatica de alto rendimiento (Astro SSG):** Rutas localizadas (`/es/`, `/en/`, `/es/servicios/`, `/en/services/`, `/es/legal/`, `/en/legal/`) con deteccion automatica de idioma, metadatos `hreflang`, Schema.org JSON-LD y sitemap XML.
- **Cambio de idioma en vivo (`es` / `en`):** Conmutacion sin recarga con efecto radial via View Transitions en escritorio y cambio instantaneo en dispositivos tactiles o con `prefers-reduced-motion`.
- **Sistema de diseno Synthex Refined Tech:** Basado en tokens canonicos y primitivas reutilizables de `@synthex-engineers/refined-tech`.
- **Animaciones adaptativas a 60fps:** Entrada tipografica del Hero, `ScrollTrigger`, `FooterBounceCurve` con grano analogico 35mm, paleta de comandos `Cmd+K` y scroll suave con Lenis desactivado automaticamente en movil/iOS.
- **Despliegue endurecido en Netlify:** Envio asincrono con Netlify Forms y cabeceras estrictas de seguridad (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`) en `netlify.toml`.
- **Suite TDD con Vitest:** Pruebas deterministas sobre i18n, tarifas cerradas, calculadora de paleta de comandos, consola interactiva y prevencion de bloqueos en iOS.

## Stack tecnologico

- **Nucleo:** Astro 7, TypeScript 5, Tailwind CSS 3, GSAP 3, Lenis, `@synthex-engineers/refined-tech`
- **Calidad y pruebas:** Vitest, `astro check`
- **Despliegue:** Netlify CDN + Netlify Forms
- **Licencia:** MIT

## Inicio rapido

```bash
git clone https://github.com/synthexengineers/synthex-landing.git
cd synthex-landing
npm install
npm run dev
```

## Pruebas y compilacion

```bash
npm test
npm run check
npm run build
```

## Contribuir, seguridad y licencia

- Guia de contribucion: [CONTRIBUTING.md](CONTRIBUTING.md)
- Codigo de conducta: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- Divulgacion responsable de vulnerabilidades: [SECURITY.md](SECURITY.md)
- Licencia: [MIT](LICENSE)

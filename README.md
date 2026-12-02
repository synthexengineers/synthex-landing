<p align="center">
  <img src="assets/banner.svg" alt="Synthex Landing - Official corporate website of Synthex Engineers" width="100%" />
</p>

<h1 align="center">Synthex Landing</h1>

<p align="center">
  Official corporate website of Synthex Engineers: software engineering, cybersecurity audits &amp; transparent public pricing
</p>

<p align="center">
  <a href="https://app.netlify.com/projects/synthex-engineers/deploys"><img src="https://api.netlify.com/api/v1/badges/9e75bdb9-2fce-47f0-b817-87bb639133a2/deploy-status" alt="Netlify Status" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-E0F9B5?style=flat-square&labelColor=111111" alt="MIT License" /></a>
  <a href="https://github.com/synthexengineers/synthex-landing/issues"><img src="https://img.shields.io/github/issues/synthexengineers/synthex-landing?style=flat-square&labelColor=111111&color=2A2A2A" alt="Open Issues" /></a>
  <a href="https://synthex-engineers.netlify.app"><img src="https://img.shields.io/badge/Website-Live-111111?style=flat-square&labelColor=E0F9B5" alt="Live Website" /></a>
</p>

<p align="center">
  <strong>English</strong> | <a href="README.es.md">Español</a>
</p>

---

## Overview

**Synthex Landing** (`synthexengineers/synthex-landing`) is the official public corporate website of [Synthex Engineers](https://github.com/synthexengineers), engineered for clarity, fast static delivery, and verifiable technical rigor.

Built with **Astro**, **TypeScript**, **Tailwind CSS**, **GSAP**, **Lenis**, and [`@synthex-engineers/refined-tech`](https://www.npmjs.com/package/@synthex-engineers/refined-tech), it exposes our engineering methodology, white-label agency partnership program, and transparent fixed-price services catalog in Spanish and English.

## Key Features

- **Static-first performance (Astro SSG):** Localized routes (`/es/`, `/en/`, `/es/servicios/`, `/en/services/`, `/es/legal/`, `/en/legal/`) with automatic browser language detection, `hreflang` metadata, Schema.org JSON-LD, and XML sitemap generation.
- **In-place bilingual i18n (`es` / `en`):** Instant dictionary switching with View Transitions radial ripple on desktop and immediate static swap on touch/reduced-motion devices.
- **Synthex Refined Tech design system:** Built on official tokens and reusable Astro primitives from `@synthex-engineers/refined-tech`.
- **Adaptive 60fps animations:** Precision hero character reveal, `ScrollTrigger` orchestration, `FooterBounceCurve` with 35mm SVG grain, global `Cmd+K` spotlight command palette, and Lenis smooth scrolling with automatic mobile/iOS and `prefers-reduced-motion` safeguards.
- **Hardened static deployment:** Netlify Forms AJAX submission with honeypot protection plus strict security headers (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`) configured in `netlify.toml`.
- **Automated TDD suite:** Deterministic unit and contract tests with Vitest covering i18n, service pricing contracts, command palette calculator, interactive terminal VFS/shell, and mobile freeze prevention.

## Tech Stack

- **Core Stack:** Astro 7, TypeScript 5, Tailwind CSS 3, GSAP 3, Lenis, `@synthex-engineers/refined-tech`
- **Testing & Quality:** Vitest, `astro check`
- **Hosting & Forms:** Netlify Global Edge CDN + Netlify Forms
- **License:** MIT

## Quick Start

### Prerequisites

- Node.js 20+ and npm 10+

### Installation

```bash
git clone https://github.com/synthexengineers/synthex-landing.git
cd synthex-landing
npm install
```

### Usage

```bash
# Start local development server at http://localhost:4321
npm run dev

# Build static production output into dist/
npm run build

# Preview production build locally
npm run preview
```

## Testing and Quality Gates

Run the type check, Astro diagnostics, and full Vitest suite before opening a pull request:

```bash
npm test
npm run check
npm run build
```

## Project Structure

```text
synthex-landing/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   ├── config.yml
│   │   └── feature_request.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   └── banner.svg
├── public/
│   └── brand/                  # Official brand vectors & favicons
├── src/
│   ├── components/             # Astro UI sections & interactive modules
│   ├── config/                 # Site constants & closed services catalog
│   ├── easter-egg/             # Interactive Unix-style terminal & VFS tests
│   ├── i18n/                   # Spanish & English translation dictionaries
│   ├── layouts/                # Global HTML shell, SEO & Lenis setup
│   ├── pages/                  # Localized static routes (/es/, /en/)
│   ├── services/               # Deterministic business logic & TDD tests
│   └── styles/                 # Tailwind & focus/motion base styles
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── netlify.toml
├── README.es.md
├── README.md
└── SECURITY.md
```

## Contributing

Contributions, bug fixes, and accessibility improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request.

## Security

To report a security issue privately, please follow [SECURITY.md](SECURITY.md) or write to [synthexengineers@gmail.com](mailto:synthexengineers@gmail.com). Do not disclose vulnerabilities in public issues.

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for full details.

---

<p align="center">
  Built by <a href="https://synthex-engineers.netlify.app">Synthex Engineers</a> |
  <a href="https://github.com/synthexengineers">GitHub</a> |
  <a href="https://www.linkedin.com/company/synthex-engineers/">LinkedIn</a> |
  <a href="mailto:synthexengineers@gmail.com">synthexengineers@gmail.com</a>
</p>

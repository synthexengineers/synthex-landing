# Contributing to Synthex Landing

Thank you for your interest in contributing to **Synthex Landing** (`synthexengineers/synthex-landing`), maintained by [Synthex Engineers](https://github.com/synthexengineers).

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## Getting Started

1. Fork the repository on GitHub (`https://github.com/synthexengineers/synthex-landing`).
2. Clone your fork locally and create a dedicated branch from `main`:
   ```bash
   git clone https://github.com/<your-username>/synthex-landing.git
   cd synthex-landing
   git checkout -b feat/short-descriptive-name
   ```
3. Ensure your local environment matches the project stack: `Astro 7, TypeScript 5, Tailwind CSS 3, GSAP 3, Lenis, Vitest, @synthex-engineers/refined-tech`.

## Engineering Standards

Every contribution is expected to uphold Synthex Engineers' production quality baseline:

- **Test-Driven Development and Coverage:** New features and bug fixes must include automated tests. Minimum line coverage across modified modules must remain at or above **80%**.
- **Design System Discipline:** Reuse tokens and components from `@synthex-engineers/refined-tech` rather than hardcoding arbitrary CSS values or raw hex overrides.
- **Security and Secrets Hygiene:** Never commit API keys, tokens, credentials, `.env` files, or sensitive internal data. See [SECURITY.md](SECURITY.md) for reporting vulnerabilities.
- **Documentation Integrity:** Update `README.md`, `README.es.md`, and `CHANGELOG.md` whenever public interfaces, routes, or behavior change.

## Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` A new feature
- `fix:` A bug fix
- `docs:` Documentation-only changes
- `refactor:` Code change that neither fixes a bug nor adds a feature
- `test:` Adding or updating tests
- `chore:` Build process, CI, or tooling updates

Example:

```text
feat(i18n): refine services localization helper
```

## Pull Request Process

1. Run `npm test`, `npm run check`, and `npm run build` locally and verify all checks pass.
2. Keep pull requests focused on a single concern or issue.
3. Fill out the [Pull Request Template](.github/PULL_REQUEST_TEMPLATE.md) completely.
4. Link any related issue using `Closes #<issue-number>`.
5. Respond constructively to code review feedback.

## Questions and Support

- Open a GitHub issue using the appropriate template in `.github/ISSUE_TEMPLATE/`.
- Reach out to Synthex Engineers at [synthexengineers@gmail.com](mailto:synthexengineers@gmail.com) or via [https://synthex-engineers.netlify.app](https://synthex-engineers.netlify.app).

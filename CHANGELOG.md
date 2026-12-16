# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.1] - 2026-12-16

### Fixed

- An unsupported `?lang=` value (for example `?lang=de`) crashed the page. It now falls back to English.
- The toolbar (Events, Export, Import, color mode), import messages, the event drawer, error screens and screen reader labels now follow the selected language. Before, they stayed in English in the Russian version.
- Import errors are shown in the selected language.
- The close and delete buttons in the event drawer have accessible names.

### Changed

- A single-date event's field is labelled "Date" instead of "Start date".

## [0.1.0] - 2026-12-16

### Added

- Dates are kept between visits (localStorage) and can be shared by link: `?birth=YYYY-MM-DD&death=YYYY-MM-DD`.
- Life events: a drawer to add, list and delete point events and periods.
- Export and import of all data as a JSON file.
- Dark mode that follows the system, with a toggle (system, dark, light).
- Stats above the calendar: years and weeks lived and left, life progress.
- Web app manifest and icons, so the page can be added to the home screen.
- Open Graph and Twitter cards, canonical URL, error and 404 pages, an error boundary with a reset button.
- Version in the page footer, linked to this changelog.
- Tests for the calendar math and date validation (Vitest), CI with lint, type check, tests, build and `npm audit --audit-level=high`.

### Changed

- Next.js 15.1.6 to 16.5.2. Version 15.1.6 had critical advisories; `npm audit` now reports 0 vulnerabilities.
- The date picker locale follows the selected language instead of always Russian, and `<html lang>` follows it too.
- The calendar renders from a precomputed grid with memoized rows, so changing a date no longer re-renders all 5,200 cells.
- Canonical and Open Graph URLs default to the live deployment (lifetime-umber.vercel.app).
- `package.json` is the only version source; the separate `version` file is gone.

### Removed

- Service worker (`@ducanh2912/next-pwa`): the package is unmaintained and brought high-severity advisories. It was never deployed, so there is nothing to unregister.
- Unused create-next-app assets and CSS module.

## [0.0.11] - 2025-01-27

### Added

- Death date input with default value and life progress stats.
- Language selection (English, Russian) via URL.
- Birth date validation.

## [0.0.2] - 2025-01-27

### Added

- First version: a calendar of life in weeks with a birth date picker (Material UI).

[Unreleased]: https://github.com/suenot/lifetime/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/suenot/lifetime/releases/tag/v0.1.0

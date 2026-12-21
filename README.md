# grela.dev Roadmap

Public, machine-readable roadmap and audited status reports for Szczepan Grela's portfolio projects.

Live site: <https://roadmap.grela.dev/>

The repository includes the production Astro/React static roadmap published at `roadmap.grela.dev`. It reads validated project records and the versioned delivery-control catalog at build time, then generates an interactive overview, a cross-project compliance matrix and one detail page per project.

The repository is the source of truth for the published interactive roadmap website. It contains:

- the canonical portfolio implementation plan;
- bilingual project reports;
- normalized JSON data validated against JSON Schema;
- a shared production and rate-limiting standard;
- [web quality checklist](docs/web-quality-standard.md) for primary actions, errors, accessibility, privacy, content and monitoring;
- [anti-bot requirements and acceptance by application](docs/anti-bot-standard.md);
- [portfolio operations: migration downtime, final rolling releases and backups](docs/operating-standard.md), applicable to all current and future repositories;
- [planned repository hygiene, history review and neutral branch naming](docs/repository-hygiene-standard.md) for every repository;
- [Bitwarden setup, Chrome password import and secret rotation (P08)](docs/bitwarden-migration.md);
- [Coolify deployment checklist and known parser limitations](docs/coolify-deployment-checklist.md);
- [separate web/database/edge component releases, keys and recovery](docs/release-components-standard.md);
- a versioned compliance profile and evidence matrix for every project;
- source-audited planning estimates in hours and eight-hour work days;
- a responsive, Mini Metro-inspired Astro/React roadmap frontend;
- screenshot automation for deployed applications.

## Repository layout

```text
docs/                    Canonical plan, operational standards and site design
projects/<slug>/         One detailed report.md and one normalized project.json
schema/                  Public JSON Schema consumed by validation and the site
standards/               Versioned delivery-control catalog and applicability profiles
assets/screenshots/      Automatically refreshed application screenshots
assets/placeholders/     Original SVG fallbacks for unavailable or desktop projects
scripts/                 Cross-file validation and screenshot automation
src/                     Astro pages, shared styles and interactive React roadmap
public/                  Static site assets such as the original favicon
```

## Validate the data

```bash
python scripts/validate.py
python scripts/sync_reports.py --check
```

## Run the site locally

```bash
npm install
npm run dev
```

Open the local URL printed by Astro (normally `http://127.0.0.1:4321`). A production-equivalent static build is created with `npm run build`. Estimation assumptions are documented in [`docs/estimation-methodology.md`](docs/estimation-methodology.md). No production credentials, private infrastructure details, or user data belong in this repository.

---

# Roadmapa grela.dev

Publiczna, maszynowo czytelna roadmapa i raporty stanu projektów portfolio Szczepana Greli. Repozytorium stanowi źródło prawdy dla opublikowanej interaktywnej strony, przechowuje dwujęzyczne raporty, dane JSON, standard DevOps, prognozy oraz automatyczne screenshoty.

Repozytorium zawiera opublikowany statyczny frontend Astro/React: interaktywną mapę, macierz zgodności ze standardem v3, filtrowanie, PL/EN, jasny i ciemny motyw oraz generowane podstrony projektów. [Standard jakości stron](docs/web-quality-standard.md) podaje konkretne kryteria odbioru.

Publiczny plan portfolio i jego bieżące pakiety prac znajdują się w
[`docs/implementation-plan.md`](docs/implementation-plan.md). Szczegółowe
statusy i zagnieżdżone zadania infrastruktury są w prywatnym
`grela-dev-infrastructure/docs/current-priorities.md`; raporty projektów mają
własne daty audytu i nie są automatycznym odczytem bieżącej produkcji.

NetFilmx: [stan z 28–29 października — prywatne media i poprawka SDK aktywne, pozytywny test człowieka oczekuje](docs/2026-10-29-netfilmx-cutover-followup.md).
Ochrona mediów, pełne CD i backupy nowego wdrożenia mają osobne, nadal otwarte odbiory.

## License

Code and original documentation are licensed under the MIT License. Screenshots and third-party visual content are governed by [`NOTICE.md`](NOTICE.md).

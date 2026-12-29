# Smakosz Web App — status report / raport stanu

Audit date / data audytu: **2026-12-29**<br>
Estimated completion / szacowane ukończenie: **67%**<br>
Forecast / prognoza: **2026-10-21–2026-11-23**, 41–68 h, low confidence / pewność: low

> This report is synchronized from `project.json` and the versioned delivery-control catalog. / Raport jest synchronizowany z `project.json` i wersjonowanym katalogiem kontroli wdrożeniowych.

## English

### Purpose and current state

Engineering thesis on restaurant and dish discovery. The deployed demo supports the sample catalogue and verified accounts. The source retains ML training, recommendations and assisted moderation.

The project is technically mature, but public documentation, canonical hosting metadata, release integrity and ownership of the existing observability stack require work. Planning-only update October 17: add repository-hygiene at 0% with provisional 2–4 h, excluding unestimated history rewrite. Previous audit/source dates and task completion retained; aggregate progress/effort recalculated for new scope. Calendar bounds are historical and not rescheduled for this unscheduled task; confidence low pending repository review. December 21 reconciled production domain, mail, shared monitoring and the protected main readback. The remaining estimates retain their previous planning basis. The December 29 review confirmed the updated privacy page in production. December client polish also added the attributed demo hero and browser share fallback in PRs #19 and #20.

### Audit evidence

- **Repozytorium:** `SzczepanGrela/SmakoszWebApp` @ `60e4a934336635716535a585f430619ab21e4f14`
- **Source state:** The scoped December review includes main protection, demo polish, component releases and the public privacy page. Remaining estimates concern wider tasks.
- **Tests and CI:** August 25 baseline. Both public CI/CD workflows succeeded at 7d75ca1; no ruleset or GitHub environment exists. December 21 main ruleset requires pull requests and unit, client and integration checks.
- **Production:** August 25 baseline. smakosz.grela.dev did not resolve; running Smakosz containers were previously verified on the VPS under another/current address. December 17–21 verified the Coolify production environment, HTTPS catalogue and account delivery on smakosz.grela.dev. December 21 browser baseline exercised the catalogue at 390 px and 1440 px. Portal polish from 4c09fa81974a827939b8bc59d15d941a60261a80 is active. The client includes the verified stylesheet follow-up d97cb7548dd5dd6801e1f68388657ca1551a804f. The public mobile smoke passed search, dish and restaurant navigation, HTTP 404, privacy, CSP and the Turnstile frame. December 29 public Chromium at 390 px confirmed the updated privacy page, controller contact, guest search disclosure and account deletion information.

### v3 standard compliance

Profile: **VPS web application**. Statuses reflect only evidence available on the audit date.

[Web quality criteria and acceptance tests](../../docs/web-quality-standard.md).

| Control | Status | Evidence |
| --- | --- | --- |
| Repository governance | Partial | Main requires pull requests and unit, client and integration checks. The repository hygiene and licensing review remain open. |
| Quality CI | Partial | On December 29 main still required PRs and status checks. The December 21 production release records CI for individual components. Complete the broader workflow and release checks. |
| Immutable release | Partial | smakosz web app has some mechanisms but does not yet satisfy the complete v2 control. |
| Deployment access | Partial | smakosz web app has some mechanisms but does not yet satisfy the complete v2 control. |
| Network, TLS and client identity | Partial | Production HTTPS, canonical host and direct origin isolation over IPv4 and IPv6 were verified in December. Keep the remaining forwarded-IP policy review with runtime safety. |
| Abuse protection | Partial | smakosz web app has some mechanisms but does not yet satisfy the complete v2 control. Target, October 25: Review and complete Turnstile on registration/login/reset/resend before exposing those operations, with server validation and negative/public acceptance. Existing integration and current provider configuration are not verified by this planning update. Keep refresh/logout outside the challenge and retain authorization, mail quotas and upload limits. |
| Runtime safety | Partial | smakosz web app has some mechanisms but does not yet satisfy the complete v2 control. |
| Readiness and preflight | Partial | smakosz web app has some mechanisms but does not yet satisfy the complete v2 control. |
| Managed release and recovery | Partial | smakosz web app has some mechanisms but does not yet satisfy the complete v2 control. October 20: downtime is allowed during migration/bootstrap; final managed release/recovery requirements remain. Existing status is not a new runtime acceptance. |
| Coordination and retention | Partial | smakosz web app has some mechanisms but does not yet satisfy the complete v2 control. |
| Observability | Complete | Shared Grafana and Prometheus collect Smakosz and host metrics. The Better Stack public monitor delivered incident and recovery notifications. Smakosz release failure email was verified in isolation. |
| Web identity | Complete | The audit verified full implementation of web-identity. |
| Web experience | Complete | Chromium verified search and account form submission at 320, 390 and 1440 px with local fixtures. Production smoke at 390 px passed the search, dish and restaurant journey, direct HTTP 404, the login view with current CSS and the Turnstile frame. Other SPA fallback error views specify noindex. |
| Privacy and content | Complete | The running demo explains account actions, guest search storage, retention behavior and infrastructure providers. Production Chromium verified the controller contact and data-use copy at 390 px on December 29. PR #21 records the earlier retention-job readback. |

### Remaining and active tasks

#### Maintain the broad production feature set

**Implementation · In progress · 80% · difficulty 5/5 · 5–8 h**

The application is substantial and operational, with deferred product defects still recorded. December 21 local candidate passed keyboard search and the catalogue and account form journeys at 390 px and 1440 px. See SmakoszWebApp PR #17.

#### Expand security and distributed-behavior tests

**Quality · In progress · 65% · difficulty 5/5 · 8–12 h**

CI is green, but multi-slot, migration and singleton-worker failure modes need explicit tests.

#### Consolidate workflows and protect main

**Quality · In progress · 0% · difficulty 3/5 · 2–4 h**

Two deployment workflows remain and GitHub returned no ruleset or environment. December 21 GitHub readback confirms PR-only main and required unit, client and integration checks. Workflow consolidation is tracked separately in this task.

#### Add public README, license and runbook

**Documentation · In progress · 45% · difficulty 3/5 · 5–8 h**

The December demo rules and privacy page are live. PR #21 describes controller contact, search storage, account deletion, expired codes and sessions: https://github.com/SzczepanGrela/SmakoszWebApp/pull/21. Public Chromium verified the revised page at 390 px on December 29. Wider project documentation and licensing review remain open.

#### Replace expired Brevo API delivery with SMTP

**Implementation · Done · 100% · difficulty 3/5 · 0–0 h**

December production acceptance confirmed the switch to Resend SMTP and verification code delivery from no-reply@mail.smakosz.grela.dev. Later email layout changes have their own acceptance.

#### Protect account forms with Turnstile and retain runtime limits

**Delivery · In progress · 50% · difficulty 4/5 · 5–8 h**

Application limits and forwarded-header handling exist, but distributed state and outer policies need verification. Target revised September 6: implement the delivery step through Coolify using the shared checklist, an immutable GHCR digest and Traefik/Tunnel; preserve data and custom routes. Production migration not verified in this update. Target, October 25, 2026: Review and complete Turnstile on registration/login/reset/resend before exposing those operations, with server validation and negative/public acceptance. Existing integration and current provider configuration are not verified by this planning update. Keep refresh/logout outside the challenge and retain authorization, mail quotas and upload limits. See docs/anti-bot-standard.md. Existing effort/progress estimates are historical; no re-estimation or implementation credit in this update.

#### Implement digests, readiness and safe blue-green

**Delivery · In progress · 30% · difficulty 5/5 · 14–24 h**

Current workflows use moving configuration and require immutable manifests, migration gates and real rollback. October 20 clarification: migration/first routing may use downtime; final scope includes health-gated rolling, functional smoke, scoped rollback and necessary-data backups/recovery. Stable ID and historical progress/effort retained; no new live acceptance. December 21 CI published versioned client, API and orchestrator images and Coolify promoted them separately with exact-digest and public smoke verification. Isolated failed-image alert and scoped client rollback passed. Wider release automation remains open.

#### Select and migrate the canonical domain

**Delivery · Done · 100% · difficulty 3/5 · 0–0 h**

December 17–21 production acceptance confirmed HTTPS catalogue and account routes at smakosz.grela.dev, assets on the new hostname and the historical smakosz.xyz redirect preserving path and query.

#### Move monitoring to the shared VPS stack

**Delivery · Done · 100% · difficulty 5/5 · 0–0 h**

December 21 confirmed shared Grafana and Prometheus, restored Smakosz dashboards, host metrics, public catalogue probe, independent Better Stack monitor and delivered alert and recovery. The portfolio-wide rollout and Inventory log retention are tracked separately.

#### Clean tracked files and review history and neutral branch names

**Quality · Planned · 0% · difficulty 3/5 · 2–4 h**

Planned by owner on 2026-10-17; no repository hygiene audit or cleanup performed. Inventory tracked/ignored/generated/sensitive files; preserve legitimate assets and work; prepare scoped removal/ignore rules, prevention checks and agent-free branch names. Review historical removal separately, with exact paths/refs, isolated rehearsal, SHA/release impact and explicit rewrite approval. Do not rename active branches or rewrite now. Standard and acceptance: https://github.com/SzczepanGrela/grela-dev-roadmap/blob/main/docs/repository-hygiene-standard.md . Initial 2–4 h covers discovery/routine cleanup planning and implementation only when assigned; rewrite/large remediation requires re-estimation.

### Architecture decisions

- Use user identity for authenticated writes and IP only as a safety floor.
- Refresh/logout/me must not share the tight login policy.
- Deploy full-SHA release manifests and exact image digests; never production latest or moving main configuration.
- Blue-green applies to stateless client/API; PostgreSQL stays shared and Hangfire stays singleton or leader-locked.
- Use Brevo SMTP behind an email-sender abstraction and keep all relay credentials in environment secrets.
- Run one independent observability stack per VPS environment and preserve Smakosz dashboards, alerts and history during the staged migration.
- The project follows the v2 standard profile: vps-web.
- Migration target updated September 6: prebuilt GHCR digest in Coolify, Traefik/Tunnel routing and the shared deployment checklist; preserve databases and custom routes. This target update is not a new source/production audit.
- October 20 clarification: downtime is accepted during preparation, initial deployment and migration. Final Coolify operation still requires health-gated rolling updates and backups of necessary durable data/configuration/keys with proportionate recovery verification. No numeric uptime SLA, permanent replicas or multi-host HA. Stateless/static/non-server projects use their applicable hosting and data scope. Existing data, backup schedules and release guards remain. This is planning, not new runtime acceptance or re-estimation; docs/operating-standard.md applies to future repositories too.
- Target, October 25, 2026 — Review and complete Turnstile on registration/login/reset/resend before exposing those operations, with server validation and negative/public acceptance. Existing integration and current provider configuration are not verified by this planning update. Keep refresh/logout outside the challenge and retain authorization, mail quotas and upload limits. Apply docs/anti-bot-standard.md; functional smoke is separate from anti-bot acceptance.

## Polski

### Cel i aktualny stan

Projekt inżynierski do odkrywania restauracji i dań. Publiczne demo udostępnia przykładowy katalog i konta z weryfikacją. Kod źródłowy zachowuje trening ML, rekomendacje i wspomaganie moderacji.

Projekt jest technicznie dojrzały, ale dokumentacja, metadane hostingu, spójność wydań i odpowiedzialność za istniejący stack obserwowalności wymagają pracy. Aktualizacja wyłącznie planu 17 października: repository-hygiene 0%, wstępnie 2–4 h, bez jeszcze niewycenionego rewrite. Daty audytu/źródła i ukończenie wcześniejszych zadań zachowane; sumy postępu/pracy przeliczone dla nowego zakresu. Daty kalendarzowe pozostają historyczne, bez wyznaczenia terminu nowego zadania; niska pewność do przeglądu repo. Przegląd z 21 grudnia uzgodnił stan domeny, poczty, wspólnego monitoringu i ochrony main. Pozostałe szacunki zachowują wcześniejszą podstawę. Przegląd z 29 grudnia potwierdził aktualną informację o prywatności na produkcji. Grudniowy polish klienta objął też przypisane zdjęcie na stronie demo i awaryjne udostępnianie linku w PR-ach #19 i #20.

### Dowody audytu

- **Repozytorium:** `SzczepanGrela/SmakoszWebApp` @ `60e4a934336635716535a585f430619ab21e4f14`
- **Stan źródła:** The scoped December review includes main protection, demo polish, component releases and the public privacy page. Remaining estimates concern wider tasks.
- **Testy i CI:** August 25 baseline. Both public CI/CD workflows succeeded at 7d75ca1; no ruleset or GitHub environment exists. December 21 main ruleset requires pull requests and unit, client and integration checks.
- **Produkcja:** August 25 baseline. smakosz.grela.dev did not resolve; running Smakosz containers were previously verified on the VPS under another/current address. December 17–21 verified the Coolify production environment, HTTPS catalogue and account delivery on smakosz.grela.dev. December 21 browser baseline exercised the catalogue at 390 px and 1440 px. Portal polish from 4c09fa81974a827939b8bc59d15d941a60261a80 is active. The client includes the verified stylesheet follow-up d97cb7548dd5dd6801e1f68388657ca1551a804f. The public mobile smoke passed search, dish and restaurant navigation, HTTP 404, privacy, CSP and the Turnstile frame. December 29 public Chromium at 390 px confirmed the updated privacy page, controller contact, guest search disclosure and account deletion information.

### Zgodność ze standardem v3

Profil: **Aplikacja webowa na VPS**. Statusy odzwierciedlają wyłącznie dowody dostępne w dniu audytu.

[Kryteria i testy odbioru strony](../../docs/web-quality-standard.md).

| Kontrola | Status | Dowód |
| --- | --- | --- |
| Zarządzanie repozytorium | Częściowe | Main wymaga PR oraz testów unit, client i integration. Otwarty pozostaje przegląd higieny repozytorium i licencji. |
| Quality CI | Częściowe | 29 grudnia main nadal wymagał PR-ów i kontroli CI. Odbiór z 21 grudnia dokumentuje CI osobnych komponentów. Pozostaje szerszy odbiór workflow i wydań. |
| Niezmienne wydanie | Częściowe | Projekt smakosz web app ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Dostęp wdrożeniowy | Częściowe | Projekt smakosz web app ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Sieć, TLS i tożsamość klienta | Częściowe | W grudniu potwierdzono produkcyjne HTTPS, domenę kanoniczną i izolację origin po IPv4 i IPv6. Pozostały przegląd polityki przekazywania IP jest częścią kontroli runtime. |
| Ochrona przed nadużyciami | Częściowe | Projekt smakosz web app ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. Cel, 25 października: Sprawdzić i uzupełnić Turnstile rejestracji/logowania/reset/resend przed udostępnieniem tych operacji, z walidacją serwera i odbiorem negatywnym/publicznym. Ta aktualizacja planu nie weryfikuje istniejącej integracji ani konfiguracji dostawcy. Refresh/logout bez wyzwania; zachować autoryzację, kwoty maili i limity uploadu. |
| Bezpieczeństwo runtime | Częściowe | Projekt smakosz web app ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Readiness i preflight | Częściowe | Projekt smakosz web app ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Zarządzane wydanie i odzyskiwanie | Częściowe | Projekt smakosz web app ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. 20 października: przerwa dozwolona na migrację/bootstrap; docelowe wymagania wdrożeń/odzyskiwania pozostają. Status nie oznacza nowego odbioru runtime. |
| Koordynacja i retencja | Częściowe | Projekt smakosz web app ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Obserwowalność | Gotowe | Wspólna Grafana i Prometheus zbierają metryki Smakosza i hosta. Publiczny monitor Better Stack dostarczył alert i powiadomienie o powrocie. Mail o nieudanym wydaniu Smakosza sprawdzono w izolacji. |
| Tożsamość webowa | Gotowe | Audyt potwierdził pełną realizację kontroli „web-identity”. |
| Obsługa strony | Gotowe | Chromium potwierdził wyszukiwanie i wysyłanie formularzy konta przy 320, 390 i 1440 px z lokalnymi danymi testowymi. Na produkcji przy 390 px sprawdzono wyszukiwanie, danie i restaurację, bezpośredni HTTP 404, logowanie z aktualnym CSS i ramkę Turnstile. Pozostałe widoki błędów SPA ustawiają noindex. |
| Prywatność i treść | Gotowe | Działające demo opisuje czynności na koncie, zapisywanie zapytań gości, retencję i dostawców. 29 grudnia Chromium przy 390 px potwierdził kontakt do administratora i informacje o danych. PR #21 dokumentuje wcześniejszy odczyt zadań retencji. |

### Zadania pozostałe i bieżące

#### Utrzymać szeroki zestaw funkcji produkcyjnych

**Implementacja · W toku · 80% · trudność 5/5 · 5–8 h**

The application is substantial and operational, with deferred product defects still recorded. December 21 local candidate passed keyboard search and the catalogue and account form journeys at 390 px and 1440 px. See SmakoszWebApp PR #17.

#### Rozbudować testy bezpieczeństwa i zachowania rozproszonego

**Jakość · W toku · 65% · trudność 5/5 · 8–12 h**

CI is green, but multi-slot, migration and singleton-worker failure modes need explicit tests.

#### Scalić workflowy i chronić main

**Jakość · W toku · 0% · trudność 3/5 · 2–4 h**

Two deployment workflows remain and GitHub returned no ruleset or environment. December 21 GitHub readback confirms PR-only main and required unit, client and integration checks. Workflow consolidation is tracked separately in this task.

#### Dodać publiczny README, licencję i runbook

**Dokumentacja · W toku · 45% · trudność 3/5 · 5–8 h**

The December demo rules and privacy page are live. PR #21 describes controller contact, search storage, account deletion, expired codes and sessions: https://github.com/SzczepanGrela/SmakoszWebApp/pull/21. Public Chromium verified the revised page at 390 px on December 29. Wider project documentation and licensing review remain open.

#### Zastąpić wygasłe Brevo API wysyłką SMTP

**Implementacja · Gotowe · 100% · trudność 3/5 · 0–0 h**

December production acceptance confirmed the switch to Resend SMTP and verification code delivery from no-reply@mail.smakosz.grela.dev. Later email layout changes have their own acceptance.

#### Chronić formularze kont przez Turnstile i zachować limity runtime

**Wdrożenie · W toku · 50% · trudność 4/5 · 5–8 h**

Application limits and forwarded-header handling exist, but distributed state and outer policies need verification. Target revised September 6: implement the delivery step through Coolify using the shared checklist, an immutable GHCR digest and Traefik/Tunnel; preserve data and custom routes. Production migration not verified in this update. Target, October 25, 2026: Review and complete Turnstile on registration/login/reset/resend before exposing those operations, with server validation and negative/public acceptance. Existing integration and current provider configuration are not verified by this planning update. Keep refresh/logout outside the challenge and retain authorization, mail quotas and upload limits. See docs/anti-bot-standard.md. Existing effort/progress estimates are historical; no re-estimation or implementation credit in this update.

#### Wdrożyć digests, readiness i bezpieczne blue-green

**Wdrożenie · W toku · 30% · trudność 5/5 · 14–24 h**

Current workflows use moving configuration and require immutable manifests, migration gates and real rollback. October 20 clarification: migration/first routing may use downtime; final scope includes health-gated rolling, functional smoke, scoped rollback and necessary-data backups/recovery. Stable ID and historical progress/effort retained; no new live acceptance. December 21 CI published versioned client, API and orchestrator images and Coolify promoted them separately with exact-digest and public smoke verification. Isolated failed-image alert and scoped client rollback passed. Wider release automation remains open.

#### Wybrać i zmigrować domenę kanoniczną

**Wdrożenie · Gotowe · 100% · trudność 3/5 · 0–0 h**

December 17–21 production acceptance confirmed HTTPS catalogue and account routes at smakosz.grela.dev, assets on the new hostname and the historical smakosz.xyz redirect preserving path and query.

#### Wydzielić monitoring do wspólnego stacku VPS

**Wdrożenie · Gotowe · 100% · trudność 5/5 · 0–0 h**

December 21 confirmed shared Grafana and Prometheus, restored Smakosz dashboards, host metrics, public catalogue probe, independent Better Stack monitor and delivered alert and recovery. The portfolio-wide rollout and Inventory log retention are tracked separately.

#### Uporządkować śledzone pliki, historię i neutralne nazwy branchy

**Jakość · Planowane · 0% · trudność 3/5 · 2–4 h**

Planned by owner on 2026-10-17; no repository hygiene audit or cleanup performed. Inventory tracked/ignored/generated/sensitive files; preserve legitimate assets and work; prepare scoped removal/ignore rules, prevention checks and agent-free branch names. Review historical removal separately, with exact paths/refs, isolated rehearsal, SHA/release impact and explicit rewrite approval. Do not rename active branches or rewrite now. Standard and acceptance: https://github.com/SzczepanGrela/grela-dev-roadmap/blob/main/docs/repository-hygiene-standard.md . Initial 2–4 h covers discovery/routine cleanup planning and implementation only when assigned; rewrite/large remediation requires re-estimation.

### Decyzje architektoniczne

- Dla zapisów używać user ID, a IP jako dodatkowego bezpiecznika.
- Refresh/logout/me nie mogą dzielić ciasnego limitu logowania.
- Wdrażać manifest pełnego SHA i dokładne digests obrazów; nigdy produkcyjne latest ani konfigurację z ruchomego main.
- Blue-green dotyczy bezstanowych klienta/API; PostgreSQL pozostaje wspólny, a Hangfire singletonem lub używa leader locka.
- Użyć SMTP Brevo za abstrakcją nadawcy i trzymać wszystkie dane relayu w sekretach środowiska.
- Utrzymywać jeden niezależny stack obserwowalności na środowisko VPS oraz zachować dashboardy, alerty i historię Smakosza podczas migracji etapowej.
- Projekt podlega profilowi standardu v2: vps-web.
- Cel migracji uaktualniony 6 września: digest GHCR w Coolify, routing Traefik/Tunnel i wspólna checklista; zachować bazy i custom routes. Zmiana celu nie jest nowym audytem źródła/produkcji.
- Doprecyzowanie 20 października: przerwy są dozwolone podczas przygotowania, pierwszego wdrożenia i migracji. Docelowy Coolify nadal wymaga rolling update z bramką zdrowia i backupów potrzebnych danych/konfiguracji/kluczy z proporcjonalnym sprawdzeniem odtworzenia. Bez liczbowego SLA, stałych replik i HA wielu hostów. Dla projektów stateless/statycznych/bez serwera stosować właściwy zakres hostingu i danych. Zachować dane, harmonogramy kopii i zabezpieczenia wdrożeń. To plan, nie nowy odbiór ani estymacja; docs/operating-standard.md obejmuje też przyszłe repozytoria.
- Cel, 25 października 2026 — Sprawdzić i uzupełnić Turnstile rejestracji/logowania/reset/resend przed udostępnieniem tych operacji, z walidacją serwera i odbiorem negatywnym/publicznym. Ta aktualizacja planu nie weryfikuje istniejącej integracji ani konfiguracji dostawcy. Refresh/logout bez wyzwania; zachować autoryzację, kwoty maili i limity uploadu. Stosować docs/anti-bot-standard.md; odbiór funkcjonalny jest osobny od antybotowego.

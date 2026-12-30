# Inventory Generator — status report / raport stanu

Audit date / data audytu: **2026-12-30**<br>
Estimated completion / szacowane ukończenie: **100%**<br>
Forecast / prognoza: **2026-12-29–2026-12-29**, 0–0 h, high confidence / pewność: high

> This report is synchronized from `project.json` and the versioned delivery-control catalog. / Raport jest synchronizowany z `project.json` i wersjonowanym katalogiem kontroli wdrożeniowych.

## English

### Purpose and current state

Local-first inventory editor and server-side DOCX, CSV and HTML generator.

[Case study](https://github.com/SzczepanGrela/inventory-generator/blob/main/docs/case-study.md#english)

The final October 9 bounded canary rolling run passed after two retained incomplete attempts. All eight CSV/HTML/DOCX structures, healthy replacement and normal baseline retirement were verified. Public Inventory and neighbour health: 51 successes each, maxima 0.174565/0.183307 s. Combined sampled canary memory 423.16 MiB; minimum available host RAM 4519.71 MiB; maximum load1 2.7041. CPU peaked at 93.79% but did not breach the sustained >85% for >15 s guard. Recorded cgroup OOM counters were zero. This accepts the measured brief rolling scope, not arbitrary sustained capacity, permanent replicas, active-request drain after SIGTERM or guaranteed zero downtime. The prior ambiguous attempt and rollback-runner warning are not retroactively explained. Scoped resources are retired, evidence archived and source cleanup merged in PR #30 on October 11. D02.3a-f are accepted; no further load test is required. Remaining shared platform tasks stay separate; their older effort estimates are retained while completed documentation/rolling tasks are removed from remaining totals. Planning-only update October 17: add repository-hygiene at 0% with provisional 2–4 h, excluding unestimated history rewrite. Previous audit/source dates and task completion retained; aggregate progress/effort recalculated for new scope. Calendar bounds are historical and not rescheduled for this unscheduled task; confidence low pending repository review. December 10 update records protected CD, same-colo acceptance, repository hygiene and web preview evidence. Earlier observations retain their dates. The December calendar is a low-confidence planning window for the remaining work. The owner moved the remaining monitoring work to the Smakosz monitoring migration. Completion and effort remain at the measured checkpoint. December 21 review records the web experience, the privacy notice and the two Inventory checks in shared monitoring. The owner confirmed that the independent Better Stack monitor is Up and accepted the health check without a synthetic incident or recovery email test. The December 28 VPS readback confirmed size-based log rotation. Protected release f9ed6e9 removed client IPs from export logs. Public health, privacy and CSV checks passed. The December 29 dashboard review showed activation prompts for zone Logpush and full Log Explorer. Cloudflare's standard sampled HTTP analytics can display source IP addresses.

### Audit evidence

- **Repozytorium:** `SzczepanGrela/inventory-generator` @ `f9ed6e9b9811f591a2a08e470b1a737973fe0ac7`
- **Source state:** The December review records public production checks, monitoring acceptance, Docker log readback and the Cloudflare dashboard review. All tasks in the current Inventory scope are complete.
- **Tests and CI:** https://github.com/SzczepanGrela/inventory-generator/actions/runs/37574806859: 84 .NET (zero skips), 34 Python, 12 browser suites; Container, fixable HIGH/CRITICAL scan, attestation, Quality, release preflight and Production all pass. Cleanup PR Quality also passes: https://github.com/SzczepanGrela/inventory-generator/actions/runs/38096117190; production job skipped on PR. Post-merge run 38102609591 passed all Quality and release-verification jobs; Production was cancelled while waiting for environment approval, preserving the deployed runtime. December 10 latest successful protected release https://github.com/SzczepanGrela/inventory-generator/actions/runs/48577745175 passed Quality, image attestation, release preflight and public smoke.
- **Production:** October 9 controlled rollback promoted qualified d62e2dc, then restored exact 697149654f7f84dfe8aabe3565838348ef3a8220 after the deliberate post-smoke failure. Both retirements followed successor health; final exports passed. Supplied operator monitor: 122/122 HTTP 200 per app, Inventory max 0.109637 s, neighbour max 0.134085 s. One independent runner probe failed for unknown reason. This does not prove uninterrupted service or rolling-load capacity. A separate final October 9 canary run accepts bounded rolling-load capacity with all eight structures, normal retirement and final public revisions verified. No new production promotion was part of that load run. October 10 post-cleanup selected operator checks confirm healthy Inventory 6971496 and the neighbouring app, absent test network and retained proxy production connections. Panel resource/destination/project deletion is operator-confirmed; no direct panel API readback is claimed. December 10 public health and exact running revision c9608790321f7db5595db307020a181ae756d8ee were verified. December 21 verified exact running revision 086b6e74fc7629fdf4a5843fc73a451b27f6c20f with the updated home, bilingual privacy page, branded browser HTTP 404, separate API error response and mobile keyboard CSV export. December 28 release f9ed6e9 removed IP addresses from export logs. The public health endpoint still returned this revision during the December 30 case study review.

### v3 standard compliance

Profile: **VPS web application**. Statuses reflect only evidence available on the audit date.

[Web quality criteria and acceptance tests](../../docs/web-quality-standard.md).

| Control | Status | Evidence |
| --- | --- | --- |
| Repository governance | Complete | Strict Quality on main and PR-only integration are enforced. The December 10 repository hygiene review passed. |
| Quality CI | Complete | Combined CI plus bounded real HTTP/cgroup qualification pass on the final image; live operational acceptance is separate. |
| Immutable release | Complete | Production ran the tested, attested digest from https://github.com/SzczepanGrela/inventory-generator/actions/runs/48577745175. |
| Deployment access | Complete | Protected production authenticated via private Coolify/Tailscale. The token can access the Inventory application and its deployment history with the required scoped permissions. |
| Network, TLS and client identity | Complete | October client/header checks and December 10 paired IPv4/IPv6 health, edge isolation and recovery in CDG passed. |
| Abuse protection | Complete | Cost-weighted app limits, three slots without queue, bounded rolling overlap, and same-colo IP isolation at Cloudflare are verified within the tested scope. Turnstile remains conditional. |
| Runtime safety | Complete | Production readback confirms the Coolify 4.7.10 contract and process flags. |
| Readiness and preflight | Complete | Final image capped HTTP/readiness and protected release preflight/public smoke pass; health latency is not guaranteed under arbitrary load. |
| Managed release and recovery | Complete | Normal release, isolated unhealthy-candidate rejection, controlled failed-smoke recovery to the exact prior image and bounded rolling workload passed. One earlier runner probe warning remains unexplained; this certifies the tested release/recovery paths, not zero downtime. October 20: downtime is allowed during migration/bootstrap; final managed release/recovery requirements remain. Existing status is not a new runtime acceptance. |
| Coordination and retention | Complete | Serialized release and scoped retention code retained; bounded overlap accepted. Operator-confirmed test resource deletion, selected container/network absence and post-cleanup health recorded. Full evidence archived; PR #30 retires exercise tooling. Production image retained. |
| Observability | Complete | Shared Grafana and Prometheus monitor the homepage and the API separately. The API probe requires HTTP 200 and JSON status ok, and rejected an HTML response with HTTP 200. The owner confirmed that the Better Stack /api/health monitor is Up and accepted it without a synthetic failure/recovery email test. The VPS uses size-based log rotation. The December 28 release was verified to log the request ID for a public export. The December 29 dashboard review showed activation prompts for zone Logpush and full Log Explorer. Cloudflare's standard sampled HTTP analytics can display source IP addresses. |
| Web identity | Complete | The deployed metadata and favicon were checked. An attributed preview is available with synthetic data. |
| Web experience | Complete | Chromium at 390 px confirmed visible first-product action, keyboard focus and the add/save/export path. HTTP tests covered branded 404 with the correct status, API errors and direct privacy navigation. The public production smoke verified direct links, correct page and API error responses, the desktop theme toggle and one keyboard-driven mobile CSV download. |
| Privacy and content | Complete | The bilingual privacy page describes local browser data, export processing and external providers. The December 28 production check confirmed the updated description of in-memory IP use and export logs. The December 29 dashboard review showed activation prompts for zone Logpush and full Log Explorer. Cloudflare's standard sampled HTTP analytics can display source IP addresses. |

### Remaining and active tasks

#### Finish UI and export safeguards

**Implementation · Done · 100% · difficulty 3/5 · 0–0 h**

Accepted recovery/legacy migration/raw backup fixes merged and deployed. Real HTTP 50k-cell/near-2MiB CSV, HTML and DOCX correctness and invalid-payload bounds pass on the CI image. No unlimited-load or complete OOM-safety claim.

#### Expand export and browser coverage

**Quality · Done · 100% · difficulty 3/5 · 0–0 h**

https://github.com/SzczepanGrela/inventory-generator/actions/runs/37574806859: 84 .NET (zero skips), 34 Python, 12 browser suites; Container, fixable HIGH/CRITICAL scan, attestation, Quality, release preflight and Production all pass. Accepted independent browser recovery/migration tests retained. Local CI-image HTTP qualification: 38 baseline + 59 repeat requests at 1 CPU/512 MiB, valid DOCX/CSV/HTML structures, expected 400/413/429, zero OOM. Worst cgroup peak 469.61 MiB, health up to 2.0571 s in a burst; bounded evidence only.

#### Enable ruleset and required Quality checks

**Quality · Done · 100% · difficulty 2/5 · 0–0 h**

October 3 coordinator installed/read back active ruleset 24407679: main requires PR, strict GitHub Actions Quality gate, thread resolution, no force-push/deletion/bypass. Existing production environment requires owner approval, main only; self-review allowed.

#### Document the Coolify migration and known limitations

**Documentation · Done · 100% · difficulty 2/5 · 0–0 h**

Corrected runbooks and release implementation merged. Normal protected release, selected runtime, public clients/headers, isolated health gate, controlled rollback and final bounded rolling workload are accepted. All eight structures and normal baseline retirement passed in the final October 9 attempt; cleanup was pending at that checkpoint. Earlier incomplete attempts and runner warning retain their original scope. October 10 operator confirmation and selected Docker/public-health readbacks accept temporary app, dedicated network/destination and empty-project cleanup. Full passing JSONL archived and verified privately. PR #30 merged October 11 as 672d160 retires exercise tools and records acceptance; production remains 6971496. No repeat drill required.

#### Enable DNS, TLS and three-layer limits

**Delivery · Done · 100% · difficulty 3/5 · 0–0 h**

Body, row, weighted client and concurrency safeguards passed the October qualification and rolling trial. December 10 D04.1g passed with distinct IPv4 and IPv6 clients both reaching CDG. During both paired samples IPv4 was edge-blocked with 429 and Retry-After 10, while IPv6 reached app validation. Both health and POST recovery checks passed. Turnstile for exports remains conditional on abuse or an exposure change.

#### Publish and deploy an image by digest

**Delivery · Done · 100% · difficulty 3/5 · 0–0 h**

Final 6971496 CI publishes/tests/attests digest sha256:7b9853fa84e67a53d332b0b2ec67c5e0690f97c2c8b8ab3f654d6689440a825e; run 37574806859 deploys it successfully via protected production. Public revision and frontend match. Stale unstarted October 3 deployment cancelled to unblock main queue. December 10 protected release and public smoke also passed. Production source c9608790321f7db5595db307020a181ae756d8ee, Quality and attestation https://github.com/SzczepanGrela/inventory-generator/actions/runs/48577745175.

#### Accept health-gated rolling releases and scoped recovery

**Delivery · Done · 100% · difficulty 4/5 · 0–0 h**

Normal protected release passed at 6971496. Isolated health gate run 37892036349 and controlled failed-smoke rollback run 37894951905 restored the exact prior image, with healthy-before-stop ordering and export smoke. Final October 9 bounded canary rolling run validated eight CSV/HTML/DOCX outputs, old SIGTERM/exit 0 and sole healthy replacement; 51 successful health probes per app, no guard rejection. All exercise gates passed; cleanup was pending at that checkpoint. One earlier runner warning remains unexplained; no zero-downtime claim. October 10 operator confirmation and selected Docker/public-health readbacks accept temporary app, dedicated network/destination and empty-project cleanup. Full passing JSONL archived and verified privately. PR #30 merged October 11 as 672d160 retires exercise tools and records acceptance; production remains 6971496. No repeat drill required. October 20 clarification: migration/first routing may use downtime; final scope includes health-gated rolling, functional smoke, scoped rollback and necessary-data backups/recovery. Stable ID and historical progress/effort retained; no new live acceptance.

#### Connect the service to central monitoring

**Delivery · Done · 100% · difficulty 3/5 · 0–0 h**

Validation logs now use bounded reason codes/counts, with three integration regressions checking submitted names do not appear. Duration/outcome hooks retained. Central integration, delivered alerts and client-IP retention review remain separate acceptance work. Final-operation backup-failure visibility remains applicable to protected datasets; no numeric uptime SLA. December 10 Prometheus readback confirmed four healthy existing targets and no Inventory target. Shared integration, retention review and delivery to an agreed destination are pending. The owner moved this work to the Smakosz central-observability-migration task. The date depends on that workstream. December 21: shared Grafana and Prometheus monitor both the Inventory homepage and Inventory API. The API probe requires HTTP 200 and JSON status ok. The probe rejected a 200 HTML response. The owner confirmed the independent Better Stack /api/health monitor is Up and accepted it without a synthetic failure/recovery email test. December 28: Docker log rotation is size-based. Protected release f9ed6e9 removed client IPs from export logs and retains in-memory rate limiting. The public CSV smoke generated a log with a request ID. The December 29 dashboard review showed activation prompts for zone Logpush and full Log Explorer. Cloudflare's standard sampled HTTP analytics can display source IP addresses.

#### Automate promotion of the CI-tested digest

**Delivery · Done · 100% · difficulty 3/5 · 0–0 h**

Protected October release and exact-image rollback passed. December 10 https://github.com/SzczepanGrela/inventory-generator/actions/runs/48566693403 delivered the attested security image through the private Coolify REST API over Tailscale. The release token is restricted to this application with read, sensitive field read, write and deploy permissions. Isolation from other resources and the server list was tested.

#### Verify runtime settings and resolve parser exceptions

**Delivery · Done · 100% · difficulty 3/5 · 0–0 h**

Coolify 4.7.10 supports the revised contract. The previous exact image passed isolated health and three exports with these options. https://github.com/SzczepanGrela/inventory-generator/actions/runs/48577745175 deployed c9608790321f7db5595db307020a181ae756d8ee. Docker confirmed read-only rootfs, 128 PIDs, 64 MiB writable /tmp tmpfs, no-new-privileges, cap-drop ALL, init, non-root, 1 CPU and 512 MiB.

#### Verify favicon, metadata and accessible preview

**Documentation · Done · 100% · difficulty 2/5 · 0–0 h**

PL/EN, mobile and keyboard browser CI passed. The deployed page serves favicon, description, canonical URL and Open Graph metadata from https://github.com/SzczepanGrela/inventory-generator/pull/40. A Chromium screenshot uses synthetic records and recorded license attribution.

#### Clean tracked files and review history and neutral branch names

**Quality · Done · 100% · difficulty 3/5 · 0–0 h**

December 10 review of tracked files, current remote branch names and history across locally available refs found no cleanup requiring a rewrite. Gitleaks 8.30.1 reported zero findings. https://github.com/SzczepanGrela/inventory-generator/pull/40 adds ignore patterns for local environment files and test results.

### Architecture decisions

- Keep the local-first stateless architecture.
- Use per-format export limits plus body, row and concurrency caps.
- The project follows the v2 standard profile: vps-web.
- Deploy tested and attested GHCR digests through the private Coolify API after protected approval. Preserve exact-image rollback and client-IP verification.
- Use the tested Coolify 4.7.10 runtime options including read-only rootfs and no-new-privileges. Recheck effective container settings after upgrades.
- Keep process-local counters for one ordinary process and brief two-instance rolling overlap at the October 9 tested limits: three slots without waiting, 1 CPU/512 MiB per container. The bounded measurement condition passed; permanent replicas or larger budgets need a new assessment. No shared counter installed.
- October 20 clarification: downtime is accepted during preparation, initial deployment and migration. Final Coolify operation still requires health-gated rolling updates and backups of necessary durable data/configuration/keys with proportionate recovery verification. No numeric uptime SLA, permanent replicas or multi-host HA. Stateless/static/non-server projects use their applicable hosting and data scope. Existing data, backup schedules and release guards remain. This is planning, not new runtime acceptance or re-estimation; docs/operating-standard.md applies to future repositories too.
- Target, October 25, 2026 — Turnstile for costly anonymous exports is conditional: assess it when abuse is observed or exposure changes; it is not a blanket launch gate. Retain accepted body/row/weighted budgets, three slots/no queue and the bounded overlap exception. No new integration or live anti-bot test is claimed. Apply docs/anti-bot-standard.md; functional smoke is separate from anti-bot acceptance.

## Polski

### Cel i aktualny stan

Lokalny edytor inwentarza z serwerowym generowaniem DOCX, CSV i HTML.

[Opis projektu](https://github.com/SzczepanGrela/inventory-generator/blob/main/docs/case-study.md#polski)

Końcowa ograniczona próba rolling canary 9 października przeszła po dwóch zachowanych próbach niepełnych. Sprawdzono wszystkie osiem struktur CSV/HTML/DOCX, zdrową nową instancję i prawidłowe wyłączenie starej. Zdrowie publicznego Inventory i sąsiada: po 51 sukcesów, maksima 0,174565/0,183307 s. Łączna próbkowana pamięć canary 423,16 MiB; minimum dostępnego RAM hosta 4519,71 MiB; najwyższe load1 2,7041. CPU osiągnęło 93,79%, lecz nie przekroczyło warunku ponad 85% przez ponad 15 s. Zapisane liczniki OOM były zerowe. Odbiór dotyczy zmierzonego krótkiego rolling, nie dowolnego stałego obciążenia, stałych replik, dokańczania aktywnego żądania po SIGTERM ani gwarancji zerowego downtime. Nie wyjaśnia wstecz wcześniejszej niejednoznacznej próby i ostrzeżenia runnera rollbacku. Zasoby testowe usunięte, dowody zachowane, sprzątanie źródeł scalone w PR #30 11 października. D02.3a-f są przyjęte; nie potrzeba kolejnego testu obciążenia. Wspólne zadania platformy pozostają osobne, z wcześniejszymi estymacjami; z sum odjęto ukończone zadania dokumentacji i rolling. Aktualizacja wyłącznie planu 17 października: repository-hygiene 0%, wstępnie 2–4 h, bez jeszcze niewycenionego rewrite. Daty audytu/źródła i ukończenie wcześniejszych zadań zachowane; sumy postępu/pracy przeliczone dla nowego zakresu. Daty kalendarzowe pozostają historyczne, bez wyznaczenia terminu nowego zadania; niska pewność do przeglądu repo. Aktualizacja 10 grudnia zapisuje chronione CD, odbiór IP w jednym centrum, porządki repo i podgląd. Wcześniejsze obserwacje zachowują daty. Grudniowe okno planowania pozostałych prac ma niską pewność. Właściciel przeniósł pozostałe prace monitoringowe do etapu Smakosza. Postęp i estymacja pozostają na poziomie przyjętym przy ostatnim odbiorze. Przegląd z 21 grudnia dokumentuje ścieżkę użytkownika, informację o prywatności i dwie sondy Inventory we wspólnym monitoringu. Właściciel potwierdził status Up niezależnego monitora Better Stack i odebrał healthcheck bez próbnego alarmu i maila o powrocie usługi. Przegląd VPS z 28 grudnia potwierdził rotację logów według rozmiaru. Chronione wydanie f9ed6e9 usunęło IP z logów eksportu. Publiczne próby healthchecku, informacji o prywatności i eksportu CSV przeszły. Przegląd panelu 29 grudnia pokazał ekrany aktywacji Logpush dla strefy i pełnego Log Explorer. Standardowa próbkowana analityka HTTP w Cloudflare może pokazywać źródłowe adresy IP.

### Dowody audytu

- **Repozytorium:** `SzczepanGrela/inventory-generator` @ `f9ed6e9b9811f591a2a08e470b1a737973fe0ac7`
- **Stan źródła:** The December review records public production checks, monitoring acceptance, Docker log readback and the Cloudflare dashboard review. All tasks in the current Inventory scope are complete.
- **Testy i CI:** https://github.com/SzczepanGrela/inventory-generator/actions/runs/37574806859: 84 .NET (zero skips), 34 Python, 12 browser suites; Container, fixable HIGH/CRITICAL scan, attestation, Quality, release preflight and Production all pass. Cleanup PR Quality also passes: https://github.com/SzczepanGrela/inventory-generator/actions/runs/38096117190; production job skipped on PR. Post-merge run 38102609591 passed all Quality and release-verification jobs; Production was cancelled while waiting for environment approval, preserving the deployed runtime. December 10 latest successful protected release https://github.com/SzczepanGrela/inventory-generator/actions/runs/48577745175 passed Quality, image attestation, release preflight and public smoke.
- **Produkcja:** October 9 controlled rollback promoted qualified d62e2dc, then restored exact 697149654f7f84dfe8aabe3565838348ef3a8220 after the deliberate post-smoke failure. Both retirements followed successor health; final exports passed. Supplied operator monitor: 122/122 HTTP 200 per app, Inventory max 0.109637 s, neighbour max 0.134085 s. One independent runner probe failed for unknown reason. This does not prove uninterrupted service or rolling-load capacity. A separate final October 9 canary run accepts bounded rolling-load capacity with all eight structures, normal retirement and final public revisions verified. No new production promotion was part of that load run. October 10 post-cleanup selected operator checks confirm healthy Inventory 6971496 and the neighbouring app, absent test network and retained proxy production connections. Panel resource/destination/project deletion is operator-confirmed; no direct panel API readback is claimed. December 10 public health and exact running revision c9608790321f7db5595db307020a181ae756d8ee were verified. December 21 verified exact running revision 086b6e74fc7629fdf4a5843fc73a451b27f6c20f with the updated home, bilingual privacy page, branded browser HTTP 404, separate API error response and mobile keyboard CSV export. December 28 release f9ed6e9 removed IP addresses from export logs. The public health endpoint still returned this revision during the December 30 case study review.

### Zgodność ze standardem v3

Profil: **Aplikacja webowa na VPS**. Statusy odzwierciedlają wyłącznie dowody dostępne w dniu audytu.

[Kryteria i testy odbioru strony](../../docs/web-quality-standard.md).

| Kontrola | Status | Dowód |
| --- | --- | --- |
| Zarządzanie repozytorium | Gotowe | Na main obowiązuje Quality i scalenie przez PR. Przegląd porządków repozytorium przeszedł 10 grudnia. |
| Quality CI | Gotowe | Wspólne CI i ograniczone testy HTTP/cgroup końcowego obrazu przeszły; odbiór operacyjny jest osobny. |
| Niezmienne wydanie | Gotowe | Na produkcji działał przetestowany i poświadczony digest z https://github.com/SzczepanGrela/inventory-generator/actions/runs/48577745175. |
| Dostęp wdrożeniowy | Gotowe | Produkcja uwierzytelniła się przez prywatne Coolify/Tailscale. Token ma wymagany dostęp do aplikacji Inventory i jej historii wdrożeń. |
| Sieć, TLS i tożsamość klienta | Gotowe | Październikowe testy IP i nagłówków oraz próba zdrowia, izolacji IPv4/IPv6 w CDG i odzyskania dostępu 10 grudnia przeszły. |
| Ochrona przed nadużyciami | Gotowe | Sprawdzono ważone limity aplikacji, trzy sloty bez kolejki, ograniczony rolling i izolację IP w jednym centrum Cloudflare. Turnstile pozostaje warunkowe. |
| Bezpieczeństwo runtime | Gotowe | Odczyt produkcji potwierdza kontrakt Coolify 4.7.10 i flagi procesu. |
| Readiness i preflight | Gotowe | Końcowy obraz przeszedł ograniczone HTTP/readiness, preflight i publiczny smoke; bez gwarancji opóźnienia przy dowolnym obciążeniu. |
| Zarządzane wydanie i odzyskiwanie | Gotowe | Zwykłe wdrożenie, odrzucenie niezdrowego kandydata, kontrolowany failed-smoke rollback do dokładnego obrazu i ograniczony test rolling przeszły. Jedno wcześniejsze ostrzeżenie runnera pozostaje niewyjaśnione; przyjęto przetestowane ścieżki dostawy i odzyskiwania, bez gwarancji zerowego downtime. 20 października: przerwa dozwolona na migrację/bootstrap; docelowe wymagania wdrożeń/odzyskiwania pozostają. Status nie oznacza nowego odbioru runtime. |
| Koordynacja i retencja | Gotowe | Zachowano serializację wdrożeń i retencję; ograniczony overlap przyjęty. Operator potwierdził usunięcie zasobów testowych; zapisano brak kontenerów/sieci i zdrowie po sprzątaniu. Dowody zarchiwizowane, PR #30 usuwa narzędzia ćwiczeń. Obraz produkcyjny zachowany. |
| Obserwowalność | Gotowe | Wspólna Grafana i Prometheus monitorują osobno stronę główną i API. Sonda API wymaga HTTP 200 i statusu ok w JSON. Odrzuciła HTML z HTTP 200. Właściciel potwierdził status Up monitora /api/health w Better Stack i odebrał go bez testu maili o awarii i powrocie usługi. Na VPS-ie logi są rotowane według rozmiaru. W wydaniu z 28 grudnia potwierdzono identyfikator żądania w logu publicznego eksportu. Przegląd panelu 29 grudnia pokazał ekrany aktywacji Logpush dla strefy i pełnego Log Explorer. Standardowa próbkowana analityka HTTP w Cloudflare może pokazywać źródłowe adresy IP. |
| Tożsamość webowa | Gotowe | Sprawdzono wdrożone metadane i favicon. Dostępny jest podgląd z danymi fikcyjnymi i atrybucją. |
| Obsługa strony | Gotowe | Chromium przy 390 px potwierdził widoczną akcję dodania pierwszego produktu, fokus i ścieżkę dodania, zapisu i eksportu klawiaturą. Testy HTTP objęły własną stronę 404 z poprawnym statusem, błędy API i bezpośredni adres informacji o prywatności. Na produkcji potwierdzono bezpośrednie adresy, poprawne odpowiedzi błędów strony i API, zmianę motywu na komputerze oraz pobranie jednego CSV klawiaturą w widoku mobilnym. |
| Prywatność i treść | Gotowe | Dwujęzyczna informacja o prywatności opisuje dane w przeglądarce, przetwarzanie przy eksporcie oraz dostawców. Na produkcji 28 grudnia potwierdzono aktualny opis używania IP w pamięci i logów eksportu. Przegląd panelu 29 grudnia pokazał ekrany aktywacji Logpush dla strefy i pełnego Log Explorer. Standardowa próbkowana analityka HTTP w Cloudflare może pokazywać źródłowe adresy IP. |

### Zadania pozostałe i bieżące

#### Dokończyć UI i zabezpieczenia eksportu

**Implementacja · Gotowe · 100% · trudność 3/5 · 0–0 h**

Accepted recovery/legacy migration/raw backup fixes merged and deployed. Real HTTP 50k-cell/near-2MiB CSV, HTML and DOCX correctness and invalid-payload bounds pass on the CI image. No unlimited-load or complete OOM-safety claim.

#### Rozbudować testy eksportu i przeglądarki

**Jakość · Gotowe · 100% · trudność 3/5 · 0–0 h**

https://github.com/SzczepanGrela/inventory-generator/actions/runs/37574806859: 84 .NET (zero skips), 34 Python, 12 browser suites; Container, fixable HIGH/CRITICAL scan, attestation, Quality, release preflight and Production all pass. Accepted independent browser recovery/migration tests retained. Local CI-image HTTP qualification: 38 baseline + 59 repeat requests at 1 CPU/512 MiB, valid DOCX/CSV/HTML structures, expected 400/413/429, zero OOM. Worst cgroup peak 469.61 MiB, health up to 2.0571 s in a burst; bounded evidence only.

#### Włączyć ruleset i wymagane Quality

**Jakość · Gotowe · 100% · trudność 2/5 · 0–0 h**

October 3 coordinator installed/read back active ruleset 24407679: main requires PR, strict GitHub Actions Quality gate, thread resolution, no force-push/deletion/bypass. Existing production environment requires owner approval, main only; self-review allowed.

#### Udokumentować migrację Coolify i znane ograniczenia

**Dokumentacja · Gotowe · 100% · trudność 2/5 · 0–0 h**

Corrected runbooks and release implementation merged. Normal protected release, selected runtime, public clients/headers, isolated health gate, controlled rollback and final bounded rolling workload are accepted. All eight structures and normal baseline retirement passed in the final October 9 attempt; cleanup was pending at that checkpoint. Earlier incomplete attempts and runner warning retain their original scope. October 10 operator confirmation and selected Docker/public-health readbacks accept temporary app, dedicated network/destination and empty-project cleanup. Full passing JSONL archived and verified privately. PR #30 merged October 11 as 672d160 retires exercise tools and records acceptance; production remains 6971496. No repeat drill required.

#### Uruchomić DNS, TLS i trzy warstwy limitów

**Wdrożenie · Gotowe · 100% · trudność 3/5 · 0–0 h**

Body, row, weighted client and concurrency safeguards passed the October qualification and rolling trial. December 10 D04.1g passed with distinct IPv4 and IPv6 clients both reaching CDG. During both paired samples IPv4 was edge-blocked with 429 and Retry-After 10, while IPv6 reached app validation. Both health and POST recovery checks passed. Turnstile for exports remains conditional on abuse or an exposure change.

#### Publikować i wdrażać obraz po digestcie

**Wdrożenie · Gotowe · 100% · trudność 3/5 · 0–0 h**

Final 6971496 CI publishes/tests/attests digest sha256:7b9853fa84e67a53d332b0b2ec67c5e0690f97c2c8b8ab3f654d6689440a825e; run 37574806859 deploys it successfully via protected production. Public revision and frontend match. Stale unstarted October 3 deployment cancelled to unblock main queue. December 10 protected release and public smoke also passed. Production source c9608790321f7db5595db307020a181ae756d8ee, Quality and attestation https://github.com/SzczepanGrela/inventory-generator/actions/runs/48577745175.

#### Odebrać rolling update z bramką zdrowia i odzyskiwanie w ustalonym zakresie

**Wdrożenie · Gotowe · 100% · trudność 4/5 · 0–0 h**

Normal protected release passed at 6971496. Isolated health gate run 37892036349 and controlled failed-smoke rollback run 37894951905 restored the exact prior image, with healthy-before-stop ordering and export smoke. Final October 9 bounded canary rolling run validated eight CSV/HTML/DOCX outputs, old SIGTERM/exit 0 and sole healthy replacement; 51 successful health probes per app, no guard rejection. All exercise gates passed; cleanup was pending at that checkpoint. One earlier runner warning remains unexplained; no zero-downtime claim. October 10 operator confirmation and selected Docker/public-health readbacks accept temporary app, dedicated network/destination and empty-project cleanup. Full passing JSONL archived and verified privately. PR #30 merged October 11 as 672d160 retires exercise tools and records acceptance; production remains 6971496. No repeat drill required. October 20 clarification: migration/first routing may use downtime; final scope includes health-gated rolling, functional smoke, scoped rollback and necessary-data backups/recovery. Stable ID and historical progress/effort retained; no new live acceptance.

#### Podłączyć usługę do centralnego monitoringu

**Wdrożenie · Gotowe · 100% · trudność 3/5 · 0–0 h**

Validation logs now use bounded reason codes/counts, with three integration regressions checking submitted names do not appear. Duration/outcome hooks retained. Central integration, delivered alerts and client-IP retention review remain separate acceptance work. Final-operation backup-failure visibility remains applicable to protected datasets; no numeric uptime SLA. December 10 Prometheus readback confirmed four healthy existing targets and no Inventory target. Shared integration, retention review and delivery to an agreed destination are pending. The owner moved this work to the Smakosz central-observability-migration task. The date depends on that workstream. December 21: shared Grafana and Prometheus monitor both the Inventory homepage and Inventory API. The API probe requires HTTP 200 and JSON status ok. The probe rejected a 200 HTML response. The owner confirmed the independent Better Stack /api/health monitor is Up and accepted it without a synthetic failure/recovery email test. December 28: Docker log rotation is size-based. Protected release f9ed6e9 removed client IPs from export logs and retains in-memory rate limiting. The public CSV smoke generated a log with a request ID. The December 29 dashboard review showed activation prompts for zone Logpush and full Log Explorer. Cloudflare's standard sampled HTTP analytics can display source IP addresses.

#### Zautomatyzować promocję digestu sprawdzonego w CI

**Wdrożenie · Gotowe · 100% · trudność 3/5 · 0–0 h**

Protected October release and exact-image rollback passed. December 10 https://github.com/SzczepanGrela/inventory-generator/actions/runs/48566693403 delivered the attested security image through the private Coolify REST API over Tailscale. The release token is restricted to this application with read, sensitive field read, write and deploy permissions. Isolation from other resources and the server list was tested.

#### Zweryfikować runtime i rozwiązać wyjątki parsera

**Wdrożenie · Gotowe · 100% · trudność 3/5 · 0–0 h**

Coolify 4.7.10 supports the revised contract. The previous exact image passed isolated health and three exports with these options. https://github.com/SzczepanGrela/inventory-generator/actions/runs/48577745175 deployed c9608790321f7db5595db307020a181ae756d8ee. Docker confirmed read-only rootfs, 128 PIDs, 64 MiB writable /tmp tmpfs, no-new-privileges, cap-drop ALL, init, non-root, 1 CPU and 512 MiB.

#### Zweryfikować favicon, metadane i dostępny podgląd

**Dokumentacja · Gotowe · 100% · trudność 2/5 · 0–0 h**

PL/EN, mobile and keyboard browser CI passed. The deployed page serves favicon, description, canonical URL and Open Graph metadata from https://github.com/SzczepanGrela/inventory-generator/pull/40. A Chromium screenshot uses synthetic records and recorded license attribution.

#### Uporządkować śledzone pliki, historię i neutralne nazwy branchy

**Jakość · Gotowe · 100% · trudność 3/5 · 0–0 h**

December 10 review of tracked files, current remote branch names and history across locally available refs found no cleanup requiring a rewrite. Gitleaks 8.30.1 reported zero findings. https://github.com/SzczepanGrela/inventory-generator/pull/40 adds ignore patterns for local environment files and test results.

### Decyzje architektoniczne

- Zachować bezstanową architekturę local-first.
- Stosować limity per format oraz limity body, rekordów i współbieżności.
- Projekt podlega profilowi standardu v2: vps-web.
- Wdrażać przetestowane i poświadczone digesty GHCR przez prywatne API Coolify po zatwierdzeniu. Zachować rollback do dokładnego obrazu i kontrolę IP klienta.
- Używać sprawdzonych ustawień Coolify 4.7.10, w tym rootfs tylko do odczytu i no-new-privileges. Po aktualizacjach sprawdzać efektywną konfigurację kontenera.
- Zachować liczniki procesu dla jednej zwykłej instancji i krótkiego rolling dwóch instancji przy limitach przetestowanych 9 października: trzy sloty bez czekania, 1 CPU/512 MiB na kontener. Warunek pomiarów spełniony; stałe repliki lub większe limity wymagają nowej oceny. Brak wspólnego licznika.
- Doprecyzowanie 20 października: przerwy są dozwolone podczas przygotowania, pierwszego wdrożenia i migracji. Docelowy Coolify nadal wymaga rolling update z bramką zdrowia i backupów potrzebnych danych/konfiguracji/kluczy z proporcjonalnym sprawdzeniem odtworzenia. Bez liczbowego SLA, stałych replik i HA wielu hostów. Dla projektów stateless/statycznych/bez serwera stosować właściwy zakres hostingu i danych. Zachować dane, harmonogramy kopii i zabezpieczenia wdrożeń. To plan, nie nowy odbiór ani estymacja; docs/operating-standard.md obejmuje też przyszłe repozytoria.
- Cel, 25 października 2026 — Turnstile kosztownych anonimowych eksportów jest warunkowe: ocenić przy stwierdzonych nadużyciach lub zmianie ekspozycji; nie jest ogólną bramką uruchomienia. Zachować odebrane limity body/wierszy/kosztów, trzy sloty bez kolejki i ograniczony wyjątek overlap. Bez deklaracji nowej integracji lub publicznego testu antybotowego. Stosować docs/anti-bot-standard.md; odbiór funkcjonalny jest osobny od antybotowego.

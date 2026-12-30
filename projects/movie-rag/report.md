# MovieRAG — status report / raport stanu

Audit date / data audytu: **2026-12-30**<br>
Estimated completion / szacowane ukończenie: **60%**<br>
Forecast / prognoza: **2026-12-11–2027-02-15**, 25–42 h, low confidence / pewność: low

> This report is synchronized from `project.json` and the versioned delivery-control catalog. / Raport jest synchronizowany z `project.json` i wersjonowanym katalogiem kontroli wdrożeniowych.

## English

### Purpose and current state

Semantic and agentic movie search over plots, scenes, themes and cast.

The application is live and mature; remaining work is production polish rather than core delivery. Planning-only update October 17: add repository-hygiene at 0% with provisional 2–4 h, excluding unestimated history rewrite. Previous audit/source dates and task completion retained; aggregate progress/effort recalculated for new scope. Calendar bounds are historical and not rescheduled for this unscheduled task; confidence low pending repository review. December 29 /health returned HTTP 200. This scoped review incorporates the previously recorded Better Stack cutover and December search and browsing checks. On December 29 the public demo passed the sampled keyboard, mobile, privacy, source and navigation checks. The catalogue has TMDB cast links without portrait paths. Ask AI availability was verified without a new paid request. On December 30 the isolated release served 2851 searches with four clients and p95 of 136.1 ms on synthetic data. Edge traffic and production throughput were outside the exercise. Existing estimates are unchanged.

### Audit evidence

- **Repozytorium:** `SzczepanGrela/movie-rag` @ `ed7d4b47eba54e5623f038ec137fd4e3f2ba8366`
- **Source state:** December 29 source, protected release, UX/privacy, production smoke and container log review. Broader operational tasks retain the previous estimates.
- **Tests and CI:** The main workflow built, scanned and attested both images and promoted the Ask AI release through the protected production environment. An earlier protected rollback restored the previous API and frontend. December 29 protected promotion passed: https://github.com/SzczepanGrela/movie-rag/actions/runs/52451745570.
- **Production:** Public semantic search and Ask AI verified on 2026-12-13. One sampled HTTP 502 occurred during the rolling switch. December 22: production API and frontend both reported 936c9d9. Public Chromium verified search, the film page, navigation back to results, the credits and HTTP 404 on an unknown route. December 29: API and frontend report ed7d4b47eba54e5623f038ec137fd4e3f2ba8366. Public privacy, real HTTP 404, semantic search by keyboard, poster, cast, source links and Back passed.

### v3 standard compliance

Profile: **VPS web application**. Statuses reflect only evidence available on the audit date.

[Web quality criteria and acceptance tests](../../docs/web-quality-standard.md).

| Control | Status | Evidence |
| --- | --- | --- |
| Repository governance | Partial | December 29 readback confirms main requires pull requests and CI and blocks deletion and force pushes. The production environment exists. Wider repository hygiene remains open. |
| Quality CI | Complete | Protected production workflows build, scan and attest tested images and verify the promotion. The December 29 readback shows active rules for main and a production environment. |
| Immutable release | Partial | movie rag has some mechanisms but does not yet satisfy the complete v2 control. |
| Deployment access | Partial | movie rag has some mechanisms but does not yet satisfy the complete v2 control. |
| Network, TLS and client identity | Partial | movierag.grela.dev returned HTTPS 200 through Cloudflare on 2026-08-25. |
| Abuse protection | Partial | Ask AI uses verified Turnstile, shared daily and concurrency limits, replay rejection and a Groq circuit breaker. Broader v2 traffic protection remains partial. |
| Runtime safety | Partial | movie rag has some mechanisms but does not yet satisfy the complete v2 control. |
| Readiness and preflight | Partial | December 30 isolated ed7d4b4 returned HTTP 503 and reported the database down when PostgreSQL stopped. Readiness, search and film detail recovered after restarting PostgreSQL alone. Public switch behaviour remains separate. |
| Managed release and recovery | Partial | The production promotion and compatible rollback passed. Three readiness probes timed out during the switches. |
| Coordination and retention | Partial | movie rag has some mechanisms but does not yet satisfy the complete v2 control. |
| Observability | Partial | Better Stack /health is Up with a v1 README badge. Size-based application log rotation and structured diagnostics were verified. Incident, recovery and provider alert delivery remain to confirm. |
| Web identity | Complete | The audit verified full implementation of web-identity. |
| Web experience | Complete | Chromium and Firefox at 320 px verified keyboard focus, empty/429/503 states, fallback and data navigation with fixtures. The public mobile smoke passed search, detail, sources, Back, privacy and HTTP 404. Earlier live Ask AI acceptance is retained. |
| Privacy and content | Complete | The public notice describes search, browser history, Cloudflare and Groq. Access logs omit source IP and query parameters. Film pages link to TMDB and available Wikipedia sources with attribution and license. |

### Remaining and active tasks

#### Maintain Search and Ask AI provider resilience

**Implementation · In progress · 85% · difficulty 4/5 · 3–5 h**

Semantic search and Ask AI are public. The isolated browser preview passed live Turnstile and Groq with a streamed answer and linked film card. The protected production release verified search, film detail, Ask AI availability and invalid-token rejection. December 22: all four proposed search examples returned the featured film first in production. MovieRAG PR #8 covers poster-led examples, readable matching passages, browser history and cast links. Its local Chromium checks passed at 320 and 1440 px, with controlled API failures. After promotion, public Chromium verified the Jurassic Park example, matching passage, cast profile link and return to results. December 29 public keyboard search and film browsing accepted. Isolated browser checks retained Ask AI busy-state handling and delayed verification until submit. December 30 isolated release checks covered retry before output, no retry after partial output, provider cooldown, timeout and recovered answers.

#### Add load, cancellation and failure tests

**Quality · In progress · 70% · difficulty 4/5 · 5–8 h**

Rate-limit tests exist. December 22: local browser fixtures verified Ask AI citations, cancellation closing the stream, and the busy-provider state. The candidate served HTTP 404 for an unknown route in local Nginx. December 29 isolated Chromium and Firefox passed the empty, HTTP 429 and 503 search states and the package served a real 404. December 30 isolated release ed7d4b4 through Nginx with real EmbeddingGemma and pgvector, synthetic catalogue and local provider fixtures. Four clients completed 2851 searches in about 90 s (p95 136.1 ms). Verified concurrent Ask AI rejection, cancellation and slot reuse, timeout, provider recovery, per-client throttling and database restart. Public proxy behaviour and production capacity remain unverified.

#### Choose a license and document existing repository protections

**Quality · Planned · 0% · difficulty 2/5 · 2–3 h**

Main requires PR and Quality. Production requires a reviewer. Public source attribution has been updated. Code license selection remains open.

#### Complete attribution, backups and runbook

**Documentation · Done · 100% · difficulty 3/5 · 0–0 h**

One-time catalogue snapshot and isolated recovery were accepted. The operations runbook records the snapshot policy. December 29 verified the published privacy notice and film source attribution. The code license has a separate task.

#### Verify Ask AI Turnstile and separate operation budgets

**Delivery · In progress · 55% · difficulty 4/5 · 4–7 h**

Ask AI verifies Turnstile hostname and action, persists single-use admissions, and shares the daily quota and concurrency limit across API processes. Provider failure and cooldown, replay, and cancellation passed tests. The public deployment rejected an invalid token. The broader v2 traffic control remains partial. December 29 effective production limits were 10 requests per IP per hour, 300 daily Ask AI admissions and two concurrent admissions. Edge configuration readback was unavailable to the connector. December 30 isolated Nginx checks confirmed two concurrent admissions, slot release on disconnect, retained spending, replay rejection and HTTP 429 on the eleventh verified attempt from one client.

#### Accept health-gated rolling releases and scoped recovery

**Delivery · In progress · 0% · difficulty 5/5 · 6–10 h**

Protected production promotion and a rollback to the previous digests passed. Search passed after both operations. Three readiness probes timed out during the switches. December 29 protected release passed and the public frontend/API pair matched ed7d4b4. The earlier rollout and rollback timings retain their scope.

#### Add backups, telemetry and Groq alerts

**Delivery · In progress · 0% · difficulty 4/5 · 3–5 h**

December 22: production /health returned HTTP 200 with database and model ready. The owner added the Better Stack monitor and removed the UptimeRobot monitor. The public Better Stack badge indicated Up. Incident and recovery email delivery for this monitor remains unverified. Catalogue recovery has passed separately. Provider alerts and backup-failure visibility still need acceptance. December 29 verified the Better Stack v1 badge and structured access logging with size-based rotation. Provider and alert delivery acceptance remain open. The one-time snapshot does not need a recurring freshness check.

#### Clean tracked files and review history and neutral branch names

**Quality · In progress · 0% · difficulty 3/5 · 2–4 h**

Planned by owner on 2026-10-17; no repository hygiene audit or cleanup performed. Inventory tracked/ignored/generated/sensitive files; preserve legitimate assets and work; prepare scoped removal/ignore rules, prevention checks and agent-free branch names. Review historical removal separately, with exact paths/refs, isolated rehearsal, SHA/release impact and explicit rewrite approval. Do not rename active branches or rewrite now. Standard and acceptance: https://github.com/SzczepanGrela/grela-dev-roadmap/blob/main/docs/repository-hygiene-standard.md . Initial 2–4 h covers discovery/routine cleanup planning and implementation only when assigned; rewrite/large remediation requires re-estimation. December 29 tracked-path inventory found no dumps, private key filenames, dependency directories or non-template dotenv files. The reviewed ignore rules cover frontend dependencies, Python virtual environments and the deployment dotenv. History review remains open.

### Architecture decisions

- Search and Ask AI use separate policies and SLAs.
- Ask AI keeps Turnstile, daily quota, global concurrency and a Groq circuit breaker.
- The project follows the v2 standard profile: vps-web.
- Migration target updated September 6: prebuilt GHCR digest in Coolify, Traefik/Tunnel routing and the shared deployment checklist; preserve databases and custom routes. This target update is not a new source/production audit.
- October 20 clarification: downtime is accepted during preparation, initial deployment and migration. Final Coolify operation still requires health-gated rolling updates and backups of necessary durable data/configuration/keys with proportionate recovery verification. No numeric uptime SLA, permanent replicas or multi-host HA. Stateless/static/non-server projects use their applicable hosting and data scope. Existing data, backup schedules and release guards remain. This is planning, not new runtime acceptance or re-estimation; docs/operating-standard.md applies to future repositories too.
- Target, October 25, 2026 — Retain the historically reported Ask AI Turnstile integration; verify current server validation, host/action checks, replay rejection, provider failure and public acceptance. Preserve daily cost caps, concurrency and circuit breaker. This is a target, not a new implementation or production readback. Apply docs/anti-bot-standard.md; functional smoke is separate from anti-bot acceptance.

## Polski

### Cel i aktualny stan

Semantyczne i agentowe wyszukiwanie filmów po fabule, scenach, motywach i obsadzie.

Aplikacja jest dojrzała i live; pozostał głównie polish produkcyjny. Aktualizacja wyłącznie planu 17 października: repository-hygiene 0%, wstępnie 2–4 h, bez jeszcze niewycenionego rewrite. Daty audytu/źródła i ukończenie wcześniejszych zadań zachowane; sumy postępu/pracy przeliczone dla nowego zakresu. Daty kalendarzowe pozostają historyczne, bez wyznaczenia terminu nowego zadania; niska pewność do przeglądu repo. 29 grudnia /health zwrócił HTTP 200. Ten przegląd uwzględnia wcześniej potwierdzoną migrację do Better Stack oraz grudniowe próby wyszukiwania i przeglądania. 29 grudnia publiczne demo przeszło sprawdzenie klawiatury, telefonu, prywatności, źródeł i nawigacji. Katalog ma odsyłacze obsady w TMDB, bez ścieżek do portretów. Dostępność Ask AI potwierdzono bez płatnego zapytania. 30 grudnia w izolowanym teście na danych syntetycznych czterech klientów wykonało 2851 wyszukiwań z p95 równym 136,1 ms. Pomiar pominął publiczne proxy i wydajność produkcji. Szacunki prac pozostają bez zmian.

### Dowody audytu

- **Repozytorium:** `SzczepanGrela/movie-rag` @ `ed7d4b47eba54e5623f038ec137fd4e3f2ba8366`
- **Stan źródła:** December 29 source, protected release, UX/privacy, production smoke and container log review. Broader operational tasks retain the previous estimates.
- **Testy i CI:** The main workflow built, scanned and attested both images and promoted the Ask AI release through the protected production environment. An earlier protected rollback restored the previous API and frontend. December 29 protected promotion passed: https://github.com/SzczepanGrela/movie-rag/actions/runs/52451745570.
- **Produkcja:** Public semantic search and Ask AI verified on 2026-12-13. One sampled HTTP 502 occurred during the rolling switch. December 22: production API and frontend both reported 936c9d9. Public Chromium verified search, the film page, navigation back to results, the credits and HTTP 404 on an unknown route. December 29: API and frontend report ed7d4b47eba54e5623f038ec137fd4e3f2ba8366. Public privacy, real HTTP 404, semantic search by keyboard, poster, cast, source links and Back passed.

### Zgodność ze standardem v3

Profil: **Aplikacja webowa na VPS**. Statusy odzwierciedlają wyłącznie dowody dostępne w dniu audytu.

[Kryteria i testy odbioru strony](../../docs/web-quality-standard.md).

| Kontrola | Status | Dowód |
| --- | --- | --- |
| Zarządzanie repozytorium | Częściowe | Odczyt z 29 grudnia potwierdza, że main wymaga PR-ów i CI oraz blokuje usunięcie i force push. Istnieje środowisko production. Pozostają szersze porządki repozytorium. |
| Quality CI | Gotowe | Chronione workflow budują, skanują i atestują przetestowane obrazy oraz weryfikują promocję. Odczyt z 29 grudnia potwierdził reguły main i środowisko production. |
| Niezmienne wydanie | Częściowe | Projekt movie rag ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Dostęp wdrożeniowy | Częściowe | Projekt movie rag ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Sieć, TLS i tożsamość klienta | Częściowe | Część publicznego HTTPS lub routingu działa, ale pełny zaufany łańcuch sieciowy nie został potwierdzony. |
| Ochrona przed nadużyciami | Częściowe | Ask AI sprawdza Turnstile, współdzieli limity dzienne i współbieżności, odrzuca ponowne użycie tokenu i uruchamia przerwę po awarii Groq. Szersza ochrona ruchu według standardu v2 pozostaje częściowa. |
| Bezpieczeństwo runtime | Częściowe | Projekt movie rag ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Readiness i preflight | Częściowe | 30 grudnia izolowane wydanie ed7d4b4 zwróciło HTTP 503 i zgłosiło niedostępność bazy po zatrzymaniu PostgreSQL. Po uruchomieniu samej bazy wróciły gotowość, wyszukiwanie i szczegóły filmu. Przełączenie produkcji wymaga osobnego sprawdzenia. |
| Zarządzane wydanie i odzyskiwanie | Częściowe | Wdrożenie i powrót do poprzedniego wydania przeszły. Trzy pomiary gotowości przekroczyły limit czasu podczas przełączeń. |
| Koordynacja i retencja | Częściowe | Projekt movie rag ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Obserwowalność | Częściowe | Monitor /health w Better Stack ma status Up, a README ma badge v1. Potwierdzono diagnostykę w logach i rotację według rozmiaru. Dostarczenie alertów awarii, powrotu i błędów dostawcy pozostaje do sprawdzenia. |
| Tożsamość webowa | Gotowe | Audyt potwierdził pełną realizację kontroli „web-identity”. |
| Obsługa strony | Gotowe | Chromium i Firefox przy 320 px potwierdziły fokus, stany pusty/429/503, obsługę błędu i nawigację na danych testowych. Publiczny test mobilny potwierdził wyszukiwanie, szczegóły, źródła, powrót, prywatność i HTTP 404. Zachowano wcześniejszy odbiór Ask AI. |
| Prywatność i treść | Gotowe | Publiczna informacja opisuje wyszukiwanie, historię przeglądarki, Cloudflare i Groq. Logi aplikacji pomijają źródłowe IP i parametry zapytania. Karty filmów linkują do TMDB i dostępnych źródeł Wikipedii z atrybucją i licencją. |

### Zadania pozostałe i bieżące

#### Utrzymać Search i Ask AI oraz odporność providera

**Implementacja · W toku · 85% · trudność 4/5 · 3–5 h**

Semantic search and Ask AI are public. The isolated browser preview passed live Turnstile and Groq with a streamed answer and linked film card. The protected production release verified search, film detail, Ask AI availability and invalid-token rejection. December 22: all four proposed search examples returned the featured film first in production. MovieRAG PR #8 covers poster-led examples, readable matching passages, browser history and cast links. Its local Chromium checks passed at 320 and 1440 px, with controlled API failures. After promotion, public Chromium verified the Jurassic Park example, matching passage, cast profile link and return to results. December 29 public keyboard search and film browsing accepted. Isolated browser checks retained Ask AI busy-state handling and delayed verification until submit. December 30 isolated release checks covered retry before output, no retry after partial output, provider cooldown, timeout and recovered answers.

#### Dodać testy obciążenia, anulowania i awarii

**Jakość · W toku · 70% · trudność 4/5 · 5–8 h**

Rate-limit tests exist. December 22: local browser fixtures verified Ask AI citations, cancellation closing the stream, and the busy-provider state. The candidate served HTTP 404 for an unknown route in local Nginx. December 29 isolated Chromium and Firefox passed the empty, HTTP 429 and 503 search states and the package served a real 404. December 30 isolated release ed7d4b4 through Nginx with real EmbeddingGemma and pgvector, synthetic catalogue and local provider fixtures. Four clients completed 2851 searches in about 90 s (p95 136.1 ms). Verified concurrent Ask AI rejection, cancellation and slot reuse, timeout, provider recovery, per-client throttling and database restart. Public proxy behaviour and production capacity remain unverified.

#### Wybrać licencję i udokumentować istniejącą ochronę repozytorium

**Jakość · Planowane · 0% · trudność 2/5 · 2–3 h**

Main requires PR and Quality. Production requires a reviewer. Public source attribution has been updated. Code license selection remains open.

#### Dokończyć atrybucję, backupy i runbook

**Dokumentacja · Gotowe · 100% · trudność 3/5 · 0–0 h**

One-time catalogue snapshot and isolated recovery were accepted. The operations runbook records the snapshot policy. December 29 verified the published privacy notice and film source attribution. The code license has a separate task.

#### Odebrać Turnstile Ask AI i rozdzielić budżety operacji

**Wdrożenie · W toku · 55% · trudność 4/5 · 4–7 h**

Ask AI verifies Turnstile hostname and action, persists single-use admissions, and shares the daily quota and concurrency limit across API processes. Provider failure and cooldown, replay, and cancellation passed tests. The public deployment rejected an invalid token. The broader v2 traffic control remains partial. December 29 effective production limits were 10 requests per IP per hour, 300 daily Ask AI admissions and two concurrent admissions. Edge configuration readback was unavailable to the connector. December 30 isolated Nginx checks confirmed two concurrent admissions, slot release on disconnect, retained spending, replay rejection and HTTP 429 on the eleventh verified attempt from one client.

#### Odebrać rolling update z bramką zdrowia i odzyskiwanie w ustalonym zakresie

**Wdrożenie · W toku · 0% · trudność 5/5 · 6–10 h**

Protected production promotion and a rollback to the previous digests passed. Search passed after both operations. Three readiness probes timed out during the switches. December 29 protected release passed and the public frontend/API pair matched ed7d4b4. The earlier rollout and rollback timings retain their scope.

#### Dodać backupy, telemetry i alerty Groq

**Wdrożenie · W toku · 0% · trudność 4/5 · 3–5 h**

December 22: production /health returned HTTP 200 with database and model ready. The owner added the Better Stack monitor and removed the UptimeRobot monitor. The public Better Stack badge indicated Up. Incident and recovery email delivery for this monitor remains unverified. Catalogue recovery has passed separately. Provider alerts and backup-failure visibility still need acceptance. December 29 verified the Better Stack v1 badge and structured access logging with size-based rotation. Provider and alert delivery acceptance remain open. The one-time snapshot does not need a recurring freshness check.

#### Uporządkować śledzone pliki, historię i neutralne nazwy branchy

**Jakość · W toku · 0% · trudność 3/5 · 2–4 h**

Planned by owner on 2026-10-17; no repository hygiene audit or cleanup performed. Inventory tracked/ignored/generated/sensitive files; preserve legitimate assets and work; prepare scoped removal/ignore rules, prevention checks and agent-free branch names. Review historical removal separately, with exact paths/refs, isolated rehearsal, SHA/release impact and explicit rewrite approval. Do not rename active branches or rewrite now. Standard and acceptance: https://github.com/SzczepanGrela/grela-dev-roadmap/blob/main/docs/repository-hygiene-standard.md . Initial 2–4 h covers discovery/routine cleanup planning and implementation only when assigned; rewrite/large remediation requires re-estimation. December 29 tracked-path inventory found no dumps, private key filenames, dependency directories or non-template dotenv files. The reviewed ignore rules cover frontend dependencies, Python virtual environments and the deployment dotenv. History review remains open.

### Decyzje architektoniczne

- Search i Ask AI używają osobnych polityk i SLA.
- Ask AI zachowuje Turnstile, quota, global concurrency i circuit breaker Groq.
- Projekt podlega profilowi standardu v2: vps-web.
- Cel migracji uaktualniony 6 września: digest GHCR w Coolify, routing Traefik/Tunnel i wspólna checklista; zachować bazy i custom routes. Zmiana celu nie jest nowym audytem źródła/produkcji.
- Doprecyzowanie 20 października: przerwy są dozwolone podczas przygotowania, pierwszego wdrożenia i migracji. Docelowy Coolify nadal wymaga rolling update z bramką zdrowia i backupów potrzebnych danych/konfiguracji/kluczy z proporcjonalnym sprawdzeniem odtworzenia. Bez liczbowego SLA, stałych replik i HA wielu hostów. Dla projektów stateless/statycznych/bez serwera stosować właściwy zakres hostingu i danych. Zachować dane, harmonogramy kopii i zabezpieczenia wdrożeń. To plan, nie nowy odbiór ani estymacja; docs/operating-standard.md obejmuje też przyszłe repozytoria.
- Cel, 25 października 2026 — Zachować historycznie opisaną integrację Turnstile Ask AI; sprawdzić obecną walidację serwera, host/action, odrzucenie replay, awarię dostawcy i odbiór publiczny. Zachować dzienne budżety kosztów, współbieżność i circuit breaker. To cel, nie nowa implementacja ani odczyt produkcji. Stosować docs/anti-bot-standard.md; odbiór funkcjonalny jest osobny od antybotowego.

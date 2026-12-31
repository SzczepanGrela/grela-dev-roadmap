# MovieRAG — status report / raport stanu

Audit date / data audytu: **2026-12-31**<br>
Estimated completion / szacowane ukończenie: **65%**<br>
Forecast / prognoza: **2026-12-11–2027-02-15**, 23–38 h, low confidence / pewność: low

> This report is synchronized from `project.json` and the versioned delivery-control catalog. / Raport jest synchronizowany z `project.json` i wersjonowanym katalogiem kontroli wdrożeniowych.

## English

### Purpose and current state

Semantic and agentic movie search over plots, scenes, themes and cast.

On October 17 the initial cleanup budget was 2–4 hours, excluding a possible history rewrite. December 29 /health returned HTTP 200. This scoped review incorporates the previously recorded Better Stack cutover and December search and browsing checks. On December 29 the public demo passed the sampled keyboard, mobile, privacy, source and navigation checks. The catalogue has TMDB cast links without portrait paths. Ask AI availability was verified without a new paid request. On December 30 the isolated release served 2851 searches with four clients and p95 of 136.1 ms on synthetic data. Edge traffic and production throughput were outside the exercise. The December 30 repository review closed the routine cleanup task and removed its 2–4 hours from the remaining total. Historical calendar dates were retained. No branches were renamed or commits rewritten. On December 31, the page, search readiness and Ask AI probes on ae9a7ea each passed 1,080 checks in nine hours. The Ask AI signal uses real answer outcomes and can expire without a new answer. On a0ed335, one public client verified separate request limits using empty requests. Only isolated tests verified slot release after cancellation. The image review verified the current and fallback digests and found a test dependency on ed7d4b4. No registry changes or new rollback exercise.

### Audit evidence

- **Repozytorium:** `SzczepanGrela/movie-rag` @ `a0ed335fdf75c0021ccd0ab23a62379adde40ea1`
- **Source state:** Repository review of 9d7b7fc, clean checkout of 2556004 and identical merged tree c817d70. The completed repository task reduced the estimate by 2–4 hours. The health update in 4cd59df matched the merged tree ae9a7ea. The December 31 readback did not re-estimate the remaining work. PR #13 and a0ed335 have identical trees. Remaining work estimates are unchanged.
- **Tests and CI:** The main workflow built, scanned and attested both images and promoted the Ask AI release through the protected production environment. An earlier protected rollback restored the previous API and frontend. December 29 protected promotion passed: https://github.com/SzczepanGrela/movie-rag/actions/runs/52451745570. December 30 PR #11 passed tests of the exact API and frontend images, notice assertions, Trivy and the Quality gate. Merge c817d70 has the same source tree. https://github.com/SzczepanGrela/movie-rag/actions/runs/52834683071. The December 30 main workflow verified provenance and promoted both images through production review. PR #12 and the protected main workflow passed for the December 30 health update. https://github.com/SzczepanGrela/movie-rag/actions/runs/52842219642 PR #13 passed release image checks and scans. Protected promotion of a0ed335 passed. https://github.com/SzczepanGrela/movie-rag/actions/runs/52925159385 December 31 verified ten release-pair archives against their checksums and 20 attestations against the corresponding main commits.
- **Production:** Public semantic search and Ask AI verified on 2026-12-13. One sampled HTTP 502 occurred during the rolling switch. December 22: production API and frontend both reported 936c9d9. Public Chromium verified search, the film page, navigation back to results, the credits and HTTP 404 on an unknown route. December 29: API and frontend report ed7d4b47eba54e5623f038ec137fd4e3f2ba8366. Public privacy, real HTTP 404, semantic search by keyboard, poster, cast, source links and Back passed. December 30 protected promotion completed. Both /health and /release.json reported c817d70. The workflow verified semantic search. The initial footer lookup timed out during promotion. After completion, Chromium at 1440 px and Firefox at 320 px followed Model terms from Privacy to /about#terms, verified all three notice files (HTTP 200 and expected content) and found no horizontal overflow. December 30 follow-up release ae9a7ea matched the public frontend and API. On December 31 all three MovieRAG probes returned HTTP 200. Each recorded 1,080 successful checks over nine hours. Ask AI was enabled with no active failure signal. No paid synthetic calls were made. December 31 frontend and API revisions matched a0ed335. Both origin limits returned HTTP 429 with no-store and recovered. Health and semantic search passed. Ask AI without a verification token returned 403. These checks generated no paid answer. Chromium at 1440 px and Firefox at 360 px showed the updated privacy notice without horizontal overflow. All three probes passed ten checks each in a five-minute sample spanning promotion.

### v3 standard compliance

Profile: **VPS web application**. Statuses reflect only evidence available on the audit date.

[Web quality criteria and acceptance tests](../../docs/web-quality-standard.md).

| Control | Status | Evidence |
| --- | --- | --- |
| Repository governance | Partial | On December 30, main required a pull request and Quality gate and blocked deletion and force pushes. Production requires a reviewer. The repository review covered files, branch names and history. The December 31 review covered the earlier API images. Code licensing and retirement decisions remain open. |
| Quality CI | Complete | Protected production workflows build, scan and attest tested images and verify the promotion. The December 29 readback shows active rules for main and a production environment. |
| Immutable release | Partial | On December 31 all 20 images in ten releases matched the registry digests and GitHub attestations for their exact main revisions. The current and previous pairs remained available. |
| Deployment access | Partial | movie rag has some mechanisms but does not yet satisfy the complete v2 control. |
| Network, TLS and client identity | Partial | One public client verified HTTPS and separate operation limits on December 31. Two simulated clients had independent limits in isolation. Verification with two public clients remains open. |
| Abuse protection | Partial | Ask AI uses verified Turnstile, shared daily and concurrency limits, replay rejection and a Groq circuit breaker. Broader v2 traffic protection remains partial. Search and Ask AI have independent origin limits with HTTP 429 and Retry-After. Both recovered during the public check. Current edge rules remain unverified. |
| Runtime safety | Partial | movie rag has some mechanisms but does not yet satisfy the complete v2 control. |
| Readiness and preflight | Partial | December 30 isolated ed7d4b4 returned HTTP 503 and reported the database down when PostgreSQL stopped. Readiness, search and film detail recovered after restarting PostgreSQL alone. Public switch behaviour remains separate. |
| Managed release and recovery | Partial | The production promotion and compatible rollback passed. Three readiness probes timed out during the switches. |
| Coordination and retention | Partial | The deployment workflow serializes releases. The December 31 review identified shared manifests and preserved the previous release, pinned test images and older aliases. No images were removed. |
| Observability | Partial | Better Stack monitors /health. Log rotation and diagnostics passed. Production probes for the page, search and Ask AI passed. Isolated SMTP received both incident and recovery pairs. Live inbox delivery remains open. |
| Web identity | Complete | The audit verified full implementation of web-identity. |
| Web experience | Complete | Chromium and Firefox at 320 px verified keyboard focus, empty/429/503 states, fallback and data navigation with fixtures. The public mobile smoke passed search, detail, sources, Back, privacy and HTTP 404. Earlier live Ask AI acceptance is retained. |
| Privacy and content | Complete | The public notice describes search, browser history, Cloudflare and Groq. Access logs omit source IP and query parameters. Film pages link to TMDB and available Wikipedia sources with attribution and license. The notice explains counter expiry and the stream diagnostics record, which omits the question, answer and verification token. |

### Remaining and active tasks

#### Maintain Search and Ask AI provider resilience

**Implementation · In progress · 85% · difficulty 4/5 · 3–5 h**

Semantic search and Ask AI are public. The isolated browser preview passed live Turnstile and Groq with a streamed answer and linked film card. The protected production release verified search, film detail, Ask AI availability and invalid-token rejection. December 22: all four proposed search examples returned the featured film first in production. MovieRAG PR #8 covers poster-led examples, readable matching passages, browser history and cast links. Its local Chromium checks passed at 320 and 1440 px, with controlled API failures. After promotion, public Chromium verified the Jurassic Park example, matching passage, cast profile link and return to results. December 29 public keyboard search and film browsing accepted. Isolated browser checks retained Ask AI busy-state handling and delayed verification until submit. December 30 isolated release checks covered retry before output, no retry after partial output, provider cooldown, timeout and recovered answers.

#### Add load, cancellation and failure tests

**Quality · In progress · 70% · difficulty 4/5 · 5–8 h**

Rate-limit tests exist. December 22: local browser fixtures verified Ask AI citations, cancellation closing the stream, and the busy-provider state. The candidate served HTTP 404 for an unknown route in local Nginx. December 29 isolated Chromium and Firefox passed the empty, HTTP 429 and 503 search states and the package served a real 404. December 30 isolated release ed7d4b4 through Nginx with real EmbeddingGemma and pgvector, synthetic catalogue and local provider fixtures. Four clients completed 2851 searches in about 90 s (p95 136.1 ms). Verified concurrent Ask AI rejection, cancellation and slot reuse, timeout, provider recovery, per-client throttling and database restart. December 31 isolated tests verified slot release on disconnect before and after the first event and on a failed send. Public HTTP 429 and recovery passed for both operations. Live stream cancellation, independent public clients and production capacity remain unverified.

#### Choose a license and document existing repository protections

**Quality · In progress · 0% · difficulty 2/5 · 2–3 h**

December 30 confirmed a mandatory pull request and Quality gate for main, blocked branch deletion and force pushes, and a production reviewer. PR #11 packages Gemma terms and a Notice for the API, adds frontend notices and links them from About. December 31 matched earlier versions to their tags and manifest dependencies. Retirement and license decisions remain separate. A license for the original code still needs an owner decision. Model, data, artwork and third-party software retain their own terms.

#### Complete attribution, backups and runbook

**Documentation · Done · 100% · difficulty 3/5 · 0–0 h**

One-time catalogue snapshot and isolated recovery were accepted. The operations runbook records the snapshot policy. December 29 verified the published privacy notice and film source attribution. The code license has a separate task.

#### Verify Ask AI Turnstile and separate operation budgets

**Delivery · In progress · 55% · difficulty 4/5 · 4–7 h**

Ask AI verifies Turnstile hostname and action, persists single-use admissions, and shares the daily quota and concurrency limit across API processes. Provider failure and cooldown, replay, and cancellation passed tests. The public deployment rejected an invalid token. The broader v2 traffic control remains partial. December 29 effective production limits were 10 requests per IP per hour, 300 daily Ask AI admissions and two concurrent admissions. Edge configuration readback was unavailable to the connector. December 30 isolated Nginx checks confirmed two concurrent admissions, slot release on disconnect, retained spending, replay rejection and HTTP 429 on the eleventh verified attempt from one client. December 31 public HTTPS checks verified distinct origin limits before answer generation, Retry-After (1 s for Search and 5 s for Ask AI), recovery and rejection without a token. The hourly counter drops expired clients on the next verified request. Current Cloudflare coverage remains unverified.

#### Accept health-gated rolling releases and scoped recovery

**Delivery · In progress · 0% · difficulty 5/5 · 6–10 h**

Protected production promotion and a rollback to the previous digests passed. Search passed after both operations. Three readiness probes timed out during the switches. December 29 protected release passed and the public frontend/API pair matched ed7d4b4. The earlier rollout and rollback timings retain their scope. December 31 matched ten release manifests to source revisions, registry digests and GitHub attestations. Confirmed layer availability for a0ed335 and ae9a7ea without switching production.

#### Verify catalogue recovery, monitoring and Ask AI alerts

**Delivery · In progress · 0% · difficulty 4/5 · 3–5 h**

The one-time catalogue snapshot passed isolated restoration. The owner waived recurring backups. On December 22 the owner moved /health from UptimeRobot to Better Stack. December 29 checks confirmed the v1 badge and structured logs with size-based rotation. December 30 added distinct readiness and Ask AI probes. Three failed answers in ten minutes or disabled Ask AI can trigger a warning after three minutes if search remains ready. The process-local signal clears on success, expiry or restart. Idle periods cannot confirm provider health. Local SMTP received alerts and recoveries for both API and Ask AI, with no duplicate warning during the API outage. Production inbox delivery from Grafana and Better Stack remains unverified.

#### Review tracked files, Git history and branch names

**Quality · Done · 100% · difficulty 3/5 · 0–0 h**

December 30 review at 9d7b7fc covered 197 tracked files, 12 branch heads and 10 pull request heads. Gitleaks 8.30.1 reported no detections in reachable patch history or a separate scan of 498 distinct file blobs. Branch names needed no changes. No files required history rewriting. PR #11 retired two SSH scripts and an empty placeholder, tightened Git and Docker exclusions and added CI checks. A clean clone of 2556004 passed the tracked-file and ignore checks. The review covers source and current branches. Earlier packaged images and licensing have separate follow-up. https://github.com/SzczepanGrela/movie-rag/pull/11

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

17 października wstępny budżet na przegląd i porządki wynosił 2–4 godziny, bez ewentualnego przepisania historii. 29 grudnia /health zwrócił HTTP 200. Ten przegląd uwzględnia wcześniej potwierdzoną migrację do Better Stack oraz grudniowe próby wyszukiwania i przeglądania. 29 grudnia publiczne demo przeszło sprawdzenie klawiatury, telefonu, prywatności, źródeł i nawigacji. Katalog ma odsyłacze obsady w TMDB, bez ścieżek do portretów. Dostępność Ask AI potwierdzono bez płatnego zapytania. 30 grudnia w izolowanym teście na danych syntetycznych czterech klientów wykonało 2851 wyszukiwań z p95 równym 136,1 ms. Pomiar pominął publiczne proxy i wydajność produkcji. Po przeglądzie repozytorium 30 grudnia zamknięto zadanie rutynowych porządków i odjęto jego 2–4 godziny od pozostałej pracy. Zachowano historyczne terminy. Nazwy gałęzi i historia commitów pozostały bez zmian. 31 grudnia potwierdzono po 1080 udanych pomiarów strony, gotowości wyszukiwarki i Ask AI w ciągu dziewięciu godzin na wersji ae9a7ea. Sygnał błędów Ask AI opiera się na faktycznych odpowiedziach i może wygasnąć bez kolejnej odpowiedzi. Na wersji a0ed335 jeden klient sprawdził osobne limity przez publiczny adres, wysyłając puste żądania. Zwolnienie miejsca po anulowaniu potwierdzono w testach izolowanych. W przeglądzie obrazów potwierdzono identyfikatory bieżącego i poprzedniego wydania oraz zależność testów od ed7d4b4. Nie zmieniano rejestru ani nie powtarzano rollbacku.

### Dowody audytu

- **Repozytorium:** `SzczepanGrela/movie-rag` @ `a0ed335fdf75c0021ccd0ab23a62379adde40ea1`
- **Stan źródła:** Repository review of 9d7b7fc, clean checkout of 2556004 and identical merged tree c817d70. The completed repository task reduced the estimate by 2–4 hours. The health update in 4cd59df matched the merged tree ae9a7ea. The December 31 readback did not re-estimate the remaining work. PR #13 and a0ed335 have identical trees. Remaining work estimates are unchanged.
- **Testy i CI:** The main workflow built, scanned and attested both images and promoted the Ask AI release through the protected production environment. An earlier protected rollback restored the previous API and frontend. December 29 protected promotion passed: https://github.com/SzczepanGrela/movie-rag/actions/runs/52451745570. December 30 PR #11 passed tests of the exact API and frontend images, notice assertions, Trivy and the Quality gate. Merge c817d70 has the same source tree. https://github.com/SzczepanGrela/movie-rag/actions/runs/52834683071. The December 30 main workflow verified provenance and promoted both images through production review. PR #12 and the protected main workflow passed for the December 30 health update. https://github.com/SzczepanGrela/movie-rag/actions/runs/52842219642 PR #13 passed release image checks and scans. Protected promotion of a0ed335 passed. https://github.com/SzczepanGrela/movie-rag/actions/runs/52925159385 December 31 verified ten release-pair archives against their checksums and 20 attestations against the corresponding main commits.
- **Produkcja:** Public semantic search and Ask AI verified on 2026-12-13. One sampled HTTP 502 occurred during the rolling switch. December 22: production API and frontend both reported 936c9d9. Public Chromium verified search, the film page, navigation back to results, the credits and HTTP 404 on an unknown route. December 29: API and frontend report ed7d4b47eba54e5623f038ec137fd4e3f2ba8366. Public privacy, real HTTP 404, semantic search by keyboard, poster, cast, source links and Back passed. December 30 protected promotion completed. Both /health and /release.json reported c817d70. The workflow verified semantic search. The initial footer lookup timed out during promotion. After completion, Chromium at 1440 px and Firefox at 320 px followed Model terms from Privacy to /about#terms, verified all three notice files (HTTP 200 and expected content) and found no horizontal overflow. December 30 follow-up release ae9a7ea matched the public frontend and API. On December 31 all three MovieRAG probes returned HTTP 200. Each recorded 1,080 successful checks over nine hours. Ask AI was enabled with no active failure signal. No paid synthetic calls were made. December 31 frontend and API revisions matched a0ed335. Both origin limits returned HTTP 429 with no-store and recovered. Health and semantic search passed. Ask AI without a verification token returned 403. These checks generated no paid answer. Chromium at 1440 px and Firefox at 360 px showed the updated privacy notice without horizontal overflow. All three probes passed ten checks each in a five-minute sample spanning promotion.

### Zgodność ze standardem v3

Profil: **Aplikacja webowa na VPS**. Statusy odzwierciedlają wyłącznie dowody dostępne w dniu audytu.

[Kryteria i testy odbioru strony](../../docs/web-quality-standard.md).

| Kontrola | Status | Dowód |
| --- | --- | --- |
| Zarządzanie repozytorium | Częściowe | 30 grudnia gałąź main wymagała PR i kontroli Quality gate. Reguły blokowały usunięcie gałęzi i force push. Wdrożenie wymaga zatwierdzenia. Przegląd objął pliki, nazwy gałęzi i historię. 31 grudnia sprawdzono wcześniejsze obrazy API. Pozostały wybór licencji kodu i decyzja o wycofaniu starych wersji. |
| Quality CI | Gotowe | Chronione workflow budują, skanują i atestują przetestowane obrazy oraz weryfikują promocję. Odczyt z 29 grudnia potwierdził reguły main i środowisko production. |
| Niezmienne wydanie | Częściowe | 31 grudnia potwierdzono zgodność 20 obrazów z dziesięciu wydań z identyfikatorami w rejestrze i poświadczeniami GitHub dla konkretnych commitów main. Bieżące i poprzednie wydanie pozostały dostępne. |
| Dostęp wdrożeniowy | Częściowe | Projekt movie rag ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Sieć, TLS i tożsamość klienta | Częściowe | 31 grudnia jeden klient potwierdził działanie HTTPS i osobnych limitów operacji. Niezależność limitów dwóch klientów sprawdzono w izolacji. Pozostaje próba z dwóch publicznych adresów. |
| Ochrona przed nadużyciami | Częściowe | Ask AI sprawdza Turnstile, współdzieli limity dzienne i współbieżności, odrzuca ponowne użycie tokenu i uruchamia przerwę po awarii Groq. Szersza ochrona ruchu według standardu v2 pozostaje częściowa. Wyszukiwarka i Ask AI mają niezależne limity na serwerze. Po HTTP 429 obie ponownie przyjęły żądania zgodnie z Retry-After. Bieżące reguły Cloudflare wymagają potwierdzenia. |
| Bezpieczeństwo runtime | Częściowe | Projekt movie rag ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Readiness i preflight | Częściowe | 30 grudnia izolowane wydanie ed7d4b4 zwróciło HTTP 503 i zgłosiło niedostępność bazy po zatrzymaniu PostgreSQL. Po uruchomieniu samej bazy wróciły gotowość, wyszukiwanie i szczegóły filmu. Przełączenie produkcji wymaga osobnego sprawdzenia. |
| Zarządzane wydanie i odzyskiwanie | Częściowe | Wdrożenie i powrót do poprzedniego wydania przeszły. Trzy pomiary gotowości przekroczyły limit czasu podczas przełączeń. |
| Koordynacja i retencja | Częściowe | Wdrożenia odbywają się kolejno. W przeglądzie z 31 grudnia ustalono, które wersje współdzielą manifesty. Zachowano poprzednie wydanie, obrazy używane przez testy i starsze aliasy. Nie usunięto żadnego obrazu. |
| Obserwowalność | Częściowe | Better Stack sprawdza /health. Zweryfikowano rotację logów i diagnostykę. Sondy strony, wyszukiwarki i Ask AI działają na produkcji. Lokalny odbiornik SMTP dostał obie pary powiadomień. Do potwierdzenia pozostaje doręczenie do docelowej skrzynki. |
| Tożsamość webowa | Gotowe | Audyt potwierdził pełną realizację kontroli „web-identity”. |
| Obsługa strony | Gotowe | Chromium i Firefox przy 320 px potwierdziły fokus, stany pusty/429/503, obsługę błędu i nawigację na danych testowych. Publiczny test mobilny potwierdził wyszukiwanie, szczegóły, źródła, powrót, prywatność i HTTP 404. Zachowano wcześniejszy odbiór Ask AI. |
| Prywatność i treść | Gotowe | Publiczna informacja opisuje wyszukiwanie, historię przeglądarki, Cloudflare i Groq. Logi aplikacji pomijają źródłowe IP i parametry zapytania. Karty filmów linkują do TMDB i dostępnych źródeł Wikipedii z atrybucją i licencją. Informacja opisuje wygasanie liczników i wpis diagnostyczny po zakończeniu transmisji. Wpis pomija pytanie, odpowiedź i token weryfikacyjny. |

### Zadania pozostałe i bieżące

#### Utrzymać Search i Ask AI oraz odporność providera

**Implementacja · W toku · 85% · trudność 4/5 · 3–5 h**

Semantic search and Ask AI are public. The isolated browser preview passed live Turnstile and Groq with a streamed answer and linked film card. The protected production release verified search, film detail, Ask AI availability and invalid-token rejection. December 22: all four proposed search examples returned the featured film first in production. MovieRAG PR #8 covers poster-led examples, readable matching passages, browser history and cast links. Its local Chromium checks passed at 320 and 1440 px, with controlled API failures. After promotion, public Chromium verified the Jurassic Park example, matching passage, cast profile link and return to results. December 29 public keyboard search and film browsing accepted. Isolated browser checks retained Ask AI busy-state handling and delayed verification until submit. December 30 isolated release checks covered retry before output, no retry after partial output, provider cooldown, timeout and recovered answers.

#### Dodać testy obciążenia, anulowania i awarii

**Jakość · W toku · 70% · trudność 4/5 · 5–8 h**

Rate-limit tests exist. December 22: local browser fixtures verified Ask AI citations, cancellation closing the stream, and the busy-provider state. The candidate served HTTP 404 for an unknown route in local Nginx. December 29 isolated Chromium and Firefox passed the empty, HTTP 429 and 503 search states and the package served a real 404. December 30 isolated release ed7d4b4 through Nginx with real EmbeddingGemma and pgvector, synthetic catalogue and local provider fixtures. Four clients completed 2851 searches in about 90 s (p95 136.1 ms). Verified concurrent Ask AI rejection, cancellation and slot reuse, timeout, provider recovery, per-client throttling and database restart. December 31 isolated tests verified slot release on disconnect before and after the first event and on a failed send. Public HTTP 429 and recovery passed for both operations. Live stream cancellation, independent public clients and production capacity remain unverified.

#### Wybrać licencję i udokumentować istniejącą ochronę repozytorium

**Jakość · W toku · 0% · trudność 2/5 · 2–3 h**

December 30 confirmed a mandatory pull request and Quality gate for main, blocked branch deletion and force pushes, and a production reviewer. PR #11 packages Gemma terms and a Notice for the API, adds frontend notices and links them from About. December 31 matched earlier versions to their tags and manifest dependencies. Retirement and license decisions remain separate. A license for the original code still needs an owner decision. Model, data, artwork and third-party software retain their own terms.

#### Dokończyć atrybucję, backupy i runbook

**Dokumentacja · Gotowe · 100% · trudność 3/5 · 0–0 h**

One-time catalogue snapshot and isolated recovery were accepted. The operations runbook records the snapshot policy. December 29 verified the published privacy notice and film source attribution. The code license has a separate task.

#### Odebrać Turnstile Ask AI i rozdzielić budżety operacji

**Wdrożenie · W toku · 55% · trudność 4/5 · 4–7 h**

Ask AI verifies Turnstile hostname and action, persists single-use admissions, and shares the daily quota and concurrency limit across API processes. Provider failure and cooldown, replay, and cancellation passed tests. The public deployment rejected an invalid token. The broader v2 traffic control remains partial. December 29 effective production limits were 10 requests per IP per hour, 300 daily Ask AI admissions and two concurrent admissions. Edge configuration readback was unavailable to the connector. December 30 isolated Nginx checks confirmed two concurrent admissions, slot release on disconnect, retained spending, replay rejection and HTTP 429 on the eleventh verified attempt from one client. December 31 public HTTPS checks verified distinct origin limits before answer generation, Retry-After (1 s for Search and 5 s for Ask AI), recovery and rejection without a token. The hourly counter drops expired clients on the next verified request. Current Cloudflare coverage remains unverified.

#### Odebrać rolling update z bramką zdrowia i odzyskiwanie w ustalonym zakresie

**Wdrożenie · W toku · 0% · trudność 5/5 · 6–10 h**

Protected production promotion and a rollback to the previous digests passed. Search passed after both operations. Three readiness probes timed out during the switches. December 29 protected release passed and the public frontend/API pair matched ed7d4b4. The earlier rollout and rollback timings retain their scope. December 31 matched ten release manifests to source revisions, registry digests and GitHub attestations. Confirmed layer availability for a0ed335 and ae9a7ea without switching production.

#### Sprawdzić odtwarzanie katalogu, monitoring i alerty Ask AI

**Wdrożenie · W toku · 0% · trudność 4/5 · 3–5 h**

The one-time catalogue snapshot passed isolated restoration. The owner waived recurring backups. On December 22 the owner moved /health from UptimeRobot to Better Stack. December 29 checks confirmed the v1 badge and structured logs with size-based rotation. December 30 added distinct readiness and Ask AI probes. Three failed answers in ten minutes or disabled Ask AI can trigger a warning after three minutes if search remains ready. The process-local signal clears on success, expiry or restart. Idle periods cannot confirm provider health. Local SMTP received alerts and recoveries for both API and Ask AI, with no duplicate warning during the API outage. Production inbox delivery from Grafana and Better Stack remains unverified.

#### Sprawdzić śledzone pliki, historię Git i nazwy gałęzi

**Jakość · Gotowe · 100% · trudność 3/5 · 0–0 h**

December 30 review at 9d7b7fc covered 197 tracked files, 12 branch heads and 10 pull request heads. Gitleaks 8.30.1 reported no detections in reachable patch history or a separate scan of 498 distinct file blobs. Branch names needed no changes. No files required history rewriting. PR #11 retired two SSH scripts and an empty placeholder, tightened Git and Docker exclusions and added CI checks. A clean clone of 2556004 passed the tracked-file and ignore checks. The review covers source and current branches. Earlier packaged images and licensing have separate follow-up. https://github.com/SzczepanGrela/movie-rag/pull/11

### Decyzje architektoniczne

- Search i Ask AI używają osobnych polityk i SLA.
- Ask AI zachowuje Turnstile, quota, global concurrency i circuit breaker Groq.
- Projekt podlega profilowi standardu v2: vps-web.
- Cel migracji uaktualniony 6 września: digest GHCR w Coolify, routing Traefik/Tunnel i wspólna checklista; zachować bazy i custom routes. Zmiana celu nie jest nowym audytem źródła/produkcji.
- Doprecyzowanie 20 października: przerwy są dozwolone podczas przygotowania, pierwszego wdrożenia i migracji. Docelowy Coolify nadal wymaga rolling update z bramką zdrowia i backupów potrzebnych danych/konfiguracji/kluczy z proporcjonalnym sprawdzeniem odtworzenia. Bez liczbowego SLA, stałych replik i HA wielu hostów. Dla projektów stateless/statycznych/bez serwera stosować właściwy zakres hostingu i danych. Zachować dane, harmonogramy kopii i zabezpieczenia wdrożeń. To plan, nie nowy odbiór ani estymacja; docs/operating-standard.md obejmuje też przyszłe repozytoria.
- Cel, 25 października 2026 — Zachować historycznie opisaną integrację Turnstile Ask AI; sprawdzić obecną walidację serwera, host/action, odrzucenie replay, awarię dostawcy i odbiór publiczny. Zachować dzienne budżety kosztów, współbieżność i circuit breaker. To cel, nie nowa implementacja ani odczyt produkcji. Stosować docs/anti-bot-standard.md; odbiór funkcjonalny jest osobny od antybotowego.

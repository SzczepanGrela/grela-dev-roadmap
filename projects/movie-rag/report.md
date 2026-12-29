# MovieRAG — status report / raport stanu

Audit date / data audytu: **2026-12-29**<br>
Estimated completion / szacowane ukończenie: **53%**<br>
Forecast / prognoza: **2026-12-11–2027-02-15**, 28–47 h, low confidence / pewność: low

> This report is synchronized from `project.json` and the versioned delivery-control catalog. / Raport jest synchronizowany z `project.json` i wersjonowanym katalogiem kontroli wdrożeniowych.

## English

### Purpose and current state

Semantic and agentic movie search over plots, scenes, themes and cast.

The application is live and mature; remaining work is production polish rather than core delivery. Planning-only update October 17: add repository-hygiene at 0% with provisional 2–4 h, excluding unestimated history rewrite. Previous audit/source dates and task completion retained; aggregate progress/effort recalculated for new scope. Calendar bounds are historical and not rescheduled for this unscheduled task; confidence low pending repository review. December 29 /health returned HTTP 200. This scoped review incorporates the previously recorded Better Stack cutover and December search and browsing checks.

### Audit evidence

- **Repozytorium:** `SzczepanGrela/movie-rag` @ `2925018d2f82832752c5c6599c2e2f0df0d84089`
- **Source state:** The scoped December review includes the search release, protected delivery and user-confirmed Better Stack migration. Remaining wider task estimates keep their previous basis.
- **Tests and CI:** The main workflow built, scanned and attested both images and promoted the Ask AI release through the protected production environment. An earlier protected rollback restored the previous API and frontend.
- **Production:** Public semantic search and Ask AI verified on 2026-12-13. One sampled HTTP 502 occurred during the rolling switch. December 22: production API and frontend both reported 936c9d9. Public Chromium verified search, the film page, navigation back to results, the credits and HTTP 404 on an unknown route.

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
| Readiness and preflight | Partial | movie rag has some mechanisms but does not yet satisfy the complete v2 control. |
| Managed release and recovery | Partial | The production promotion and compatible rollback passed. Three readiness probes timed out during the switches. |
| Coordination and retention | Partial | movie rag has some mechanisms but does not yet satisfy the complete v2 control. |
| Observability | Partial | The owner moved the public /health monitor to Better Stack and removed UptimeRobot. Up was seen in December. Incident and recovery email, provider alerts and backup-failure visibility retain their separate scope. |
| Web identity | Complete | The audit verified full implementation of web-identity. |
| Web experience | Partial | Production Chromium passed the search example, matching passage, cast profile link and return to results. The candidate passed at 320 and 1440 px with simulated API failures. Complete the remaining production mobile, keyboard and error checks. |
| Privacy and content | Unverified | Data collection and browser storage, third-party services, asset rights and public claims are awaiting a v3 review. |

### Remaining and active tasks

#### Maintain Search and Ask AI provider resilience

**Implementation · In progress · 85% · difficulty 4/5 · 3–5 h**

Semantic search and Ask AI are public. The isolated browser preview passed live Turnstile and Groq with a streamed answer and linked film card. The protected production release verified search, film detail, Ask AI availability and invalid-token rejection. December 22: all four proposed search examples returned the featured film first in production. MovieRAG PR #8 covers poster-led examples, readable matching passages, browser history and cast links. Its local Chromium checks passed at 320 and 1440 px, with controlled API failures. After promotion, public Chromium verified the Jurassic Park example, matching passage, cast profile link and return to results.

#### Add load, cancellation and failure tests

**Quality · In progress · 70% · difficulty 4/5 · 5–8 h**

Rate-limit tests exist. December 22: local browser fixtures verified Ask AI citations, cancellation closing the stream, and the busy-provider state. The candidate served HTTP 404 for an unknown route in local Nginx. Public-chain and sustained-load scenarios remain.

#### Choose a license and document existing repository protections

**Quality · Planned · 0% · difficulty 2/5 · 2–3 h**

December 22 GitHub readback: `main` requires a pull request and the Quality gate. The production environment requires a reviewer. The repository license choice and source attribution remain open.

#### Complete attribution, backups and runbook

**Documentation · In progress · 55% · difficulty 3/5 · 3–5 h**

Catalogue recovery passed with semantic search. Attribution and licensing documentation remain open.

#### Verify Ask AI Turnstile and separate operation budgets

**Delivery · In progress · 55% · difficulty 4/5 · 4–7 h**

Ask AI verifies Turnstile hostname and action, persists single-use admissions, and shares the daily quota and concurrency limit across API processes. Provider failure and cooldown, replay, and cancellation passed tests. The public deployment rejected an invalid token. The broader v2 traffic control remains partial.

#### Accept health-gated rolling releases and scoped recovery

**Delivery · In progress · 0% · difficulty 5/5 · 6–10 h**

Protected production promotion and a rollback to the previous digests passed. Search passed after both operations. Three readiness probes timed out during the switches.

#### Add backups, telemetry and Groq alerts

**Delivery · In progress · 0% · difficulty 4/5 · 3–5 h**

December 22: production /health returned HTTP 200 with database and model ready. The owner added the Better Stack monitor and removed the UptimeRobot monitor. The public Better Stack badge indicated Up. Incident and recovery email delivery for this monitor remains unverified. Catalogue recovery has passed separately. Provider alerts and backup-failure visibility still need acceptance.

#### Clean tracked files and review history and neutral branch names

**Quality · Planned · 0% · difficulty 3/5 · 2–4 h**

Planned by owner on 2026-10-17; no repository hygiene audit or cleanup performed. Inventory tracked/ignored/generated/sensitive files; preserve legitimate assets and work; prepare scoped removal/ignore rules, prevention checks and agent-free branch names. Review historical removal separately, with exact paths/refs, isolated rehearsal, SHA/release impact and explicit rewrite approval. Do not rename active branches or rewrite now. Standard and acceptance: https://github.com/SzczepanGrela/grela-dev-roadmap/blob/main/docs/repository-hygiene-standard.md . Initial 2–4 h covers discovery/routine cleanup planning and implementation only when assigned; rewrite/large remediation requires re-estimation.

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

Aplikacja jest dojrzała i live; pozostał głównie polish produkcyjny. Aktualizacja wyłącznie planu 17 października: repository-hygiene 0%, wstępnie 2–4 h, bez jeszcze niewycenionego rewrite. Daty audytu/źródła i ukończenie wcześniejszych zadań zachowane; sumy postępu/pracy przeliczone dla nowego zakresu. Daty kalendarzowe pozostają historyczne, bez wyznaczenia terminu nowego zadania; niska pewność do przeglądu repo. 29 grudnia /health zwrócił HTTP 200. Ten przegląd uwzględnia wcześniej potwierdzoną migrację do Better Stack oraz grudniowe próby wyszukiwania i przeglądania.

### Dowody audytu

- **Repozytorium:** `SzczepanGrela/movie-rag` @ `2925018d2f82832752c5c6599c2e2f0df0d84089`
- **Stan źródła:** The scoped December review includes the search release, protected delivery and user-confirmed Better Stack migration. Remaining wider task estimates keep their previous basis.
- **Testy i CI:** The main workflow built, scanned and attested both images and promoted the Ask AI release through the protected production environment. An earlier protected rollback restored the previous API and frontend.
- **Produkcja:** Public semantic search and Ask AI verified on 2026-12-13. One sampled HTTP 502 occurred during the rolling switch. December 22: production API and frontend both reported 936c9d9. Public Chromium verified search, the film page, navigation back to results, the credits and HTTP 404 on an unknown route.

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
| Readiness i preflight | Częściowe | Projekt movie rag ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Zarządzane wydanie i odzyskiwanie | Częściowe | Wdrożenie i powrót do poprzedniego wydania przeszły. Trzy pomiary gotowości przekroczyły limit czasu podczas przełączeń. |
| Koordynacja i retencja | Częściowe | Projekt movie rag ma część mechanizmów, ale nie spełnia jeszcze całej kontroli v2. |
| Obserwowalność | Częściowe | Właściciel przeniósł publiczny monitor /health do Better Stack i usunął UptimeRobot. W grudniu odczytano stan Up. Osobno pozostają maile incydentu i powrotu, alerty dostawcy i widoczność błędów kopii. |
| Tożsamość webowa | Gotowe | Audyt potwierdził pełną realizację kontroli „web-identity”. |
| Obsługa strony | Częściowe | Na produkcji Chromium potwierdził przykład wyszukiwania, pasujący fragment, link obsady i powrót do wyników. Kandydat przeszedł próby przy 320 i 1440 px, również z symulowaną awarią API. Pozostają próby produkcyjne na telefonie, klawiaturą i ze stanami błędów. |
| Prywatność i treść | Niezweryfikowane | Zbieranie danych, zapis w przeglądarce, usługi zewnętrzne, prawa do materiałów i publiczne deklaracje czekają na odbiór według v3. |

### Zadania pozostałe i bieżące

#### Utrzymać Search i Ask AI oraz odporność providera

**Implementacja · W toku · 85% · trudność 4/5 · 3–5 h**

Semantic search and Ask AI are public. The isolated browser preview passed live Turnstile and Groq with a streamed answer and linked film card. The protected production release verified search, film detail, Ask AI availability and invalid-token rejection. December 22: all four proposed search examples returned the featured film first in production. MovieRAG PR #8 covers poster-led examples, readable matching passages, browser history and cast links. Its local Chromium checks passed at 320 and 1440 px, with controlled API failures. After promotion, public Chromium verified the Jurassic Park example, matching passage, cast profile link and return to results.

#### Dodać testy obciążenia, anulowania i awarii

**Jakość · W toku · 70% · trudność 4/5 · 5–8 h**

Rate-limit tests exist. December 22: local browser fixtures verified Ask AI citations, cancellation closing the stream, and the busy-provider state. The candidate served HTTP 404 for an unknown route in local Nginx. Public-chain and sustained-load scenarios remain.

#### Wybrać licencję i udokumentować istniejącą ochronę repozytorium

**Jakość · Planowane · 0% · trudność 2/5 · 2–3 h**

December 22 GitHub readback: `main` requires a pull request and the Quality gate. The production environment requires a reviewer. The repository license choice and source attribution remain open.

#### Dokończyć atrybucję, backupy i runbook

**Dokumentacja · W toku · 55% · trudność 3/5 · 3–5 h**

Catalogue recovery passed with semantic search. Attribution and licensing documentation remain open.

#### Odebrać Turnstile Ask AI i rozdzielić budżety operacji

**Wdrożenie · W toku · 55% · trudność 4/5 · 4–7 h**

Ask AI verifies Turnstile hostname and action, persists single-use admissions, and shares the daily quota and concurrency limit across API processes. Provider failure and cooldown, replay, and cancellation passed tests. The public deployment rejected an invalid token. The broader v2 traffic control remains partial.

#### Odebrać rolling update z bramką zdrowia i odzyskiwanie w ustalonym zakresie

**Wdrożenie · W toku · 0% · trudność 5/5 · 6–10 h**

Protected production promotion and a rollback to the previous digests passed. Search passed after both operations. Three readiness probes timed out during the switches.

#### Dodać backupy, telemetry i alerty Groq

**Wdrożenie · W toku · 0% · trudność 4/5 · 3–5 h**

December 22: production /health returned HTTP 200 with database and model ready. The owner added the Better Stack monitor and removed the UptimeRobot monitor. The public Better Stack badge indicated Up. Incident and recovery email delivery for this monitor remains unverified. Catalogue recovery has passed separately. Provider alerts and backup-failure visibility still need acceptance.

#### Uporządkować śledzone pliki, historię i neutralne nazwy branchy

**Jakość · Planowane · 0% · trudność 3/5 · 2–4 h**

Planned by owner on 2026-10-17; no repository hygiene audit or cleanup performed. Inventory tracked/ignored/generated/sensitive files; preserve legitimate assets and work; prepare scoped removal/ignore rules, prevention checks and agent-free branch names. Review historical removal separately, with exact paths/refs, isolated rehearsal, SHA/release impact and explicit rewrite approval. Do not rename active branches or rewrite now. Standard and acceptance: https://github.com/SzczepanGrela/grela-dev-roadmap/blob/main/docs/repository-hygiene-standard.md . Initial 2–4 h covers discovery/routine cleanup planning and implementation only when assigned; rewrite/large remediation requires re-estimation.

### Decyzje architektoniczne

- Search i Ask AI używają osobnych polityk i SLA.
- Ask AI zachowuje Turnstile, quota, global concurrency i circuit breaker Groq.
- Projekt podlega profilowi standardu v2: vps-web.
- Cel migracji uaktualniony 6 września: digest GHCR w Coolify, routing Traefik/Tunnel i wspólna checklista; zachować bazy i custom routes. Zmiana celu nie jest nowym audytem źródła/produkcji.
- Doprecyzowanie 20 października: przerwy są dozwolone podczas przygotowania, pierwszego wdrożenia i migracji. Docelowy Coolify nadal wymaga rolling update z bramką zdrowia i backupów potrzebnych danych/konfiguracji/kluczy z proporcjonalnym sprawdzeniem odtworzenia. Bez liczbowego SLA, stałych replik i HA wielu hostów. Dla projektów stateless/statycznych/bez serwera stosować właściwy zakres hostingu i danych. Zachować dane, harmonogramy kopii i zabezpieczenia wdrożeń. To plan, nie nowy odbiór ani estymacja; docs/operating-standard.md obejmuje też przyszłe repozytoria.
- Cel, 25 października 2026 — Zachować historycznie opisaną integrację Turnstile Ask AI; sprawdzić obecną walidację serwera, host/action, odrzucenie replay, awarię dostawcy i odbiór publiczny. Zachować dzienne budżety kosztów, współbieżność i circuit breaker. To cel, nie nowa implementacja ani odczyt produkcji. Stosować docs/anti-bot-standard.md; odbiór funkcjonalny jest osobny od antybotowego.

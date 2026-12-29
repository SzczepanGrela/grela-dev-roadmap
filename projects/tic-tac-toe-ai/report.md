# Tic-Tac-Toe AI — status report / raport stanu

Audit date / data audytu: **2026-12-29**<br>
Estimated completion / szacowane ukończenie: **91%**<br>
Forecast / prognoza: **2026-10-08–2026-11-02**, 9–17 h, low confidence / pewność: low

> This report is synchronized from `project.json` and the versioned delivery-control catalog. / Raport jest synchronizowany z `project.json` i wersjonowanym katalogiem kontroli wdrożeniowych.

## English

### Purpose and current state

Browser game with 3×3, 5×5 and 9×9 boards, local and agent play, and streamed series. MCTS supports 5×5; the optional Jev provider remains disabled pending its final evaluation and activation decision. Training modules remain in the repository.

September 29 closes the documentation and scoped rolling-budget decision. TTT is a reusable delivery example with named exceptions; same-location edge isolation, hardening, monitoring and final Jev activation remain separate. Dates and scope are preserved; no full-server audit is implied. Other project audits retain their own dates. Planning-only update October 17: add repository-hygiene at 0% with provisional 2–4 h, excluding unestimated history rewrite. Previous audit/source dates and task completion retained; aggregate progress/effort recalculated for new scope. Calendar bounds are historical and not rescheduled for this unscheduled task; confidence low pending repository review. The December 29 reconciliation closes the previously verified September Jev activation task. The portfolio redesign remains owner-led; current monitoring evidence applies to availability.

### Audit evidence

- **Repozytorium:** `SzczepanGrela/tic-tac-toe-ai` @ `c031f55bfc42de1699dfac951353514d791f6605`
- **Source state:** Scoped September 29 release/operating-decision reconciliation and operator-supplied VPS runtime/backup metadata. Historical tests retain their dates. Scoped provider configuration readback passed; only Pages metadata needs access review; no full-host audit. October 20 phase clarification only: bootstrap downtime accepted; final rolling and required-data backups retained. No new source audit, acceptance or effort/calendar estimate.
- **Tests and CI:** Feature Quality and protected deployment run 36082090397 succeeded for 3188ef1. Main protection and production approval were accepted September 17. Dependency PRs #25/#4 are separately validated before promotion. PR #39 passed complete Quality 36443465139 and protected main release 36444253457. Final September 29 main run 36508939688 succeeded for c031f55 after PRs #37/#38; the earlier intermediate deployment was intentionally cancelled.
- **Production:** September 16–18: managed health, rejected candidate, public-smoke rollback, serialized releases and overlap capacity accepted. September 21: persistent Jev ledger, off-host backup and isolated paused restore/reconciliation accepted. September 25: responsive UI and NDJSON series released with Jev disabled. September 27: stream edge coverage and one-client block/recovery, TLS minimum 1.2 and latest scheduled backup metadata confirmed. Full VPS recovery, broader rate-limit behavior and current runtime readback remain separate. September 28 public stream timing, shared endpoint-budget recovery and paired public application-client isolation passed. Revision 15a57d7 from PR #39 passed protected release 36444253457; correlated public/server logs confirmed cooperative cancellation after the first game. A subsequent TTT-only edge burst also blocked Inventory export and recovered; paired sources reached different Cloudflare locations. A synchronized rolling test then completed all ten MCTS games, including games 9–10 after old-container SIGTERM, and delivered complete without error. Same-location distinct-IP isolation remains open. September 29 operator decision: accept process-local request buckets for one normal process and brief managed-rolling overlap. No shared counter installed. Revisit before permanent replicas, multiple workers, strict quotas or measured overload; Jev paid accounting remains durable and separate. September 29 operator readback confirms the healthy new digest, current application bind and selected runtime fields; backup freshness is recorded separately from older restore drills.

### v3 standard compliance

Profile: **VPS web application**. Statuses reflect only evidence available on the audit date.

[Web quality criteria and acceptance tests](../../docs/web-quality-standard.md).

| Control | Status | Evidence |
| --- | --- | --- |
| Repository governance | Partial | Protected main and operator-approved production accepted September 17; license and public docs maintained. Self-approval is allowed. October 17 target addition: repository hygiene and neutral branch naming remain unverified; existing findings retain their original dates. |
| Quality CI | Complete | Feature CI passed; dependency updates use a separate fresh PR gate. |
| Immutable release | Complete | CI qualifies and attests one image; protected deployment promotes its digest and verifies public revision. |
| Deployment access | Complete | Private Coolify API, production-scoped credentials and mapped OIDC identity accepted; old TTT repository secrets and host account retired. Token scope is the Coolify team. |
| Network, TLS and client identity | Complete | Dated identity/spoof/HTTPS checks and independent IPv4/IPv6 origin rejection passed; TLS minimum 1.2 verified September 27. This is not TLS inside the Docker network. |
| Abuse protection | Partial | Dated public checks cover application isolation, weighted exhaustion/recovery, incremental delivery, cooperative cancellation and shared TTT/Inventory edge block/recovery. Same-location distinct-IP edge isolation is still unverified. September 29 operator decision: accept process-local request buckets for one normal process and brief managed-rolling overlap. No shared counter installed. Revisit before permanent replicas, multiple workers, strict quotas or measured overload; Jev paid accounting remains durable and separate. Target, October 25: Plan Turnstile before paid Jev work, with server validation and negative/public acceptance. If one challenge authorizes a game or series, define and test a bounded server-side session grant; no unlimited clearance or challenge for each normal move/stream chunk. Preserve the durable paid budget, accepted local-counter overlap exception and dated release tests. Integration is not accepted by this planning update. |
| Runtime safety | Partial | Non-root, capability drop, init and CPU/RAM limits observed; parser exception and remaining effective controls documented. |
| Readiness and preflight | Complete | Image probe, managed candidate-health gate and rejected-candidate test accepted; stable preflight and full post-promotion smoke are separate. Optional provider failure does not fail local readiness. |
| Managed release and recovery | Complete | Managed rolling and automatic restoration of the previous attested digest after forced public revision failure passed September 16–17. A September 28 public MCTS series also completed across old-container SIGTERM. No claim of blue-green slots. October 20: downtime is allowed during migration/bootstrap; final managed release/recovery requirements remain. Existing status is not a new runtime acceptance. |
| Coordination and retention | Complete | Per-production serialization and two-container capacity acceptance passed September 17; app-scoped retention preserves rollback. September 29 operator decision: accept process-local request buckets for one normal process and brief managed-rolling overlap. No shared counter installed. Revisit before permanent replicas, multiple workers, strict quotas or measured overload; Jev paid accounting remains durable and separate. |
| Observability | Partial | Shared monitoring and Better Stack covered public uptime in December. Remaining technical diagnostics and alerts are tracked separately. |
| Web identity | Complete | The audit verified full implementation of web-identity. |
| Web experience | Unverified | Primary action, direct links, HTTP error handling and mobile and keyboard journeys are awaiting a v3 review. |
| Privacy and content | Unverified | Data collection and browser storage, third-party services, asset rights and public claims are awaiting a v3 review. |

### Remaining and active tasks

#### Ship and verify the current fixes

**Implementation · Done · 100% · difficulty 2/5 · 0–0 h**

September 18–25: configurable 3×3/5×5/9×9 play, MCTS 5×5, redesigned responsive game sheet and incremental NDJSON series released in PRs #21–24 and #34–35. Optional provider activation is separate.

#### Keep backend and browser coverage green

**Quality · Done · 100% · difficulty 2/5 · 0–0 h**

Feature release 3188ef1 passed in run 36082090397. Dependency PRs #25/#4 were updated, checked and merged September 27–28; runs 36360057813 and 36360447941 passed. Main run 36367310173 passed Python 3.12/3.13, training, browser, image/scan and release verification before production approval. PR #36 passed full Quality run 36374994035; 226 backend tests passed locally against the production runtime lock. PR #39 passed full Quality 36443465139 and main release 36444253457; 228 backend tests passed locally, including 13 delivery cases. September 29 PRs #37/#38 updated the Tailscale action, Typesafe SDK 0.7.1 and ONNX minimum; the runtime lock was reconciled. Final main Quality/protected release 36508939688 passed for c031f55, with 228 local backend tests and installed-lock checks. Intermediate release 36508345010 was deliberately cancelled to avoid an extra rollout.

#### Enable ruleset and production environment

**Quality · Done · 100% · difficulty 2/5 · 0–0 h**

September 17 acceptance: main requires Quality, production permits only main and requires operator approval. Sole-owner self-approval is allowed; this is not an independent second-person review.

#### Document the Coolify migration and known limitations

**Documentation · Done · 100% · difficulty 2/5 · 0–0 h**

September 29 closes the operational-reference reorganization: all portfolio projects have private evidence-based cards, current configuration and historical audits are separate, YAML/schema/link validation is automated, and the next-app guide records lessons and accepted exceptions. Selected VPS runtime and backup metadata were reread; unavailable Pages metadata and wider unverified controls remain explicit. This is not a full-host reaudit.

#### Verify edge controls and add Turnstile for paid Jev operations

**Delivery · In progress · 85% · difficulty 3/5 · 2–4 h**

September 27 edge coverage and single-client block/recovery passed. September 28 public MCTS games arrived at 1.59/3.34/4.42 seconds; weighted batch/stream application rejection and recovery passed. PR #36 adds local independent-client/proxy-trust, queue and real-HTTP disconnect coverage. The paired public test recorded 45 application 429s from one source while all ten ten-game requests from another succeeded. PR #39 adds stream/work correlation. The September 28 public disconnect after game 1 stopped game 2; no games 3–10 started, confirmed by the operator's server logs. A TTT-only edge burst also blocked Inventory export, followed by recovery. Three VPS block cycles coincided with 35 unblocked validation responses from the observer, but the sources reached different Cloudflare locations. A synchronized same-image rolling test then delivered all ten MCTS games and complete, with games 9–10 finishing after old-container SIGTERM. Same-location distinct-IP isolation remains open. Rolling request-budget consistency has the September 29 accepted exception, separately from durable Jev accounting. Target, October 25, 2026: Plan Turnstile before paid Jev work, with server validation and negative/public acceptance. If one challenge authorizes a game or series, define and test a bounded server-side session grant; no unlimited clearance or challenge for each normal move/stream chunk. Preserve the durable paid budget, accepted local-counter overlap exception and dated release tests. Integration is not accepted by this planning update. See docs/anti-bot-standard.md. Existing effort/progress estimates are historical; no re-estimation or implementation credit in this update.

#### Build once in CI and deploy a GHCR digest

**Delivery · Done · 100% · difficulty 4/5 · 0–0 h**

Accepted CI build/scan/attestation → protected production → Coolify exact-digest promotion. Feature release 3188ef1 passed in run 36082090397; later dependency releases keep the same contract.

#### Accept managed rolling and its request-budget boundary

**Delivery · Done · 100% · difficulty 4/5 · 0–0 h**

September 16–17: candidate health, failed-smoke rollback, serialization and overlap capacity passed. September 28: public ten-game MCTS series completed across old-container SIGTERM; a separate local test established independent buckets and reset on replacement. September 29 operator decision: accept process-local request buckets for one normal process and brief managed-rolling overlap. No shared counter installed. Revisit before permanent replicas, multiple workers, strict quotas or measured overload; Jev paid accounting remains durable and separate. Stable task ID is retained for traceability; this is managed rolling, not blue-green slots or Redis delivery.

#### Add 429, latency and deployment metrics

**Delivery · In progress · 0% · difficulty 3/5 · 3–5 h**

The shared Grafana and Prometheus dashboard and independent Better Stack monitor cover the public demo. Technical metrics and alerts for rate rejection, saturation, release and backup failure retain their scope.

#### Automate promotion of the CI-tested digest

**Delivery · Done · 100% · difficulty 3/5 · 0–0 h**

September 17 accepted protected automatic digest promotion through private Coolify API, OIDC environment mapping and reusable-workflow secret forwarding. Later feature releases passed; no SSH launcher is used for deployment.

#### Verify runtime settings and resolve parser exceptions

**Delivery · In progress · 50% · difficulty 3/5 · 2–4 h**

September 11 operator readback confirms non-root, cap-drop ALL, init, CPU/RAM limits and local log rotation. PID/no-new-privileges/read-only/tmpfs exceptions remain; this dated evidence is not a new full runtime audit. September 29 selected operator readback reconfirms one CPU/512 MiB, writable rootfs and null PID/security-option fields; earlier cap-drop/init/process evidence retains its date.

#### Finish Jev evaluation and decide activation

**Implementation · Done · 100% · difficulty 3/5 · 0–0 h**

September 29 final K=9 results, public experimental activation and sampled human play, an incremental series and replay passed. Accounting persisted across the redeploy. See https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/44. This acceptance applies to the bounded September checks.

#### Clean tracked files and review history and neutral branch names

**Quality · Planned · 0% · difficulty 3/5 · 2–4 h**

Planned by owner on 2026-10-17; no repository hygiene audit or cleanup performed. Inventory tracked/ignored/generated/sensitive files; preserve legitimate assets and work; prepare scoped removal/ignore rules, prevention checks and agent-free branch names. Review historical removal separately, with exact paths/refs, isolated rehearsal, SHA/release impact and explicit rewrite approval. Do not rename active branches or rewrite now. Standard and acceptance: https://github.com/SzczepanGrela/grela-dev-roadmap/blob/main/docs/repository-hygiene-standard.md . Initial 2–4 h covers discovery/routine cleanup planning and implementation only when assigned; rewrite/large remediation requires re-estimation.

### Architecture decisions

- Moves use a 30/min token bucket with burst 10; series consume tokens by requested game count.
- The project follows the v2 standard profile: vps-web.
- Use one tested GHCR digest and protected Coolify managed rolling promotion with public smoke and rollback. Preserve the current Jev ledger when rolling back image bytes.
- Temporarily omit no-new-privileges from Custom Docker Options due to the reproduced 4.3.14 parser issue; verify effective settings and revisit via reviewed Compose or upgrade.
- September 29 operator decision: accept process-local request buckets for one normal process and brief managed-rolling overlap. No shared counter installed. Revisit before permanent replicas, multiple workers, strict quotas or measured overload; Jev paid accounting remains durable and separate.
- October 20 clarification: downtime is accepted during preparation, initial deployment and migration. Final Coolify operation still requires health-gated rolling updates and backups of necessary durable data/configuration/keys with proportionate recovery verification. No numeric uptime SLA, permanent replicas or multi-host HA. Stateless/static/non-server projects use their applicable hosting and data scope. Existing data, backup schedules and release guards remain. This is planning, not new runtime acceptance or re-estimation; docs/operating-standard.md applies to future repositories too.
- Target, October 25, 2026 — Plan Turnstile before paid Jev work, with server validation and negative/public acceptance. If one challenge authorizes a game or series, define and test a bounded server-side session grant; no unlimited clearance or challenge for each normal move/stream chunk. Preserve the durable paid budget, accepted local-counter overlap exception and dated release tests. Integration is not accepted by this planning update. Apply docs/anti-bot-standard.md; functional smoke is separate from anti-bot acceptance.

## Polski

### Cel i aktualny stan

Gra przeglądarkowa z planszami 3×3, 5×5 i 9×9, grą lokalną i agentami oraz przyrostowymi seriami. MCTS obsługuje 5×5; opcjonalny Jev pozostaje wyłączony do zakończenia oceny i decyzji o aktywacji. Moduły treningowe pozostają w repozytorium.

29 września domknięto porządkowanie dokumentacji i decyzję o limitach podczas rolling update. TTT jest wzorcem wdrożenia z jawnymi wyjątkami; izolacja edge w jednym centrum, hardening, monitoring i końcowa aktywacja Jev pozostają osobno. Zachowano daty i zakres dowodów; nie wykonano pełnego audytu serwera. Pozostałe projekty zachowują własne daty audytu. Aktualizacja wyłącznie planu 17 października: repository-hygiene 0%, wstępnie 2–4 h, bez jeszcze niewycenionego rewrite. Daty audytu/źródła i ukończenie wcześniejszych zadań zachowane; sumy postępu/pracy przeliczone dla nowego zakresu. Daty kalendarzowe pozostają historyczne, bez wyznaczenia terminu nowego zadania; niska pewność do przeglądu repo. Przegląd z 29 grudnia zamyka potwierdzoną we wrześniu aktywację Jev. Redesign do portfolio prowadzi właściciel. Aktualne dowody dotyczą monitorowania dostępności.

### Dowody audytu

- **Repozytorium:** `SzczepanGrela/tic-tac-toe-ai` @ `c031f55bfc42de1699dfac951353514d791f6605`
- **Stan źródła:** Scoped September 29 release/operating-decision reconciliation and operator-supplied VPS runtime/backup metadata. Historical tests retain their dates. Scoped provider configuration readback passed; only Pages metadata needs access review; no full-host audit. October 20 phase clarification only: bootstrap downtime accepted; final rolling and required-data backups retained. No new source audit, acceptance or effort/calendar estimate.
- **Testy i CI:** Feature Quality and protected deployment run 36082090397 succeeded for 3188ef1. Main protection and production approval were accepted September 17. Dependency PRs #25/#4 are separately validated before promotion. PR #39 passed complete Quality 36443465139 and protected main release 36444253457. Final September 29 main run 36508939688 succeeded for c031f55 after PRs #37/#38; the earlier intermediate deployment was intentionally cancelled.
- **Produkcja:** September 16–18: managed health, rejected candidate, public-smoke rollback, serialized releases and overlap capacity accepted. September 21: persistent Jev ledger, off-host backup and isolated paused restore/reconciliation accepted. September 25: responsive UI and NDJSON series released with Jev disabled. September 27: stream edge coverage and one-client block/recovery, TLS minimum 1.2 and latest scheduled backup metadata confirmed. Full VPS recovery, broader rate-limit behavior and current runtime readback remain separate. September 28 public stream timing, shared endpoint-budget recovery and paired public application-client isolation passed. Revision 15a57d7 from PR #39 passed protected release 36444253457; correlated public/server logs confirmed cooperative cancellation after the first game. A subsequent TTT-only edge burst also blocked Inventory export and recovered; paired sources reached different Cloudflare locations. A synchronized rolling test then completed all ten MCTS games, including games 9–10 after old-container SIGTERM, and delivered complete without error. Same-location distinct-IP isolation remains open. September 29 operator decision: accept process-local request buckets for one normal process and brief managed-rolling overlap. No shared counter installed. Revisit before permanent replicas, multiple workers, strict quotas or measured overload; Jev paid accounting remains durable and separate. September 29 operator readback confirms the healthy new digest, current application bind and selected runtime fields; backup freshness is recorded separately from older restore drills.

### Zgodność ze standardem v3

Profil: **Aplikacja webowa na VPS**. Statusy odzwierciedlają wyłącznie dowody dostępne w dniu audytu.

[Kryteria i testy odbioru strony](../../docs/web-quality-standard.md).

| Kontrola | Status | Dowód |
| --- | --- | --- |
| Zarządzanie repozytorium | Częściowe | Chroniony main i zatwierdzane przez operatora production odebrane 17 września; licencja i dokumentacja utrzymywane. Self-approval dozwolone. Cel dopisany 17 października: porządki repo i neutralne nazwy branchy niezweryfikowane; wcześniejsze ustalenia zachowują własne daty. |
| Quality CI | Gotowe | CI wydania funkcjonalnego przeszło; zależności podlegają osobnej bieżącej walidacji PR. |
| Niezmienne wydanie | Gotowe | CI kwalifikuje i atestuje jeden obraz; chroniony deploy promuje jego digest i sprawdza publiczną rewizję. |
| Dostęp wdrożeniowy | Gotowe | Odebrane prywatne API Coolify, sekrety production i tożsamość OIDC; stare sekrety repo oraz konto hosta TTT wycofane. Token ma zakres zespołu Coolify. |
| Sieć, TLS i tożsamość klienta | Gotowe | Datowane testy IP/spoof/HTTPS i niezależnego odrzucenia originu IPv4/IPv6 przeszły; minimum TLS 1.2 sprawdzono 27 września. Nie oznacza to TLS wewnątrz sieci Docker. |
| Ochrona przed nadużyciami | Częściowe | Datowane testy publiczne obejmują izolację klientów aplikacji, ważone limity i odnowienie, przyrostowe wyniki, zatrzymanie obliczeń i wspólną blokadę/odnowienie edge TTT/Inventory. Izolacja różnych IP w jednym centrum edge pozostaje niepotwierdzona. Decyzja operatora z 29 września: akceptujemy lokalne liczniki żądań dla jednego procesu i krótkiego overlap podczas rolling update. Nie wdrożono wspólnego licznika. Wrócić do decyzji przed stałymi replikami, wieloma workerami, ścisłymi kwotami lub przy przeciążeniu; trwały budżet płatnego Jev pozostaje osobny. Cel, 25 października: Zaplanować Turnstile przed płatną pracą Jev, z walidacją serwera i odbiorem negatywnym/publicznym. Jeśli jedno wyzwanie upoważnia do gry/serii, określić i sprawdzić ograniczone uprawnienie sesji po stronie serwera; bez nieograniczonego zwolnienia i wyzwania na każdy zwykły ruch/fragment strumienia. Zachować trwały budżet kosztów, wyjątek lokalnych liczników podczas overlap i datowane testy wydań. Ta aktualizacja planu nie odbiera integracji. |
| Bezpieczeństwo runtime | Częściowe | Potwierdzone non-root, cap-drop, init i CPU/RAM; zapisano wyjątek parsera i brakujące odczyty. |
| Readiness i preflight | Gotowe | Probe obrazu, bramka zdrowia kandydata i test odrzucenia odebrane; stabilny preflight oddzielono od pełnego smoke po promocji. Awaria opcjonalnego dostawcy nie wyłącza gotowości lokalnej gry. |
| Zarządzane wydanie i odzyskiwanie | Gotowe | Zarządzany rolling i przywrócenie poprzedniego atestowanego digestu po wymuszonym błędzie publicznej rewizji przeszły 16–17 września. 28 września publiczna seria MCTS zakończyła się również po SIGTERM starego kontenera. Nie deklarujemy slotów blue-green. 20 października: przerwa dozwolona na migrację/bootstrap; docelowe wymagania wdrożeń/odzyskiwania pozostają. Status nie oznacza nowego odbioru runtime. |
| Koordynacja i retencja | Gotowe | Serializacja production i odbiór pojemności dla dwóch kontenerów przeszły 17 września; retencja aplikacji zachowuje rollback. Decyzja operatora z 29 września: akceptujemy lokalne liczniki żądań dla jednego procesu i krótkiego overlap podczas rolling update. Nie wdrożono wspólnego licznika. Wrócić do decyzji przed stałymi replikami, wieloma workerami, ścisłymi kwotami lub przy przeciążeniu; trwały budżet płatnego Jev pozostaje osobny. |
| Obserwowalność | Częściowe | W grudniu wspólny monitoring i Better Stack obejmowały dostępność publiczną. Pozostałe metryki i alerty techniczne są osobno zaplanowane. |
| Tożsamość webowa | Gotowe | Audyt potwierdził pełną realizację kontroli „web-identity”. |
| Obsługa strony | Niezweryfikowane | Główna akcja, bezpośrednie linki, błędy HTTP i ścieżki mobilne oraz klawiaturowe czekają na odbiór według v3. |
| Prywatność i treść | Niezweryfikowane | Zbieranie danych, zapis w przeglądarce, usługi zewnętrzne, prawa do materiałów i publiczne deklaracje czekają na odbiór według v3. |

### Zadania pozostałe i bieżące

#### Wypchnąć i zweryfikować bieżące poprawki

**Implementacja · Gotowe · 100% · trudność 2/5 · 0–0 h**

September 18–25: configurable 3×3/5×5/9×9 play, MCTS 5×5, redesigned responsive game sheet and incremental NDJSON series released in PRs #21–24 and #34–35. Optional provider activation is separate.

#### Utrzymać pełne testy backendu i przeglądarki

**Jakość · Gotowe · 100% · trudność 2/5 · 0–0 h**

Feature release 3188ef1 passed in run 36082090397. Dependency PRs #25/#4 were updated, checked and merged September 27–28; runs 36360057813 and 36360447941 passed. Main run 36367310173 passed Python 3.12/3.13, training, browser, image/scan and release verification before production approval. PR #36 passed full Quality run 36374994035; 226 backend tests passed locally against the production runtime lock. PR #39 passed full Quality 36443465139 and main release 36444253457; 228 backend tests passed locally, including 13 delivery cases. September 29 PRs #37/#38 updated the Tailscale action, Typesafe SDK 0.7.1 and ONNX minimum; the runtime lock was reconciled. Final main Quality/protected release 36508939688 passed for c031f55, with 228 local backend tests and installed-lock checks. Intermediate release 36508345010 was deliberately cancelled to avoid an extra rollout.

#### Włączyć ruleset i środowisko production

**Jakość · Gotowe · 100% · trudność 2/5 · 0–0 h**

September 17 acceptance: main requires Quality, production permits only main and requires operator approval. Sole-owner self-approval is allowed; this is not an independent second-person review.

#### Udokumentować migrację Coolify i znane ograniczenia

**Dokumentacja · Gotowe · 100% · trudność 2/5 · 0–0 h**

September 29 closes the operational-reference reorganization: all portfolio projects have private evidence-based cards, current configuration and historical audits are separate, YAML/schema/link validation is automated, and the next-app guide records lessons and accepted exceptions. Selected VPS runtime and backup metadata were reread; unavailable Pages metadata and wider unverified controls remain explicit. This is not a full-host reaudit.

#### Odebrać ochronę edge i dodać Turnstile płatnych operacji Jev

**Wdrożenie · W toku · 85% · trudność 3/5 · 2–4 h**

September 27 edge coverage and single-client block/recovery passed. September 28 public MCTS games arrived at 1.59/3.34/4.42 seconds; weighted batch/stream application rejection and recovery passed. PR #36 adds local independent-client/proxy-trust, queue and real-HTTP disconnect coverage. The paired public test recorded 45 application 429s from one source while all ten ten-game requests from another succeeded. PR #39 adds stream/work correlation. The September 28 public disconnect after game 1 stopped game 2; no games 3–10 started, confirmed by the operator's server logs. A TTT-only edge burst also blocked Inventory export, followed by recovery. Three VPS block cycles coincided with 35 unblocked validation responses from the observer, but the sources reached different Cloudflare locations. A synchronized same-image rolling test then delivered all ten MCTS games and complete, with games 9–10 finishing after old-container SIGTERM. Same-location distinct-IP isolation remains open. Rolling request-budget consistency has the September 29 accepted exception, separately from durable Jev accounting. Target, October 25, 2026: Plan Turnstile before paid Jev work, with server validation and negative/public acceptance. If one challenge authorizes a game or series, define and test a bounded server-side session grant; no unlimited clearance or challenge for each normal move/stream chunk. Preserve the durable paid budget, accepted local-counter overlap exception and dated release tests. Integration is not accepted by this planning update. See docs/anti-bot-standard.md. Existing effort/progress estimates are historical; no re-estimation or implementation credit in this update.

#### Budować raz w CI i wdrażać digest GHCR

**Wdrożenie · Gotowe · 100% · trudność 4/5 · 0–0 h**

Accepted CI build/scan/attestation → protected production → Coolify exact-digest promotion. Feature release 3188ef1 passed in run 36082090397; later dependency releases keep the same contract.

#### Odebrać rolling update i określić granice limitów

**Wdrożenie · Gotowe · 100% · trudność 4/5 · 0–0 h**

September 16–17: candidate health, failed-smoke rollback, serialization and overlap capacity passed. September 28: public ten-game MCTS series completed across old-container SIGTERM; a separate local test established independent buckets and reset on replacement. September 29 operator decision: accept process-local request buckets for one normal process and brief managed-rolling overlap. No shared counter installed. Revisit before permanent replicas, multiple workers, strict quotas or measured overload; Jev paid accounting remains durable and separate. Stable task ID is retained for traceability; this is managed rolling, not blue-green slots or Redis delivery.

#### Dodać metryki 429, opóźnień i wdrożeń

**Wdrożenie · W toku · 0% · trudność 3/5 · 3–5 h**

The shared Grafana and Prometheus dashboard and independent Better Stack monitor cover the public demo. Technical metrics and alerts for rate rejection, saturation, release and backup failure retain their scope.

#### Zautomatyzować promocję digestu sprawdzonego w CI

**Wdrożenie · Gotowe · 100% · trudność 3/5 · 0–0 h**

September 17 accepted protected automatic digest promotion through private Coolify API, OIDC environment mapping and reusable-workflow secret forwarding. Later feature releases passed; no SSH launcher is used for deployment.

#### Zweryfikować runtime i rozwiązać wyjątki parsera

**Wdrożenie · W toku · 50% · trudność 3/5 · 2–4 h**

September 11 operator readback confirms non-root, cap-drop ALL, init, CPU/RAM limits and local log rotation. PID/no-new-privileges/read-only/tmpfs exceptions remain; this dated evidence is not a new full runtime audit. September 29 selected operator readback reconfirms one CPU/512 MiB, writable rootfs and null PID/security-option fields; earlier cap-drop/init/process evidence retains its date.

#### Zakończyć ocenę Jev i zdecydować o aktywacji

**Implementacja · Gotowe · 100% · trudność 3/5 · 0–0 h**

September 29 final K=9 results, public experimental activation and sampled human play, an incremental series and replay passed. Accounting persisted across the redeploy. See https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/44. This acceptance applies to the bounded September checks.

#### Uporządkować śledzone pliki, historię i neutralne nazwy branchy

**Jakość · Planowane · 0% · trudność 3/5 · 2–4 h**

Planned by owner on 2026-10-17; no repository hygiene audit or cleanup performed. Inventory tracked/ignored/generated/sensitive files; preserve legitimate assets and work; prepare scoped removal/ignore rules, prevention checks and agent-free branch names. Review historical removal separately, with exact paths/refs, isolated rehearsal, SHA/release impact and explicit rewrite approval. Do not rename active branches or rewrite now. Standard and acceptance: https://github.com/SzczepanGrela/grela-dev-roadmap/blob/main/docs/repository-hygiene-standard.md . Initial 2–4 h covers discovery/routine cleanup planning and implementation only when assigned; rewrite/large remediation requires re-estimation.

### Decyzje architektoniczne

- Ruchy używają token bucket 30/min z burstem 10; serie zużywają tokeny według liczby gier.
- Projekt podlega profilowi standardu v2: vps-web.
- Używać jednego testowanego digestu GHCR i chronionej promocji rolling Coolify z publicznym smoke i rollbackiem. Cofnięcie obrazu zachowuje aktualny licznik Jev.
- Czasowo pominąć no-new-privileges w Custom Docker Options z powodu odtworzonego błędu 4.3.14; sprawdzić efektywne ustawienia i wrócić do rozwiązania przez Compose lub aktualizację.
- Decyzja operatora z 29 września: akceptujemy lokalne liczniki żądań dla jednego procesu i krótkiego overlap podczas rolling update. Nie wdrożono wspólnego licznika. Wrócić do decyzji przed stałymi replikami, wieloma workerami, ścisłymi kwotami lub przy przeciążeniu; trwały budżet płatnego Jev pozostaje osobny.
- Doprecyzowanie 20 października: przerwy są dozwolone podczas przygotowania, pierwszego wdrożenia i migracji. Docelowy Coolify nadal wymaga rolling update z bramką zdrowia i backupów potrzebnych danych/konfiguracji/kluczy z proporcjonalnym sprawdzeniem odtworzenia. Bez liczbowego SLA, stałych replik i HA wielu hostów. Dla projektów stateless/statycznych/bez serwera stosować właściwy zakres hostingu i danych. Zachować dane, harmonogramy kopii i zabezpieczenia wdrożeń. To plan, nie nowy odbiór ani estymacja; docs/operating-standard.md obejmuje też przyszłe repozytoria.
- Cel, 25 października 2026 — Zaplanować Turnstile przed płatną pracą Jev, z walidacją serwera i odbiorem negatywnym/publicznym. Jeśli jedno wyzwanie upoważnia do gry/serii, określić i sprawdzić ograniczone uprawnienie sesji po stronie serwera; bez nieograniczonego zwolnienia i wyzwania na każdy zwykły ruch/fragment strumienia. Zachować trwały budżet kosztów, wyjątek lokalnych liczników podczas overlap i datowane testy wydań. Ta aktualizacja planu nie odbiera integracji. Stosować docs/anti-bot-standard.md; odbiór funkcjonalny jest osobny od antybotowego.

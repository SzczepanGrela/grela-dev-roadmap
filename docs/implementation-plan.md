# Plan portfolio i standardu wdrożeń grela.dev (wersja 21, polityka 2026-10-20)

**Doprecyzowanie właściciela, 2026-10-20:** [standard utrzymania](operating-standard.md): przerwy są akceptowalne podczas przygotowania i migracji. Docelowy Coolify obejmuje rolling update i backupy potrzebnych danych/kluczy/konfiguracji z proporcjonalnym odbiorem. Pierwsze uruchomienie nie oznacza pełnego domknięcia. Bez liczbowego SLA i HA; dalsze backupy/restore legacy NetFilmxa nie wracają do planu. Starsze datowane wyniki zachowują swój zakres.

> [!NOTE]
> Ten dokument jest długoterminową mapą prac portfolio i publicznym opisem standardu wdrożeń. Kolejność projektów niżej jest katalogiem, nie kolejką zmian na VPS. Stan pojedynczego projektu ma datę w jego `projects/<slug>/report.md`; starszego raportu nie należy traktować jako bieżącego odczytu produkcji.

> [!IMPORTANT]
> Publiczny plan portfolio jest tutaj. **Bieżąca checklista wykonawcza infrastruktury, jej statusy, zależności i zagnieżdżone kroki** są w prywatnym `grela-dev-infrastructure/docs/current-priorities.md`. Szczegółowe raporty projektów są w `projects/<slug>/`. Stosuj [standard limitowania ruchu](rate-limiting-standard.md), [standard jakości stron](web-quality-standard.md) i [katalog kontroli v3](../standards/delivery-controls.json).

## Stan wdrożeń i najbliższa kolejka

**Kolejka publikacji portfolio, 29 grudnia 2026.** Publiczne adresy pięciu
dem i publicznej roadmapy odpowiedziały kodem 200. Każdy projekt zachowuje
własny zakres odbioru. Pojedynczy odczyt HTTP potwierdza dostępność w chwili próby.

| Projekt | Odbiór i następny krok |
| --- | --- |
| [Inventory](../projects/inventory-generator/report.md) | 100% w obecnym zakresie. Eksport, informacja o prywatności, limity, retencja logów i monitoring odebrane. 30 grudnia przygotowano [opis projektu z przykładowym spisem](https://github.com/SzczepanGrela/inventory-generator/blob/main/docs/case-study.md#polski) po polsku i angielsku. Do ustalenia pozostaje miejsce Inventory w pierwszym wydaniu portfolio. |
| [Smakosz](../projects/smakosz-web-app/report.md) | Demo produkcyjne po polishu. Zaktualizowana prywatność z kontaktem oraz zasadami przechowywania danych potwierdzona na produkcji. Szersze prace repozytorium i utrzymania zachowują swój zakres. |
| [MovieRAG](../projects/movie-rag/report.md) | Demo odebrane w zakresie wyszukiwania, obsługi telefonu i klawiatury, prywatności i źródeł. Better Stack ma aktywny monitor i badge v1 w README. 30 grudnia [izolowany test wydania](https://github.com/SzczepanGrela/movie-rag/pull/10) objął równoległe wyszukiwanie, anulowanie Ask AI, awarie dostawcy i restart bazy. [Przegląd repozytorium](https://github.com/SzczepanGrela/movie-rag/pull/11) objął pliki, historię, reguły CI i informacje o licencjach. Po [wdrożeniu c817d70](https://github.com/SzczepanGrela/movie-rag/actions/runs/52835565707) potwierdzono wyszukiwanie i [odnośniki do licencji](https://movierag.grela.dev/about#terms). Po [wdrożeniu ae9a7ea](https://github.com/SzczepanGrela/movie-rag/actions/runs/52842219642) działają osobne sondy strony, wyszukiwarki i Ask AI. 31 grudnia potwierdzono dziewięć godzin poprawnych pomiarów. Lokalny odbiornik SMTP potwierdził alarmy i ich ustąpienie. Po [wdrożeniu a0ed335](https://github.com/SzczepanGrela/movie-rag/actions/runs/52925159385) potwierdzono osobne limity wyszukiwania i Ask AI. Po HTTP 429 serwer ponownie przyjmował żądania po czasie podanym w Retry-After. W izolacji potwierdzono zwolnienie miejsca po anulowaniu odpowiedzi. Sprawdzono pochodzenie dziesięciu par obrazów API i frontendu oraz dostępność poprzedniego wydania. Pozostają próba anulowania na stronie, test dwóch klientów, sprawdzenie reguł Cloudflare, odbiór wiadomości z Grafany i Better Stack, decyzja o wycofaniu starszych obrazów i wybór licencji kodu. |
| [NetFilmx](../projects/netfilmx-movie-catalog/report.md) | Katalog dziewięciu filmów i zwykłe odtwarzanie odebrane. Poprawione napisy Sintel są na produkcji. Otwarte są próba na fizycznym telefonie i potwierdzenie monitora. CI opublikowało obraz 9269859. Przed zmianą wersji i próbą powrotu do 41ec63e poprawić logowanie runnera produkcyjnego. |
| [Tic-Tac-Toe](../projects/tic-tac-toe-ai/report.md) | Publiczne demo działa. Redesign prowadzi właściciel, a odbiór po redesignie pozostaje osobny. |
| [`grela.dev`](../projects/grela-dev/report.md) | Otwarty [PR #3](https://github.com/SzczepanGrela/grela-dev/pull/3) z zielonym CI prezentuje MovieRAG, NetFilmx i Smakosza. Ustalić pierwszą listę projektów, przejść case studies i przyciski demo na telefonie oraz desktopie, potem odebrać artefakt i opublikować stronę. CV i aktualizacja profili zawodowych po publikacji. |

**Jedna lista dostępności.** Better Stack obejmuje już Smakosza, Tic-Tac-Toe,
Inventory i MovieRAG według odbiorów. Potwierdzić monitor NetFilmx i publicznej
roadmapy oraz dodać `grela.dev` po publikacji. W README publicznych dem dodać
dynamiczny **badge Better Stack v1** po potwierdzeniu właściwego monitora.
Zadanie pozostaje otwarte dla repozytoriów bez zweryfikowanego badge'a.

### Wcześniejsze checkpointy

Poniższe wyniki i kolejki opisują stan w podanych datach. Bieżące odbiory
i pozostałe działania są zebrane w tabeli powyżej i w kartach projektów.

**Aktualna kolejka, 29 października:** [wydana poprawka SDK i oczekujący test człowieka](2026-10-29-netfilmx-cutover-followup.md).
Kwalifikowany main 9f67ed88/17a0fcea jest wdrożony i healthy; Invisible, prywatny R2,
Worker i mount klucza RO potwierdzone. CI PR #4/main przeszły; wcześniejsze błędy
pozostają historią. Pozytywny test dostawcy/człowieka w Firefox nadal oczekuje.
Następnie ważny grant/cache/limity, rzeczywisty caller CI, rolling/rollback oraz
backupy nowego stanu. Admin odłożony, automatyczne wydania i uploads/transkodowanie
false. Stosować [standard komponentów](release-components-standard.md).
[Przygotowanie z 27 października](2026-10-27-netfilmx-protection-preparation.md) jest historyczne.

**Poprzedni checkpoint, 26 października:** NetFilmx przeszedł pierwszy publiczny start
na main a5a0d90 i [ograniczony odbiór z 24 października](2026-10-24-netfilmx-first-launch.md).
Następny etap `route-protection`: [anonimowe oglądanie i ochrona mediów](2026-10-26-netfilmx-playback-protection.md).
Wycofanie publicznej rejestracji/walleta, zachowany admin, Turnstile wydawania
dostępu do filmu i prywatny R2 za Workerem. Workers Free; bez alertów kosztowych
i odcięcia budżetowego. Publiczny smoke nie potwierdza ochrony botowej. Wycofano dalsze
backupy/restore/off-host legacy. Docelowy rolling, zgodny rollback i backupy nowego
wdrożenia pozostają otwarte. Dalej MovieRAG i Smakosz według tej samej zasady.
Inventory zakończyło swój odbiór; nie powtarzać dawnych prób. Poniższe starsze
chronologie zachowują daty i nie wznawiają zastąpionych zadań.

Przegląd 2026-10-03 dodaje źródła/CI Inventory, przygotowany draft NetFilmx i podział sesji. Dowody VPS/backupów z 29 września i testy TTT zachowują własne daty. Nie jest nowym audytem całego VPS. Prywatna checklista zachowuje dokładne ID, zależności, adresy i dowody operatora; poniżej znajdują się pakiety prac.

| Pakiet | Co jest zrobione | Co pozostało | Zależność |
| --- | --- | --- | --- |
| Baza Coolify (`C01–C06`, `C08`) | Prywatny panel, Tunnel/Traefik; TTT i Inventory mają chronioną promocję testowanego digestu. Inventory ma własny kontrakt/atestację i zielony deploy 37091518872 na .NET 10. | Odbiór aplikacyjnych poprawek i live failure/rollback/capacity Inventory oraz pozostałe ustawienia platformy. | Zachować architekturę i daty rzeczywistych odczytów. |
| Przejście starych tras (`N01.1`, `N02`) | NPM pozostaje zatrzymany; synchronizator i stare reguły CIDR wycofano. Testy originu IPv4/IPv6 przeszły 15–16 września. | Sprawdzić trwałość wycofania po najbliższym naturalnym restarcie; nie restartować tylko dla testu. | Dalsza przerwa domen legacy jest zaakceptowana. |
| Wydanie TTT (`D01`, `D02.2`, `D03.1`) | Bramka zdrowia, odrzucenie wadliwego kandydata, failed-smoke rollback, serializacja i pomiar overlap przeszły 16–17 września. Kolejne wydania korzystają z tego procesu. 28 września publiczna seria MCTS dokończyła gry 9–10 po SIGTERM starego kontenera i dostarczyła komplet wyników. | Lokalny test potwierdził niezależne budżety i reset po wymianie. 29 września zaakceptowano ten wyjątek dla jednego procesu i krótkiego rolling overlap; wrócić do niego przed stałymi replikami lub ścisłymi kwotami. Inventory ma odrębny odbiór. | Nie powtarzać zakończonych testów jako stałego środowiska canary. |
| Funkcje TTT (`G01–G07`, `J01`) | Plansze 3×3/5×5/9×9, MCTS 5×5, odnowiony responsywny interfejs, przyrostowe serie NDJSON. Jev ma trwały licznik, backup/restore, ukończone próbki do K=9 i eksperymentalne publiczne włączenie 29 września. | Rozszerzanie wytrenowanych modeli pozostaje odroczone; monitoring i wyjątki platformy są osobne. | Zachować licznik/budżet; zwykłe CI nie wykonuje płatnych testów. |
| Edge i limity aplikacji (`D04`, `P06.1a`) | Reguła obejmuje `/api/matches/stream`; pojedynczy klient przeszedł edge 200/429/recovery. 28 września przeszły izolacja dwóch publicznych klientów aplikacji, jej budżet/recovery, przyrostowe dostarczanie streamu i anulowanie pracy potwierdzone logami VPS. Wspólna blokada TTT/Inventory i recovery również przeszły; równoległe źródła CDG/WAW zachowały niezależność. Minimum TLS 1.2 potwierdzone dla obu stref 27 września. | Różne IP w jednym centrum Cloudflare; origin TLS/ACME i przypięcie proxy osobno. TTT ma jawny wyjątek lokalnych budżetów podczas krótkiego overlap. | Odbiór limitera aplikacji nie zamyka całego D04. |
| Dane i kopie (`B01–B08`, `P02`) | Wcześniejsze kopie i próby zachowują datowane wyniki. | B02/B03/B08 i właściwy zakres P02 pozostają zadaniami docelowych backupów. Odroczone odzyskiwanie całej platformy pozostaje odroczone. | Nie wymagają kolejnego backupu legacy przed bootstrapem; są częścią domknięcia nowego wdrożenia. Timerów i plików nie zmieniono. |
| Migracje (`M01 → M02 → M03`) | NetFilmx: pierwszy publiczny start odebrany 24 października na a5a0d90; wcześniejszy HLS zachowuje zakres dowodów. | Ochrona anonimowego odtwarzania i zachowanego admina według planu z 26 października; potem finalne utrzymanie oraz MovieRAG/Smakosz. | Przerwy dozwolone na migrację; docelowy rolling i backupy nowego stanu pozostają do odbioru. Uploads/worker false; wdrożenie po gotowym kandydacie i przeglądzie. |
| Domknięcie (`N03`, `O01/O02`, `D05.3`) | Tymczasowe zasoby testowe TTT wycofano; PR #36 usunął stare skrypty SSH, ich testy i instrukcje fallback (D05.3). Monitoring pozostaje przy Smakoszu. | Zachować dane przy końcowym usunięciu NPM, wydzielić monitoring i przetestować alerty. | Bez globalnego prune i utraty historii. |

Pakiet → podzadanie → test odbioru. Jeden zakończony podtest nie zamyka całego pakietu. Publiczne dowody implementacji: [wydanie przez Coolify #9](https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/9), [kontrola zdrowia #15](https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/15), [rollback #17](https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/17), [porządkowanie zasobów testowych #20](https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/20), [MCTS/Jev #24](https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/24), [raport oceny #33](https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/33), [interfejs #34](https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/34) i [przyrostowe serie #35](https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/35). PR dowodzi zmiany źródła; wyniki hosta i testów zewnętrznych zachowują własne daty w prywatnej dokumentacji.

Uzupełnienie 28 września: [PR #36 TTT](https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/36) dodaje testy współdzielonego budżetu endpointów, tożsamości klientów, kolejki i rzeczywistego HTTP. Publiczny strumień przekazywał gry po 1,59/3,34/4,42 s, a limit aplikacji zwrócił 429 i odzyskał dostęp po Retry-After. Późniejszy test dwóch publicznych źródeł potwierdził izolację limitera aplikacji: pierwsze otrzymało 45 odpowiedzi 429, a drugie w tym samym oknie 10/10 odpowiedzi 200 po 10 gier. Po [PR #39](https://github.com/SzczepanGrela/tic-tac-toe-ai/pull/39) skorelowano zamknięcie publicznego strumienia po grze 1 z zatrzymaniem obliczeń gry 2; gry 3–10 nie ruszyły. Późniejsza seria żądań do TTT spowodowała wspólną blokadę eksportu Inventory; oba endpointy odzyskały dostęp. Trzy blokady klienta CDG zbiegły się z 35 odpowiedziami walidacji dla klienta WAW. Ponieważ różniły się IP i centrum Cloudflare, D04 nadal obejmuje izolację różnych IP w jednym centrum. Operator 29 września zaakceptował lokalne liczniki TTT podczas krótkiego overlap; nie wdrożono wspólnych liczników. Osobna, zsynchronizowana próba rolling update potwierdziła zakończenie gier 9–10 po SIGTERM starego kontenera; klient otrzymał wszystkie 10 gier, jedno `complete` i żadnego błędu. Pierwsza próba skończyła się przed wymianą i nie stanowi dowodu drain. Nie zmieniono limitów ani nie dodano Redisa.

---

## Przydział sesji — 3 października

Późniejszy przegląd raportu Gemini: main `1410c48`, produkcja `9a2dee6`.
80 testów .NET, 17 Python i sześć scenariuszy browser przechodzi; nadal istnieją
ryzyko nadpisania cache, niezakwalifikowana kolejka/ośmiu slotów, treść danych
w logach i błędne instrukcje runbooka. Zapisujemy postęp w [raporcie Inventory](../projects/inventory-generator/report.md),
ale nie 100%. Wdrożenie nowego limitu wymaga najpierw poprawionego kandydata.

| Sesja | Zadanie teraz | Warunek przejścia dalej |
| --- | --- | --- |
| Codex koordynator | Review aplikacji, prywatna dokumentacja, publiczna roadmapa i wspólne ustawienia. | Weryfikacja konkretnego SHA/PR/testów; zapis tylko odebranych wyników. |
| Gemini Inventory | Uznane HTML/null; trzy korekty: ochrona cache, admission/pomiary, logi/runbook/brakujące regresje. Pełny closeout nieodebrany. | Review poprawek przez koordynatora; niesprawdzone platformowe wyjątki zostają jawne. |
| Osobny Codex NetFilmx (aktualizacja 17 października) | Publikacja i pełny HTTP odebrane przy niezmienionym `8c7b8d5`; zachować pakiet, wszystkie stare obiekty i oba wyniki HTTP. NHP17-1 odebrane na 82f6a79: jawna identyfikacja CLI, bez zmiany kontroli i Cloudflare. | Poprawka/regresje/mały odczyt odebrane → osobno autoryzowane 17 referencji → finalny obraz/player → odbiór produkcji. Bez ponownego transferu/kodowania/rundy ręcznej. UI i sprzątanie później. |
| Gemini portfolio, następnie | Portfolio.html → Vite/React, lokalny build, responsive/browser, Pages preview/production z jednym artefaktem. | Po przeglądzie poprawek Inventory; operator konfiguruje Pages/sekrety/domenę po przygotowaniu kandydata. |

Sesje kodują równolegle, lecz mają osobne checkouty i jeden owner na repo.
Nie dzielą automatycznie pamięci: każda prowadzi `docs/work-status.md` i raport
SHA/PR/testy/artefakt/stan produkcji/blokery/następny krok. Koordynator jest
jedynym edytorem statusu publicznego i prywatnej dokumentacji. Wspólne zmiany i
próby VPS odbywają się w jednym uzgodnionym oknie, bez globalnego prune.

Instrukcje i prompty dla sesji są w prywatnych handoffach; nie publikujemy ich
operacyjnych ścieżek ani topologii. Cloudflare pozostaje read-only dla agentów.
Portfolio jest statyczne: bez backendu, kontenera Coolify czy limitera aplikacji;
zachować obecny design i istniejące rekordy poczty. Pages metadata pozostaje
niezweryfikowane po błędzie autoryzacji. Daty/hours to estymaty pozostałego
wysiłku, a procenty są ważonym stanem zadań, nie certyfikatem bezpieczeństwa.
Aktualizacja roadmapy ma osobny [przegląd zależności](2026-10-03-dependency-review.md):
devalue poprawiono, a operator 3 października zaakceptował wyjątek wyłącznie dla
GHSA-ch52-4w7c-c8xp i jego łańcucha Astro. Bramka nadal blokuje pozostałe podatności
HIGH/CRITICAL, błędy audytu oraz zmianę sprawdzonego kodu/konfiguracji. Wyjątek
wygasa 17 października o 00:00 UTC; CI konkretnego commitu pozostaje osobnym dowodem.

## P08 — Bitwarden, hasła z Chrome i rotacja sekretów

**15 grudnia 2026, w toku.** Wspólne zadanie obejmuje konfigurację Bitwardena,
import haseł z Chrome, przeniesienie i rotację prywatnych kluczy SSH RSA i Ed25519,
tokenów API oraz haseł usługowych. Obejmuje także zabezpieczenie kluczy
odzyskiwania i próbne odtworzenie kopii. Zakres i kryteria odbioru
**P08.1–P08.5** prowadzi [plan migracji Bitwardena](bitwarden-migration.md).

## Wspólne przyszłe zadanie: porządki repozytoriów

**17 października, tylko plan:** każdy z 14 projektów katalogu ma zadanie
`repository-hygiene` (`planned`, 0%). [Standard porządkowania repozytoriów](repository-hygiene-standard.md)
dotyczy też roadmapy, prywatnej dokumentacji i przyszłych/pozostałych repozytoriów;
ich pokrycie prowadzi koordynator w R02. Obejmuje śledzone pliki, `.gitignore`,
kontrolę historii oraz nazwy branchy bez nazw agentów AI. Rewrite jest osobną,
konkretną decyzją po przeglądzie; zmiana nazwy brancha go nie wymaga.
Obecne zlecenie nie rozpoczyna sprzątania ani nie zmienia aktywnych branchy.
Bieżące prace NetFilmx i portfolio oraz odebrane wdrożenia zachowują swój status.

## 🛠️ Znormalizowany Standard Architektury DevOps

Przyjęta platforma używa Coolify, Traefika i Cloudflare Tunnel.
TTT ma zaakceptowaną automatyczną promocję przetestowanego digestu, z ręczną
bramką środowiska `production`, zarządzanym rolling update i rollbackiem.
Inventory nadal wymaga własnej akceptacji wydania. Historyczne ograniczenia
wersji 4.3.14 i procedura dla kolejnych projektów: [checklista Coolify](coolify-deployment-checklist.md).
Poniższe wymagania nie stanowią deklaracji ukończenia wszystkich projektów.

```mermaid
flowchart LR
    Browser -->|HTTPS| CF[Cloudflare]
    CF -->|Encrypted Tunnel| Connector[cloudflared]
    Connector -->|Local HTTP| Proxy[Traefik]
    Proxy -->|Internal HTTP| App[Application]
    CI[CI tests and build] --> GHCR[Immutable digest]
    GHCR -->|TTT protected digest promotion| Coolify
    Coolify --> App
```

### Kluczowe zasady wdrożeń:
1.  **Prywatny dostęp i uprawnienia:** panel Coolify i endpoint wdrożeniowy pozostają w zatwierdzonej sieci administracyjnej. Tailscale działa na hoście. Legacy transport to zwykły OpenSSH przez Tailnet, nie funkcja Tailscale SSH. TTT przekazuje przetestowany digest do prywatnego API przez chronione środowisko GitHub; automatyczne wywołanie po Quality jest zaakceptowane, a job produkcyjny wymaga zatwierdzenia. Token wdrożeniowy Coolify ma zakres zespołu, nie pojedynczej aplikacji; dalsze ograniczenie wymaga osobnego projektu. Szczegółowe ACL, adresy i polityka SSH są w prywatnej dokumentacji infrastruktury. Dla kolejnych repozytoriów sprawdzić ograniczenie OIDC do repo i chronionego środowiska lub do jawnie wybranego branch ref oraz przypięty SHA akcji; nie dodawać legacy kont wdrożeniowych dla zasobów Coolify.
2.  **Struktura źródeł i wdrożeń:** utrzymać wersjonowany produkcyjny Dockerfile (w istniejącej lokalizacji root lub infra, zgodnej z CI), HEALTHCHECK i konfigurację aplikacji. Coolify zarządza cyklem życia i siecią; własny deploy.sh/launcher nie jest obowiązkowy. Nie pobierać ruchomych skryptów jako root, nie budować ponownie na VPS i nie wykonywać globalnego prune w deployu aplikacji. Pełne sekrety i szczegóły hosta nie należą do publicznego README.

3.  **Ochrona przed nadużyciami (Rate Limiting & DoS Protection):**
    *   **Każda publiczna aplikacja webowa** posiada zaimplementowany **Rate Limiting** zapobiegający przeciążeniom serwera, drenażowi zasobów i atakom typu DoS.
    *   Ochrona działa wielowarstwowo: reguły Cloudflare na krawędzi oraz per-aplikacyjne i per-endpointowe limity Traefika na poziomie reverse proxy (do wdrożenia i przetestowania) oraz wbudowane middleware Rate Limiting w aplikacji (.NET `Microsoft.AspNetCore.RateLimiting` / Express / FastAPI).
    *   Szczególny nacisk położony jest na endpointy generujące pliki i zużywające CPU/RAM (np. `/api/export/docx`).
    *   **Cel od 25 października:** [standard antybotowy](anti-bot-standard.md) określa Turnstile publicznych formularzy kont, anonimowych zapisów i kosztownych operacji AI, backend Siteverify oraz oddzielny odbiór negatywny/publiczny. Wymagania są zapisane w istniejących zadaniach siedmiu projektów; Inventory eksporty są warunkowe, portfolio pozostaje statyczne, odczyty/HLS/healthchecki bez obowiązkowego wyzwania. Testowe klucze i bypassy nie trafiają do produkcji. Limity, autoryzacja i budżety kosztów nadal obowiązują.
4.  **Izolacja i runtime:** każda aplikacja działa jako non-root we własnej sieci zarządzanej przez Coolify, bez publikacji portu procesu na hoście i bez Docker socketa. Osobne konto w grupie docker jest root-equivalent, nie stanowi twardej izolacji i nie jest tworzone dla nowych zasobów Coolify. Po migracji usuwać stare konta/skrypty tylko po kontroli danych i zakresu; wolumeny baz pozostają chronione. Limity CPU/RAM/PID i logów dobierać do aplikacji. Stosować cap-drop ALL, init i docelowo no-new-privileges/read-only/tmpfs; ograniczenia parsera 4.3.14 oraz przyjęty wyjątek opisuje checklista. Usługi Compose pozostają na izolowanej sieci stosu, jeżeli nie potrzebują predefined network; jawna dedykowana sieć connector–proxy nie uzasadnia dostępu do współdzielonej sieci platformy.
5.  **Routing, TLS i klient:** publiczny HTTPS kończy się na Cloudflare, a zaszyfrowany tunel prowadzi do konektora. W przyjętym wariancie dalsze odcinki do Traefika i kontenera używają lokalnego HTTP. Ustawienia domeny, portu, redirectu i strip prefixes muszą odpowiadać tej ścieżce. Nie zakładać TLS do kontenera na podstawie prefiksu https w UI. Zweryfikować dokładny zaufany łańcuch connector → Traefik → aplikacja; nigdy nie ufać dowolnemu X-Forwarded-For ani CF-Connecting-IP bez granicy zaufania. Adresy Cloudflare nie są bezpośrednimi peerami aplikacji. Origin ma docelowo być niedostępny publicznie, co wymaga osobnego testu IPv4/IPv6 i publikacji Dockera. Dla wielu usług zachować semantykę tras API, kolejność matchów, websockets/SSE, body limits i timeouty. Stare NPM Custom Locations są materiałem do migracji, nie konfiguracją nowego proxy. Admin i domeny assetów/R2 wymagają osobnego zakresu.
6.  **Sekrety i retencja:** runtime secrets przechowywać w Coolify lub chronionych plikach hosta; CI credentials w odpowiednim GitHub Environment. Nie przenosić danych produkcyjnych do publicznych repo. Klucz SSH dotyczy tylko zatwierdzonej ścieżki zarządzania, z przypiętym zweryfikowanym host key. Po migracji wycofać zbędne klucze i OIDC grants; usunięcie konta na VPS samo ich nie usuwa. Zachować co najmniej ostatni sprawdzony digest i stosować retencję per aplikacja.

7.  **Niezmienne i sprawdzone wydanie:**
    * Obraz zbudowany/testowany w CI dla pełnego SHA; wdrożenie tego samego digestu GHCR, bez rebuilda na VPS ani ruchomego `latest`.
    * Konfiguracja i obrazy odpowiadają temu samemu manifestowi. Kontrole dostępu, pochodzenia i zależności pozostają.
    * Na bootstrap/migrację dopuszczamy stop/start. Docelowo Coolify wykonuje rolling update z bramką zdrowia, publicznym smoke i sprawdzoną obsługą rollbacku. Jedna normalna instancja może mieć krótkie nakładanie z następną; nie wymagamy stałych replik ani HA.
    * Migracje są jawnym krokiem, nie wyścigiem replik przy starcie. Można zatrzymać writerów i wdrożyć w przerwie. Docelowy rolling wymaga zgodności schematu, kluczy i writerów podczas overlap; migracja łamiąca zgodność może mieć zaplanowaną przerwę. Backupy potrzebnego nowego stanu i sprawdzenie odtworzenia domykają wdrożenie.
    * Serializować mutacje i ograniczyć CPU/RAM/dysk dla rzeczywistej topologii. Nie dublować usług tylko po to, by udowodnić ciągłość.
    * Odbiór: właściwy digest/revision, readiness, efektywne ustawienia, HTTPS i reprezentatywna funkcja aplikacji. Przy błędzie zatrzymać, sprawdzić i poprawić/ponowić. Nie maskować niepewnego stanu wdrożenia kolejną mutacją.
8.  **Automatyzacja CI → Coolify:** chroniony dostęp, kwalifikowany digest, śledzenie rzeczywistego wdrożenia i publiczny smoke. Przed włączeniem automatyzacji sprawdzić właściwego callera. Działające mechanizmy TTT/Inventory oraz NetFilmx R1 zachowujemy; osobne ćwiczenia awarii/rollbacku/drain nie są obowiązkiem każdego repozytorium.

9.  **Centralna obserwowalność VPS (jeden stack dla wszystkich aplikacji):**
    *   Na jednym VPS utrzymujemy **jedną niezależną instancję Grafany, Prometheusa i Node Exportera na środowisko**, a nie ich kopię w każdym projekcie. Opcjonalne usługi, takie jak Grafana Image Renderer, cAdvisor, Loki/Alloy lub Alertmanager, również należą do centralnego stacku. Osobne instancje tworzymy dopiero dla innego środowiska, hosta, wymogu izolacji albo skali uzasadniającej federację.
    *   Stack działa z osobnego katalogu i Compose/repozytorium infrastruktury, np. `/home/observability`, pod osobnym cyklem wdrożeniowym. Deploy aplikacji nie restartuje, nie aktualizuje ani nie usuwa kontenerów obserwowalności.
    *   Grafana, renderer, Prometheus i hostowe exportery korzystają z dedykowanej zewnętrznej sieci `observability-network`. Prometheus jest dodatkowo dołączany tylko do tych izolowanych sieci aplikacji, z których musi pobierać wewnętrzne `/metrics`; pozostałe aplikacje nadal nie uzyskują wzajemnej łączności. Endpointy metryk i interfejs Prometheusa nie są publikowane do internetu, a Grafana pozostaje dostępna wyłącznie przez Tailscale lub chroniony reverse proxy.
    *   Każdy scrape target otrzymuje spójne labels: co najmniej `application`, `service`, `environment` i `instance`. Konfiguracja dzieli dashboardy i reguły alertów na foldery per aplikacja oraz zapewnia dashboardy globalne dla hosta, wszystkich kontenerów, dostępności, błędów HTTP, wykorzystania zasobów i historii deploymentów.
    *   Node Exporter działa dokładnie raz na host. Do metryk CPU/RAM/restartów poszczególnych kontenerów dodajemy jeden centralny cAdvisor, jeżeli jego koszt i zakres dostępu do Dockera zostaną zaakceptowane. Grafana Unified Alerting może pozostać mechanizmem alertów; osobny Alertmanager nie jest obowiązkowy na pojedynczym VPS.
    *   Prometheus ma ustaloną retencję, limit pamięci i budżet dysku dobrane po pomiarze cardinality całego VPS. Monitoring wolnego miejsca, OOM/restartów oraz samego Prometheusa jest obowiązkowy. Obrazy są przypięte do kontrolowanych wersji/digestów i aktualizowane niezależnie od aplikacji.
    *   Dashboardy, provisioning i reguły alertów są wersjonowane; sekrety Grafany/SMTP pozostają w pliku środowiskowym z prawami `600`. Docelowo zabezpieczyć potrzebną konfigurację i trwały stan oraz sprawdzić odtworzenie. Retencję odtwarzalnej historii metryk dobrać osobno, bez domyślnego backupu wszystkich danych.
    *   Migracja monitoringu może mieć przerwę. Sprawdzić potrzebną konfigurację, targets i dostęp; nie wymaga stałego równoległego stacku ani całej historii metryk. Backup potrzebnego stanu/konfiguracji należy do docelowego utrzymania. Usuwanie konkretnych zasobów nadal wymaga ustalonego zakresu.

---

## Zasady kontroli zmian

> [!IMPORTANT]
> **Operator zatwierdza zmiany produkcyjne i decyzje architektoniczne.** Przed ich wykonaniem otrzymuje konkretną propozycję i proporcjonalny test odbioru. Downtime migracji jest dozwolony, ale docelowy rolling i backupy pozostają w planie. Commity, push i zmiany nazw repozytoriów następują po jego wyraźnej akceptacji konkretnego wyniku lub poleceniu wykonania tych działań.

---

## Przekazanie pracy między sesjami

Wybierz jeden pakiet z tabeli na początku, a następnie odczytaj jego wiersze i
podzadania w prywatnej checkliście infrastruktury oraz raport projektu z
`projects/<slug>/report.md`. Zapisuj wynik przy tym samym ID wraz z datą i
źródłem. Nie twórz nowej listy zadań w opisie pojedynczego wydania; odsyłaj do
pakietu nadrzędnego. Szczegóły VPS i dane dostępu pozostają prywatne.

---

## Katalog projektów portfolio (kolejność katalogu, nie kolejka VPS)

### 1. `Projekt-ST1-Generator-Spisu` -> `inventory-generator` — wdrożenie działa, dalsze zadania w raporcie
*   **Proponowana nazwa:** `inventory-generator`
*   **Subdomena:** `inventory-generator.grela.dev` (wdrożone; dowody w raporcie projektu)
*   **Port kontenera:** `8080`, wewnątrz sieci; bez mapowania publicznego
*   **Zarządzanie wdrożeniem:** zasób Coolify; nie tworzyć nowego konta aplikacyjnego w grupie docker.
*   **Technologia:** C# / ASP.NET Core (.NET 10 LTS), JavaScript, OpenXML; generator DOCX/CSV/HTML
*   **Zadania Dev:** Zmiana nazwy na `inventory-generator`, licencja MIT, README.md (EN). Poprawa układu tabeli w plikach MS Word (szerokość kolumn, czcionki, obramowania), aby była czytelna i schludna.
*   **Stan DevOps (3 października):** .NET 10 i własny exact-digest CI/CD przez Coolify z chronioną produkcją oraz aktywnym rulesetem main/Quality gate. Publiczna rewizja 005dc25 potwierdzona. Lokalne próby odtworzyły 500 dla null i HTML injection komunikatów; Gemini poprawia walidację/import/cache oraz dodaje testy browser/kosztów. Live failed-candidate, rollback, rzeczywiste ustawienia i rolling capacity pozostają osobnymi odbiorami. Wyjątek liczników procesu jest warunkowy, bez odebranego pomiaru.

### 2. `Punkt_Skladania_Zamowien` (Maj 2024)
*   **Proponowana nazwa:** `pos-order-system`
*   **Dystrybucja:** Aplikacja desktopowa; bez publicznego hostingu i subdomeny.
*   **Technologia:** C# (WinForms)
*   **Zadania Dev:** Zmiana nazwy na `pos-order-system`, licencja MIT, README.md (EN) z datą, tagi, audyt znanych błędów, testy logiki oraz przygotowanie powtarzalnego wydania desktopowego.
*   **Zadania DevOps:** Quality CI dla kompilacji i testów oraz automatyzacja artefaktu wydania. Standard webowego rate limitingu, NPM, favicon i blue-green nie ma zastosowania.

### 3. `ST2-NetFilmx` (Lipiec 2024)
*   **Proponowana nazwa:** `netfilmx-movie-catalog`
*   **Subdomena:** `netfilmx.grela.dev`
*   **Port kontenera:** ustalić z Dockerfile i procesu przy migracji; bez domyślnego mapowania na hosta.
*   **Docelowe zarządzanie wdrożeniem:** zasób Coolify; nie tworzyć nowego konta aplikacyjnego w grupie docker.
*   **Technologia:** C# (ASP.NET Core MVC)
*   **Zadania Dev:** Aktualny stan i pozostała praca w [raporcie projektu](../projects/netfilmx-movie-catalog/report.md). Późniejsze UI/mobile/credits to zadanie `ui-mobile-credits` z [zakresem i kryteriami odbioru](netfilmx-ui-modernization.md), obejmujące katalog/player/credits/auth i wspólny interfejs administracji. Referencje Ania Kubów wymagają uzgodnienia briefu; redesign jeszcze nie ruszył.
*   **Stan i następny pakiet (M01, 17 października):** na niezmienionym drafcie #1 `8c7b8d5` opublikowano 1398 obiektów/1083549423 bajty: siedem filmów HLS, 20 wariantów i dziesięć niezmienionych VTT. Odebrano pełny S3 oraz HTTPS/MIME/cache/HEAD/Range/CORS z jawnym klientem; mastery po 1391 zależnościach, wszystkie 24 stare obiekty zachowane, bez nadpisywania/kasowania. Nieudane HTTP 403/1010 domyślnego urllib pozostaje osobnym wynikiem. Koordynator sprawdził pełne dzienniki/sumy/listy, pięć testów adaptera i trzy rzeczywiste próbki publiczne. NHP17-1 odebrane na `82f6a79`: stały `NetFilmxPublicationVerifier/1.0` w CLI, 36 testów koordynatora, trzy sprawdzone publiczne próbki workera i CI/audyty zielone (303 .NET); bez ponownego transferu, kodowania, pełnej kontroli HTTP ani zmiany Cloudflare. Osobno autoryzowana aktywacja siedmiu playback i dziesięciu subtitle references oraz import/restart/player finalnego obrazu. Manifest nadal bez zmian, PR draft, uploads/worker false; brak merge/deploy/VPS. Wcześniejsze ograniczenia rozdzielczości/pierwszego audio/stereo, nierozstrzygnięty Sintel i odłożone próby VLC/Android/Safari zachowują status. R1, źródła/licencje/credits i brudny parent zachowane. Stary patch dwóch MP4 historyczny. Ochrona repo, limity/kopie/odzyskiwanie/cutover pozostają; UI/mobile/credits i porządki repo później.

### 4. `AirQualityApp` (Luty 2025)
*   **Proponowana nazwa:** `air-quality-app`
*   **Subdomena:** `air.grela.dev`
*   **Port kontenera:** ustalić z Dockerfile i procesu przy migracji; bez domyślnego mapowania na hosta.
*   **Docelowe zarządzanie wdrożeniem:** zasób Coolify; nie tworzyć nowego konta aplikacyjnego w grupie docker.
*   **Technologia:** Python
*   **Zadania Dev:** Zmiana nazwy na `air-quality-app`, licencja MIT, README.md (EN). Implementacja brakujących funkcjonalności (zapisywanie historii pomiarów, wykresy jakości powietrza w matplotlib/plotly).
*   **Zadania DevOps:** Konteneryzacja aplikacji Python i wdrożenie pod `air.grela.dev`. Upewnienie się, że aplikacja ma favicon i wielowarstwowy rate limiting; pierwsze wdrożenie z dozwoloną przerwą, a docelowo rolling update, publiczny smoke i backupy właściwe dla danych aplikacji.

### 5. `AudioMaster` (Czerwiec 2025)
*   **Proponowana nazwa:** `audio-master`
*   **Technologia:** Python (GUI + ffmpeg)
*   **Zadania Dev:** Zmiana nazwy na `audio-master`, licencja MIT, README.md (EN). **Współautorstwo:** Dodanie sekcji atrybucji współautorów.

### 6. `kolkokrzyzyk` (Lipiec 2025)
*   **Proponowana nazwa:** `tic-tac-toe-ai`
*   **Subdomena:** `tictactoe.grela.dev`
*   **Port kontenera:** `8080`, wewnątrz sieci; potwierdzone w obrazie
*   **Zarządzanie wdrożeniem:** zasób Coolify; nie tworzyć nowego konta aplikacyjnego w grupie docker.
*   **Technologia:** Python
*   **Zadania Dev:** Zmiana nazwy na `tic-tac-toe-ai`, licencja MIT, README.md (EN). **Współautorstwo:** Dodanie sekcji atrybucji współautorów.
*   **Stan TTT (przegląd 29 września):** wdrożenia przez chronione GitHub Environment, OIDC i prywatne API Coolify promują przetestowany/atestowany digest. Zarządzany healthcheck, wadliwy kandydat, publiczny rollback, serializacja i overlap są zaakceptowane. Plansze 3×3/5×5/9×9, MCTS 5×5 i przyrostowe serie NDJSON działają; to strumień odpowiedzi HTTP, bez WebSocket. Jev włączono eksperymentalnie 29 września po K=9 oraz testach publicznych i zachowaniu licznika. Pozostają izolacja edge w jednym centrum, monitoring i wyjątki runtime. Lokalne limity podczas krótkiego overlap zostały zaakceptowane; publiczny streaming i przerwanie obliczeń mają datowane dowody. Stare skrypty wdrożeniowe SSH usunięto w PR #36.

### 7. `SmakoszWebApp` (Lipiec 2025)
*   **Proponowana nazwa:** `smakosz-web-app`
*   **Domena:** obecny publiczny adres `smakosz.xyz`; ewentualny `smakosz.grela.dev` pozostaje osobną decyzją i migracją, bez wymyślania nowego adresu przed decyzją właściciela.
*   **Docelowe zarządzanie wdrożeniem:** zasób Coolify; nie tworzyć nowego konta aplikacyjnego w grupie docker.
*   **Technologia:** C# (.NET 10) + Blazor WASM (PWA) + PyTorch/ONNX + Docker
*   **Zadania Dev:** Zmiana nazwy na `smakosz-web-app`, licencja MIT, stworzenie obszernego README.md (EN) na podstawie Twojej pracy inżynierskiej (`2026.IN.w67131.pdf`). **Naprawa e-maili:** usunąć zależność od wygasłego klucza Brevo API i przejść na SMTP Brevo przez wydzieloną abstrakcję nadawcy (np. MailKit), sekrety środowiskowe, kolejkę/retry z idempotencją oraz testy potwierdzenia konta, resetu hasła i ponownego wysłania wiadomości. Zweryfikować domenę nadawcy, SPF, DKIM i DMARC; usunąć/wycofać stare dane API i nie logować poświadczeń SMTP.
*   **Stan i pakiety M03/O01–O02:** harmonogram i wykonanie lokalnego backupu przeszły 27 września; katalogi bieżących kopii daily/weekly są czytelne, bez nowej próby restore. Starsze odczyty potwierdzały działające kontenery i niedostępną trasę przez zatrzymane NPM; pomyślny handshake TLS 27 września nie potwierdza dostępności HTTP. Przy migracji ustalić dotknięte dane/model/konfigurację z ustaleniem docelowej ochrony danych; testować `/api` i `/api/`, auth, wspólne limity, websockety, assety/PWA oraz rollback. **Wydanie stanowe:** naprawić CI/CD zgodnie ze standardem: manifest pełnego SHA i dokładne digests zamiast `latest`, bez pobierania Compose/skryptów z ruchomego `main`; połączyć zdublowany workflow force; pierwsze wdrożenie klienta/API z dozwoloną przerwą, następnie docelowy rolling/rollback, singleton/drain orchestratora, osobne kompatybilne migracje EF, publiczny smoke i rollback, rzeczywista blokada, bez globalnego prune i restartu proxy. **Centralna obserwowalność:** wydzielić Prometheus/Grafanę/renderera/Node Exporter do niezależnego stacku z zachowaniem danych, dashboardów i alertów, a następnie objąć pozostałe aplikacje. **Zmiana domeny:** dopiero po decyzji właściciela zmienić Tunnel/Traefik, CORS/callbacki/cookies, linki e-mail i PWA, zachować stary adres przejściowo i przetestować oba. Favicon i wielowarstwowe limity pozostają osobnymi odbiorami.

### 8. `UrlShortenerSystem` (Lipiec 2025)
*   **Proponowana nazwa:** `url-shortener-system`
*   **Subdomena:** `s.grela.dev` (lub `shortener.grela.dev`)
*   **Port kontenera:** ustalić z Dockerfile i procesu przy migracji; bez domyślnego mapowania na hosta.
*   **Docelowe zarządzanie wdrożeniem:** zasób Coolify; nie tworzyć nowego konta aplikacyjnego w grupie docker.
*   **Technologia:** C# (.NET) + HTML/JS/CSS (nowe UI)
*   **Zadania Dev:** Zmiana nazwy na `url-shortener-system`, licencja MIT, README.md (EN). Stworzenie prostego, responsywnego UI w HTML/JS do skracania linków.
*   **Zadania DevOps:** Wdrożenie produkcyjne API + UI pod subdomenę `s.grela.dev`. Upewnienie się, że aplikacja ma favicon i wielowarstwowy rate limiting; pierwsze wdrożenie z dozwoloną przerwą, a docelowo rolling update, publiczny smoke i backupy właściwe dla danych aplikacji.

### 9. `OlxScrapper` (Lipiec 2025)
*   **Proponowana nazwa:** `flat-finder`
*   **Subdomena:** `flatfinder.grela.dev`
*   **Port kontenera:** ustalić z Dockerfile i procesu przy migracji; bez domyślnego mapowania na hosta.
*   **Docelowe zarządzanie wdrożeniem:** zasób Coolify; nie tworzyć nowego konta aplikacyjnego w grupie docker.
*   **Technologia:** Python + HTML
*   **Zadania Dev:** Zmiana nazwy na `flat-finder`, licencja MIT, README.md (EN). Uporządkowanie skryptów ML i scrapera, dokończenie skryptu treningowego i zintegrowanie go z aplikacją.
*   **Zadania DevOps:** Wdrożenie produkcyjne dashboardu wyszukiwarki mieszkań pod `flatfinder.grela.dev`. Upewnienie się, że aplikacja ma favicon i wielowarstwowy rate limiting; pierwsze wdrożenie z dozwoloną przerwą, a docelowo rolling update, publiczny smoke i backupy właściwe dla danych aplikacji.

### 10. `clean-commits-skill` (Maj 2026)
*   **Nazwa:** Bez zmian (`clean-commits-skill`)
*   **Zadania Dev:** Dodanie daty do README.md, licencja MIT, tagi.

### 11. `movie-rag` (Maj 2026)
*   **Nazwa:** Bez zmian (`movie-rag`)
*   **Subdomena:** `movierag.grela.dev`
*   Frontend nasłuchuje na porcie `8080`, a API na `8000`. Wdrożeniem pary obrazów zarządza Coolify. Zmiany produkcyjne wymagają zatwierdzenia w GitHub Actions.
*   30 grudnia 2026 zaktualizowano [README ze schematem przepływu](https://github.com/SzczepanGrela/movie-rag#how-it-works) i sprawdzono historię repozytorium. MIT pozostaje propozycją dla własnego kodu. Model, dane, grafiki i biblioteki mają odrębne warunki.
*   **Stan i następny pakiet (M02):** 12 grudnia odebrano [publiczne wyszukiwanie semantyczne](https://movierag.grela.dev/) w Chromium i Firefoxie. 13 grudnia Ask AI przeszło odbiór Turnstile, Groq i streamingu w prywatnym podglądzie, a następnie trafiło na produkcję. Odtworzenie katalogu potwierdzono testem wyszukiwania. 13 grudnia sprawdzono produkcyjne wdrożenie z CI/CD i rollback. Publiczne wyszukiwanie działało po obu operacjach.

### 12. `leetcode` (Czerwiec 2026)
*   **Proponowana nazwa:** `leetcode-solutions`
*   **Zadania Dev:** Zmiana nazwy na `leetcode-solutions`, licencja MIT, README.md (EN) z indeksem zadań.

### 13. `SpotifyAdBlocker` (Czerwiec 2026)
*   **Proponowana nazwa:** `spotify-ad-blocker`
*   **Zadania Dev:** Dodanie daty do README.md, licencja MIT, usunięcie plików `.idea` i `.exe`.

### 14. `grela-dev` (Lipiec 2026 - Najnowszy)
*   **Nazwa:** Bez zmian (`grela-dev`)
*   **Domena:** `grela.dev` (Główna domena)
*   **Technologia:** HTML/JS (React/JSX)
*   **Zadania Dev:** Dodanie pliku `LICENSE` (MIT) oraz pliku README.md (EN). Aktualizacja linków w kodzie strony portfolio do nowych nazw repozytoriów.
*   **Zadania DevOps:** Wdrożenie statycznego portfolio pod `grela.dev` przez Cloudflare Pages. Użyć preview deploymentów, przetestowanego niezmiennego buildu, atomowej promocji i rollbacku platformy. Skonfigurować domenę/TLS, cache/WAF, favicon, metadane i monitoring dostępności; nie dodawać kontenera VPS, NPM ani limitera aplikacyjnego bez dynamicznych endpointów.

---

## Verification Plan

### Automated Steps
- Walidacja JSON, zgodności raportów i kompilacji strony roadmapy.
- TTT: CI testuje kod i finalny obraz; zatwierdzony proces promuje dokładny digest.
  Niezdrowy kandydat i failed-smoke rollback mają datowaną akceptację 16–17 września.
- Inventory i kolejne aplikacje: własny kontrakt obrazu/zdrowia/smoke oraz odbiór
  promocji i odzyskiwania; nie dziedziczą wyników TTT.

### Manual Verification
- Testy dostępności usług w przeglądarce pod subdomenami `x.grela.dev` po HTTPS.
- Weryfikacja Tunnel/Traefik, HTTPS, właściwego backendu, real-IP i zamknięcia bezpośredniego originu.
- Ostateczny przegląd spójności strony portfolio `grela.dev` oraz profilu GitHub.

## Dokumentacja operacyjna — punkt wejścia

Przegląd 29 września: prywatne repo infrastruktury jest źródłem prawdy dla
konfiguracji, kart projektów, wyjątków i dowodów. `docs/current-state.md`
prowadzi do ustawień, `docs/projects/README.md` obejmuje całe portfolio i
środowiska, a `docs/current-priorities.md` pozostaje jedynym backlogiem
infrastruktury. Ten publiczny plan nie duplikuje topologii ani sekretów.
Wdrożenia projektów lokalnych/desktopowych i docelowe adresy nie są dowodem
działających usług. Dotyczy to także docelowej domeny Smakosza z roadmapy;
jej zmiana wymaga osobnej decyzji i testów, zgodnie z M03.

TTT PR #37/#38 i finalny Quality/deploy 36508939688 przeszły 29 września.
SDK 0.7.1 ma zgodny produkcyjny lock. Zaakceptowany wyjątek lokalnego limitera
zamyka zakres zadania `blue-green-redis` bez instalowania Redisa; identyfikator
pozostaje dla ciągłości historii. Odczyt VPS uzupełnia runtime i świeżość kopii,
nie zastępuje izolowanego restore ani odbioru pozostałych aplikacji.

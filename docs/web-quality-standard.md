# Standard jakości publicznych stron i aplikacji

Obowiązuje dla profili `vps-web` i `static-web`. Kontrole
`web-experience` i `web-privacy-content` uzupełniają istniejące
`web-identity`, `abuse-protection` i `observability` w wersji 3 katalogu.
Projekty desktopowe, biblioteki i narzędzia bez strony produktowej stosują
własny profil. Strona publikowana dla takiego projektu podlega temu
standardowi jako osobny serwis webowy. [Katalog kontroli](../standards/delivery-controls.json)

## Główna akcja i nawigacja

- Dla każdej kluczowej strony zapisz **jedno główne zadanie użytkownika**.
  Początek strony mówi, co można zrobić, i pokazuje odpowiadającą temu akcję.
  Na wejściu do demo może to być wyszukiwanie, rozpoczęcie gry albo otwarcie
  działającego projektu. Na ekranie szczegółów akcja wynika z tej strony.
  Przycisk lub link ma widoczną nazwę opisującą skutek, np.
  „Szukaj dań” albo „Otwórz demo”. Akcje dodatkowe mają niższy priorytet
  wizualny. Samo szukanie akcji w menu nie wystarcza do odbioru strony wejścia.
- Sprawdź widoczność i działanie głównej akcji na desktopie i telefonie,
  w tym po wejściu bezpośrednio na głęboki link. Użytkownik może przejść do
  powiązanych treści i wrócić z ekranu szczegółów do listy, wyszukiwania lub
  strony startowej. Breadcrumbs stosuj tam, gdzie pomagają przejść między
  poziomami hierarchii. Przyklejoną akcję na telefonie stosuj tylko wtedy,
  gdy ułatwia zadanie i nie zasłania formularza, treści ani fokusu.
- W case study podaj cel, zakres własnej pracy, ważną decyzję techniczną,
  ograniczenia demo i linki do dostępnej wersji lub repozytorium. FAQ
  odpowiada na rzeczywiste pytania. Zdjęcia zespołu, mapy, opinie, dane
  firmy i obietnice czasu odpowiedzi mają zastosowanie, gdy opisują
  faktyczną usługę lub projekt.

## Stany aplikacji, błędy i formularze

- Nieistniejący adres ma użyteczny widok 404 w stylu aplikacji, z linkiem
  do działającej ścieżki. Sprawdź osobno widok w przeglądarce i odpowiedź HTTP
  po bezpośrednim wejściu. Oczekuj HTTP 404 dla nieistniejącej strony lub zasobu.
  Przy routingu SPA, gdzie serwer nie zna tras aplikacji, sprawdź zachowanie
  linków i odświeżenia oraz udokumentuj obsługę soft 404, np. dedykowany
  adres zwracający 404 lub wykluczenie widoku błędu z indeksowania.
  Błędy API i brakujących assetów zachowują odpowiedni kod i typ odpowiedzi.
  [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics#avoid-soft-404-errors-in-single-page-apps)
- Dla głównej ścieżki sprawdź co najmniej sukces, oczekiwanie, brak wyników
  i błąd usługi. Jeśli występują brak dostępu lub limit ruchu, pokaż powód
  i następną możliwą akcję. Nie przedstawiaj błędu jako pustej listy.
  Przy HTTP 429 wykorzystaj `Retry-After`, gdy jest dostępny. W demie wskaż
  funkcje ograniczone lub wyłączone w miejscu, w którym użytkownik ich szuka.
- Formularz ma widoczne etykiety, wskazuje wymagane pola, przypisuje komunikat
  do pola i potwierdza wynik po odpowiedzi serwera. Zachowuje dane przy
  odwracalnym błędzie, o ile są bezpieczne do przechowania. Przy operacji
  w toku blokuje przypadkowe powtórzenie i sygnalizuje stan. Potwierdzeniem
  może być komunikat w widoku, a osobna strona ma sens, jeśli pomaga wykonać
  kolejną czynność. Dla logowania i rejestracji wykonaj także ścieżkę wygasłego
  lub nieprawidłowego kodu, jeśli taki mechanizm istnieje.

## Dostępność i metadane

- Przejdź główną ścieżkę klawiaturą. Potwierdź logiczną kolejność i widoczność
  fokusu, obsługę modalnych okien oraz dostępne nazwy przycisków i pól.
  Sprawdź wąski widok mobilny, powiększenie, kontrast tekstu oraz kontrolek,
  zawijanie treści i treści w jasnym i ciemnym motywie, jeśli dostępne.
  Gdzie jest animacja, respektuj ustawienie ograniczenia ruchu. Istotne zdjęcia
  mają opis alternatywny, a dekoracyjne są pomijane przez technologie asystujące.
  Jako punkt odniesienia stosuj odpowiednie kryteria WCAG 2.2 AA.
  Wynik automatycznego skanu uzupełnij ręczną próbą. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Sprawdź tytuł karty, favicon, język dokumentu i linki. Publiczne strony,
  które mają być wyszukiwane lub udostępniane, mają adekwatny tytuł, opis,
  canonical, metadane podglądu i właściwą politykę indeksowania. Sprawdź
  wynik dla co najmniej strony startowej i jednej reprezentatywnej podstrony.
  Sitemap służy indeksowaniu istotnych publicznych adresów. `robots.txt`
  opisuje zasady dla robotów, a dostęp do paneli i podglądów wymaga
  odpowiedniej kontroli dostępu. Sprawdź, co pokazuje bezpośrednio
  zwrócony dokument, gdy podgląd linku nie uruchamia JavaScriptu.

## Prywatność, pliki i wiarygodność

- Dla publicznej wersji zapisz, jakie dane trafiają z formularzy, kont,
  logów i integracji, do czego służą, kto je otrzymuje i jak długo są
  potrzebne. Zbieraj tylko pola niezbędne do działania. Treść informacji
  dla użytkownika i ewentualnego regulaminu odpowiada działającym funkcjom,
  odbiorcom i celom. Checkbox zgody ma konkretny cel, jeśli dla danego
  przetwarzania właściwą podstawą jest zgoda.
  [RODO, art. 5, 6 i 13](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- Przy przeglądzie logów sprawdź konfigurację aplikacji, proxy, CDN i
  odbiorców eksportowanych logów. Do zwykłej diagnostyki używaj
  identyfikatora żądania, wyniku, kodu błędu i czasu operacji.
  Jeżeli IP jest potrzebne wyłącznie do lokalnego limitera, sprawdź, czy
  zostaje w pamięci. Przy trwałym zapisie IP udokumentuj cel, dostęp,
  okres przechowywania i usuwanie kopii. Rotacja według rozmiaru ogranicza
  zajętość dysku. Maksymalny wiek wpisu wymaga osobnego mechanizmu.
  Potwierdź zachowanie na przykładowym żądaniu i odczycie logów po wdrożeniu.
- Sprawdź w przeglądarce żądania do trackerów, widgetów, filmów i map,
  ciasteczka oraz `localStorage`. Określ, które mechanizmy są niezbędne
  do żądanej funkcji. Jeśli opcjonalny mechanizm wymaga zgody, potwierdź,
  że nie uruchamia się przed jej udzieleniem, działa zgodnie z wyborem oraz
  że można odmówić i później zmienić decyzję. O potrzebie banera decyduje
  działanie serwisu. Analitykę dodawaj po określeniu jej celu. Regulamin,
  dane przedsiębiorcy i politykę zwrotów dobieraj do rodzaju usługi, kont
  i tego, czy serwis prowadzi sprzedaż.
  [Prawo komunikacji elektronicznej, art. 399](https://eli.gov.pl/api/acts/DU/2024/1221/text.html)
- Zanotuj źródło i warunki użycia zdjęć, fontów, ikon i materiałów wideo.
  Zapewnij atrybucję tam, gdzie wymaga jej licencja. Dane syntetyczne oznacz
  w widokach, w których mogą wyglądać jak stan faktyczny. Dobieraj
  sformułowania o działaniu, dostępności, opiniach i wynikach do dowodów.
  Przykładowe dane nie są referencjami rzeczywistych klientów.

## Odbiór wdrożenia

1. Zapisz główną ścieżkę i przypadki warunkowe dla projektu. W przeglądzie
   publicznych operacji uwzględnij rate limiting tam, gdzie żądania mogą
   wyczerpać zasoby lub wywołać koszt. Dla CORS zanotuj, które originy
   przeglądarkowe są wymagane. Jeśli wszystko działa w jednym originie,
   sprawdź, czy API nie otwiera niepotrzebnie dostępu między originami.
   [Standard limitowania](rate-limiting-standard.md) · [Standard antybotowy](anti-bot-standard.md)
2. Przetestuj kandydata na desktopie i telefonie, klawiaturą, przez
   bezpośredni adres oraz z błędem lub brakiem danych. Powtórz krótki smoke
   po publikacji. Przykładowe ścieżki obejmują wyszukanie dania i jego
   otwarcie, wykonanie ruchu w grze oraz wygenerowanie małego eksportu.
3. Obserwuj każdą publicznie uruchomioną aplikację, łącznie z opublikowaną
   roadmapą, z jednego zewnętrznego panelu dostępności niezależnego od VPS-a.
   Zapisz stabilny HTTPS URL, warunek poprawnej odpowiedzi, odbiorcę, próg i
   wynik próbnego alarmu z potwierdzeniem powrotu do normy. Dla istotnego
   API lub katalogu dodaj tanie sprawdzenie funkcji bez zapisu, poczty i
   płatnych wywołań. Metryki i logi prywatnych usług służą diagnostyce.
   Strony przed publikacją i aplikacje bez publicznego wdrożenia włączaj
   do alertów dopiero po uruchomieniu. [Standard utrzymania](operating-standard.md)
4. W karcie projektu zapisz datę, wersję, środowisko, sprawdzoną ścieżkę
   i wynik. Oznacz braki oraz uzasadnij punkty warunkowe. Zielony build,
   pojedynczy HTTP 200 lub obecność ustawienia potwierdzają tylko zakres
   tego dowodu. Do publikacji `grela.dev` wybieraj projekty z odebranym
   demo i odpowiadającym mu case study.

## English summary

Give each key page one clear primary action, test deep links and navigation,
and verify both the useful error view and the actual HTTP response. Exercise
the main user journey on desktop, mobile and keyboard, including empty,
loading, failure and applicable form states. Verify metadata, link previews
and indexing intent. Review data collection, storage, third-party requests
and asset rights against the deployed demo and make synthetic data explicit.
Use one independent uptime panel for published apps. Record the release,
checked path, outcome and any open conditions in each project report.

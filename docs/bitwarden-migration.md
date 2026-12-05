# P08 — Założenie Bitwardena i migracja haseł oraz kluczy

**Status: planowane. Zlecone przez właściciela 5 grudnia 2026.** Osobne zadanie
wspólne dla właściciela i projektów portfolio, poza zadaniami wdrożenia NetFilmxa.
Na tym etapie zapisujemy zakres; konto, import i migracja nie są wykonane.
Szczegóły wykonawcze prowadzi prywatna checklista infrastruktury pod ID **P08**.

## Zakres i kryteria odbioru

- [ ] **P08.1 — Założyć i skonfigurować Bitwardena.** Ustalić adres konta,
  silne unikalne hasło główne, 2FA, potrzebne aplikacje/rozszerzenia i blokadę
  sejfu. Przygotować materiał awaryjny umożliwiający odzyskanie dostępu bez
  zależności wyłącznie od zamkniętego sejfu.
- [ ] **P08.2 — Przenieść hasła z Chrome.** Ustalić używane profile/urządzenia,
  wykonać kontrolowany eksport i import, sprawdzić liczbę oraz kompletność wpisów
  i duplikaty. Potwierdzić reprezentatywne logowania i autouzupełnianie.
  Tymczasowy eksport haseł traktować jak jawne poświadczenia: przechowywać lokalnie
  z ograniczonym dostępem, poza synchronizowanymi folderami i repozytoriami,
  a po weryfikacji usunąć.
- [ ] **P08.3 — Przenieść klucze i pozostałe poświadczenia.** Zinwentaryzować
  potrzebne klucze SSH/API, dane dostępowe do usług i infrastruktury oraz klucze
  odzyskiwania, w tym klucz odszyfrowywania kopii NetFilmxa. Dobrać obsługiwany
  sposób przechowywania; zachować dokładną treść/format oraz prywatnie opisać
  przeznaczenie, właściciela, zakres i zależne usługi.
- [ ] **P08.4 — Sprawdzić dostęp i odzyskiwanie.** Potwierdzić odblokowanie oraz
  dostęp z docelowych urządzeń, kompletność przeniesionych wpisów i odzyskanie
  wybranego klucza. Kluczem odzyskanym z sejfu sprawdzić odszyfrowanie wybranej
  kopii NetFilmxa bez ujawniania klucza lub treści kopii. Ustalić niezależne
  zabezpieczenie dostępu do sejfu i potrzebnej kopii awaryjnej.
- [ ] **P08.5 — Uporządkować wcześniejsze miejsca przechowywania.** Po odbiorze
  importu ustalić wyłączenie zapisywania haseł przez Chrome i usunięcie zbędnych
  kopii z przeglądarki/luźnych plików. Zachować pliki potrzebne działającym usługom
  i uzgodnioną kopię awaryjną. Zaktualizować prywatną dokumentację lokalizacji
  oraz sposobu odzyskiwania, bez wartości sekretów.

Przechowywanie kopii w Bitwardenie nie oznacza automatycznej zmiany sposobu
dostarczania sekretów do aplikacji, CI lub usług VPS. Potrzebne kopie wykonawcze
pozostają do czasu osobnego sprawdzenia ich konsumentów i zmiany konfiguracji.
Migracja nie wymaga generowania nowego klucza do istniejących zaszyfrowanych kopii.

**Zadanie jest ukończone**, gdy konto i dostęp awaryjny są skonfigurowane,
uzgodnione hasła/klucze przeniesione i sprawdzone, tymczasowe eksporty usunięte,
a wymagane kopie wykonawcze/awaryjne i pozostałe braki są jawnie opisane prywatnie.
Szacunek czasu ustalimy po inwentaryzacji; nie zmieniamy postępu projektów samym
dodaniem tego zadania. W publicznej roadmapie nie zapisujemy adresu konta,
listy konkretnych poświadczeń, ścieżek do kluczy ani sekretów.

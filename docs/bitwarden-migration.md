# P08 — Bitwarden, migracja haseł i rotacja sekretów

**Status: w toku.** Właściciel zlecił zadanie 5 grudnia 2026 i rozszerzył je
15 grudnia o rotację sekretów. Konto z 2FA, import z głównego profilu Chrome
i pierwsze logowanie z autouzupełnianiem w Firefoxie potwierdzono. Pełny odbiór
prowadzi prywatna checklista infrastruktury pod ID **P08**.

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
- [ ] **P08.3 — Zinwentaryzować, przenieść i rotować sekrety.** Objąć prywatne
  klucze SSH RSA i Ed25519, klucze API i tokeny, hasła usługowe oraz klucze
  odzyskiwania platformy i kopii zapasowych. Zapisać potrzebne dane operatora
  w Bitwardenie i określić sposób dostarczania sekretów aplikacjom oraz CI.
  Dla poświadczeń podlegających rotacji ustalić konsumentów, wygenerować nowe
  wartości z możliwie wąskimi uprawnieniami, wdrożyć je i przetestować działanie.
  Po odbiorze unieważnić stare poświadczenia, z uwzględnieniem procedury awaryjnej
  dla ujawnionych kluczy.
- [ ] **P08.4 — Sprawdzić dostęp i odzyskiwanie.** Potwierdzić dostęp z docelowych
  urządzeń i wykonać próbne odtworzenie w izolacji przy użyciu zapisanego
  materiału odzyskiwania. Przypisać klucz do generacji kopii i zachować stare
  klucze tak długo, jak są potrzebne do odtworzenia przechowywanych kopii.
  Po zmianie klucza sprawdzić odtworzenie z nowej kopii. Zapewnić niezależną
  kopię awaryjną kluczowego materiału również na wypadek utraty dostępu do sejfu.
- [ ] **P08.5 — Uporządkować wcześniejsze miejsca przechowywania.** Po odbiorze
  importu ustalić wyłączenie zapisywania haseł przez Chrome i usunięcie zbędnych
  kopii z przeglądarki/luźnych plików. Zachować pliki potrzebne działającym usługom
  i uzgodnioną kopię awaryjną. Zaktualizować prywatną dokumentację lokalizacji
  oraz sposobu odzyskiwania, bez wartości sekretów.

Bitwarden Password Manager służy do dostępu operatora. Aplikacje i CI pobierają
swoje sekrety z przeznaczonych dla nich magazynów i konfiguracji. Klucze sprzętowe
pozostają na urządzeniu, a własny kod odzyskiwania 2FA Bitwardena jest dostępny
poza sejfem. [Klucze SSH w Bitwardenie](https://bitwarden.com/help/about-ssh/) ·
[Dostęp aplikacji do sekretów](https://bitwarden.com/help/machine-accounts/)

**Zadanie jest ukończone**, gdy konto i dostęp awaryjny są skonfigurowane,
uzgodnione poświadczenia przeniesione i poddane rotacji, odtworzenie sprawdzone,
a tymczasowe eksporty usunięte. Prywatna checklista zawiera status pozostałych
braków oraz lokalizacje i sposób użycia kopii wykonawczych oraz awaryjnych.
Szacunek czasu ustalimy po inwentaryzacji.

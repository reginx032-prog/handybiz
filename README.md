# HANDYBIZ

Statyczne strony HTML, CSS i JavaScript oraz funkcja Vercel do konfiguracji formularzy. Podgląd i testy korzystają z Node.js 22 lub nowszego.

## Podgląd i publikacja

- `node tools/preview.cjs` buduje stronę i uruchamia podgląd pod adresem `http://127.0.0.1:4173/`. Po edycji uruchom polecenie ponownie. Zmienna `PORT` pozwala wybrać inny port.
- `node tools/build-site.cjs` tworzy od nowa katalog `dist/`. Trafiają do niego strony z `sitemap.xml`, ich zasoby, mapa witryny oraz pliki dla robotów. Nową publiczną podstronę dodaj do mapy. Zasoby ładowane wyłącznie przez JavaScript wymagają jawnego uwzględnienia w skrypcie budującym.
- Na Vercelu konfigurację publikacji, nagłówki bezpieczeństwa i okres ważności zasobów definiuje `vercel.json`. Katalogiem publikacji jest `dist/`. Pliki CSS i JS otrzymują w nazwie skrót zawartości. Zmiana pliku powoduje pobranie nowej wersji. Pozostałe skrypty i style przeglądarka może przechowywać przez rok.

## Formularze

- Trzy formularze wysyłają dane z przeglądarki bezpośrednio do Web3Forms. Konto dostawcy określa adres odbiorcy. Do funkcji `/api/form-config` trafia wyłącznie zapytanie GET o publiczny identyfikator. Funkcja nie odbiera danych klienta.
- Zmienna środowiskowa `WEB3FORMS_ACCESS_KEY` przechowuje publiczny identyfikator Web3Forms. W Vercel ustaw ją w projekcie przed publikacją dla Production i osobno dla używanych środowisk podglądu. Brak poprawnego identyfikatora zatrzyma produkcyjny build. Przy zmianie wartości utwórz ponowne wdrożenie.
- Lokalnie identyfikator czyta serwer podglądu z pomijanego przy publikacji pliku `.env.local`. Formularze wymagają podglądu HTTP. Samo otwarcie pliku HTML z dysku nie uruchamia funkcji. Nigdy nie przypisuj tej zmiennej prywatnego hasła ani tokenu do konta.
- Filtry poczty tymczasowej, telefonu i ukryte pole chronią formularz w przeglądarce. Za filtrowanie zgłoszeń kierowanych wprost do Web3Forms odpowiada dostawca. Test dostarczenia poczty wymaga sprawdzenia skrzynki po wdrożeniu.

## Utrzymanie

- Po zmianie menu w `partials/offer-menu.html` uruchom `node tools/sync-offer-menu.cjs`. Dla stopki służy do tego `node tools/sync-footer.cjs`. Odnośniki są dostępne w statycznym HTML.
- `node tools/check-site.cjs` sprawdza kalkulator, konfigurację formularzy, wspólne menu, kotwice, metadane i pliki publiczne. Skrypt budujący weryfikuje także typowe wzorce danych prywatnych i nadaje plikom CSS oraz JS wersje wynikające z ich zawartości.
- Kalkulator pozwala wybrać wielkość firmy i połączyć do 18 różnych zadań. Dla każdego zadania liczy osobno czas i liczbę osób, a kwoty okresowe zaokrągla po zsumowaniu minut. Stawka za godzinę jest wspólna. Wybranie co najmniej jednego zadania typu `agent` wyłącza wszystkie opłaty za programy w całej symulacji. Wtedy kalkulator zestawia pełny koszt zatrudnienia jednej osoby z wdrożeniem i 12 miesiącami obsługi agenta. Tego porównania nie dodajemy do wartości odzyskanego czasu. Przy pozostałych zadaniach programy są przypisane do wykonywanych czynności. Wspólny abonament liczy się raz, a domyślna liczba kont odpowiada największej grupie korzystającej z danego programu. Własne kwoty licencji rozliczanych na osobę skalują się proporcjonalnie. Każdy program domyślnie zostaje. Obniżki opłat są niezależne od wartości czasu pracy. Wycena pozwala porównać ich sumę z kosztem wdrożenia i obsługi przez 12 miesięcy. Osobny scenariusz porównuje agenta z jednym etatem. Cenniki i profile w `kalkulator.js`, stawki początkowe i etykiety w `kalkulator-kosztow.html` oraz testy w `tools/check-site.cjs` aktualizuj razem. Obliczenia są lokalne, bez zapisywania ani wysyłania kwot.

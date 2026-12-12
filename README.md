# HANDYBIZ

Statyczne strony HTML, CSS i JavaScript. Podgląd i testy korzystają z Node.js 22 lub nowszego.

## Podgląd i publikacja

- `node tools/preview.cjs` buduje stronę i uruchamia podgląd pod adresem `http://127.0.0.1:4173/`. Po edycji uruchom polecenie ponownie. Zmienna `PORT` pozwala wybrać inny port.
- `node tools/build-site.cjs` tworzy od nowa katalog `dist/`. Trafiają do niego strony z `sitemap.xml`, ich zasoby, mapa witryny oraz pliki dla robotów. Nową publiczną podstronę dodaj do mapy. Zasoby ładowane wyłącznie przez JavaScript wymagają jawnego uwzględnienia w skrypcie budującym.
- Na Vercelu konfigurację publikacji, przekierowanie `/index.html` na `/`, nagłówki bezpieczeństwa i okres ważności zasobów definiuje `vercel.json`. Katalogiem publikacji jest `dist/`. Skrypty, style, fonty i wybrane grafiki mają w nazwie skrót zawartości. Przeglądarka może je przechowywać przez rok. Zmiana zasobu aktualizuje również nazwę zależnego arkusza stylów.
- Font Inter i jego licencja znajdują się w `assets/fonts/`. Warianty obrazów dla mniejszych ekranów są w `assets/responsive/`. Wygląd sprawdzaj przez lokalny serwer HTTP, aby przeglądarka mogła poprawnie wczytać fonty.

## Formularze

- Formularze na stronie głównej, w kontakcie i na stronie konsultacji wysyłają dane z przeglądarki bezpośrednio do Web3Forms. Publikacja nie wymaga funkcji serwerowej ani zmiennych środowiskowych.
- Pole `access_key` to [publiczny identyfikator odbiorcy Web3Forms](https://docs.web3forms.com/getting-started/troubleshooting). Nigdy nie umieszczaj w nim hasła ani prywatnego tokenu. Przy zmianie odbiorcy zaktualizuj pole we wszystkich trzech formularzach i skrót SHA-256 identyfikatora w `recipientHash` w pliku `tools/build-site.cjs`. Budowanie sprawdza poprawność odbiorcy i adresu wysyłki.
- [Filtr antyspamowy Web3Forms](https://docs.web3forms.com/getting-started/customizations/spam-protection) działa po stronie dostawcy. W przeglądarce sprawdzamy dodatkowo ukryte pole botcheck, adres e-mail i numer telefonu.
- W panelu Web3Forms w sekcji **Block Spam** pozostaw wyłączony wymóg interaktywnej weryfikacji. Po zmianie konfiguracji sprawdź dostarczenie wiadomości do skrzynki.

## Asystent HANDYBIZ

Skrypt budujący wstawia `partials/chat.html` i tworzy indeks odpowiedzi z publicznych opisów usług, profili agentów i FAQ. Pomija podstrony z formularzem. Chmurka pojawia się dopiero po przewinięciu sekcji z głównym nagłówkiem strony. Na stronie głównej i w kalkulatorze znika, kiedy widać pola do wypełnienia.

Po otwarciu okna przeglądarka pobiera indeks i moduł `chat-answers.js`. Dopasowanie pytań odbywa się lokalnie. Zamknięcie okna usuwa rozmowę. Do formularza trafia wyłącznie wybrany temat. Wiadomość wysyła użytkownik.

Przy zmianie oferty sprawdź też skrócone opisy, powiązania nagłówków i warianty angielskie w `chat-answers.js`. Nowe tematy powinny mieć odpowiednik w formularzu kontaktowym i w `inquiry-draft.js`.

## Utrzymanie

- Po zmianie menu w `partials/offer-menu.html` uruchom `node tools/sync-offer-menu.cjs`. Dla stopki służy do tego `node tools/sync-footer.cjs`. Odnośniki są dostępne w statycznym HTML.
- `node tools/check-site.cjs` sprawdza kalkulator, konfigurację formularzy, wspólne menu, kotwice, metadane i pliki publiczne. Skrypt budujący sprawdza typowe wzorce danych prywatnych. Pytania i odpowiedzi w JSON-LD generuje bezpośrednio z widocznych elementów `details` w sekcji `#faq`.
- Kalkulator pozwala wybrać wielkość firmy i połączyć do 18 różnych zadań. Dla każdego zadania liczy osobno czas i liczbę osób, a kwoty okresowe zaokrągla po zsumowaniu minut. Stawka za godzinę jest wspólna. Wybranie co najmniej jednego zadania typu `agent` wyłącza wszystkie opłaty za programy w całej symulacji. Wtedy kalkulator zestawia pełny koszt zatrudnienia jednej osoby z wdrożeniem i 12 miesiącami obsługi agenta. Tego porównania nie dodajemy do wartości odzyskanego czasu. Przy pozostałych zadaniach programy są przypisane do wykonywanych czynności. Wspólny abonament liczy się raz, a domyślna liczba kont odpowiada największej grupie korzystającej z danego programu. Własne kwoty licencji rozliczanych na osobę skalują się proporcjonalnie. Każdy program domyślnie zostaje. Obniżki opłat są niezależne od wartości czasu pracy. Wycena pozwala porównać ich sumę z kosztem wdrożenia i obsługi przez 12 miesięcy. Osobny scenariusz porównuje agenta z jednym etatem. Cenniki i profile w `kalkulator.js`, stawki początkowe i etykiety w `kalkulator-kosztow.html` oraz testy w `tools/check-site.cjs` aktualizuj razem. Obliczenia są lokalne, bez zapisywania ani wysyłania kwot.

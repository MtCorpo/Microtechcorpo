# MTC OS — Global Agent i centrum wiedzy MicroTechCorpo

Status: zatwierdzony zakres projektu; dokument architektury i etapowania.
Projekt Google Cloud/Firebase: `formal-strategy-8zp2g`.
Frontend pozostaje na GitHub Pages. Nie zmieniamy wyglądu ani paneli logowania.

## Cel

MTC OS ma stać się centralnym, wielojęzycznym agentem operacyjnym i obsługi klienta dla ekosystemu MicroTechCorpo. Ma odpowiadać na podstawie aktualnych, wskazanych źródeł, analizować rynek, rozpoznawać dokumenty i zdjęcia, współpracować z agentami diagnostycznymi oraz odróżniać informacje wewnętrzne od publicznych.

Nie zakładamy nieograniczonego dostępu do danych ani bezbłędności modelu. Każda istotna odpowiedź ma wskazywać źródło, datę aktualizacji i poziom pewności. Brak danych ma być komunikowany wprost.

## Stan obecny — ustalenia z kodu

- `src/components/MtcAiDrawer.tsx` wysyła żądanie do `/api/mtc-analyze`.
- `server.ts` zawiera Express API dla analizy AI, health check i synchronizacji GitHub.
- Obecny workflow `.github/workflows/deploy.yml` buduje i publikuje wyłącznie statyczny frontend na GitHub Pages; nie uruchamia `server.ts`. W efekcie endpoint AI nie ma działającego hosta w tym wdrożeniu.
- `src/firebase.ts` konfiguruje Firebase Auth i Firestore. `GoogleAuthProvider` obsługuje logowanie Google, ale samo logowanie nie daje uprawnień do czytania plików Drive, Gmaila, Kalendarza ani Arkuszy.
- Obecny prompt serwera jest krótki i opiera się głównie na danych przekazanych z formularza. Nie ma jeszcze indeksu wiedzy z dysków, wersjonowania źródeł, wyszukiwania semantycznego ani synchronizacji zmian.
- W kodzie serwera ustawiono model `gemini-helium`; przed ponownym uruchomieniem API należy zweryfikować model i sposób wywołania z aktualną dokumentacją Gemini API, a następnie wykonać test integracyjny.

## Docelowa architektura

1. **Frontend** — obecna aplikacja GitHub Pages; zachować wygląd, logowanie i istniejące moduły. Panel AI może korzystać z nowego adresu API przez konfigurację środowiskową.
2. **Backend** — Express/Node.js na Google Cloud Run w projekcie `formal-strategy-8zp2g`. To backend obsługuje Gemini, konektory Google, indeksowanie, uprawnienia, historię i agentów.
3. **Sekrety** — Secret Manager dla klucza Gemini, OAuth client secret, kluczy integracyjnych i innych sekretów. Żadnych sekretów w Vite/frontend ani w repozytorium.
4. **Dane i indeks** — Firestore jako rejestr źródeł, statusów synchronizacji, uprawnień, zadań i metadanych. Treści dokumentów i fragmenty indeksu przechowywać z kontrolą dostępu; dobrać magazyn wektorowy dopiero po pomiarze skali i kosztu.
5. **Synchronizacja** — Drive Changes API / powiadomienia, kolejka zadań i okresowy rekonsyliacyjny skan. Powiadomienia uruchamiają szybkie odświeżenie, a harmonogram wykrywa zdarzenia pominięte lub wygasłe kanały. Nie obiecywać natychmiastowości dla każdego źródła.
6. **Agenci** — orkiestrator deleguje zadania do wyspecjalizowanych agentów, ale wspólna warstwa uprawnień i źródeł pozostaje nadrzędna.

## Źródła i konektory

### Etap podstawowy — dokumenty i dane projektowe
- Google Drive: wskazane przez administratora dyski i foldery; wyszukiwanie, metadane, pobieranie treści i wersji.
- Google Docs: biznesplany, umowy, regulaminy, opisy i dokumentacja.
- Google Sheets: ceny, koszty, cenniki, prognozy, budżety, zestawienia i statusy produktów.
- Repozytoria GitHub MtCorpo: README, pliki konfiguracyjne, katalogi produktów, dokumentacja, zmiany i workflow.
- Firebase/Firestore: tylko dozwolone kolekcje i rekordy aplikacji, z zachowaniem reguł bezpieczeństwa.

### Etap rozszerzony — komunikacja i kalendarz
- Gmail: początkowo tylko wyszukiwanie/odczyt wiadomości z wyraźnie wskazanych etykiet lub skrzynki. Wysyłka, odpowiedzi, usuwanie i zmiana etykiet wyłącznie po osobnym zatwierdzeniu.
- Calendar: odczyt terminów i zadań po udzieleniu zakresu OAuth; tworzenie i zmiany wydarzeń dopiero po zatwierdzeniu.
- Inne dyski lub lokalne foldery: wymagają osobnego, jawnego źródła dostępu (np. synchronizowanego folderu Drive lub kontrolowanego agenta synchronizującego). Sama aplikacja internetowa nie może samodzielnie przeglądać prywatnego dysku komputera.

## Rozpoznawanie zdjęć i opisów w folderach

Dla każdego wskazanego folderu:
1. pobrać listę plików, identyfikatory, nazwy, typy MIME, opisy, folder nadrzędny, datę modyfikacji i wersję;
2. wykryć zdjęcia oraz dokumenty opisujące produkty, lokale, projekty lub elementy wyposażenia;
3. wykonać OCR i analizę obrazu (co jest widoczne, cechy produktu, tekst na zdjęciu; bez zgadywania niewidocznych parametrów);
4. powiązać zdjęcie z opisem na podstawie folderu, nazw, metadanych, identyfikatorów i treści dokumentów;
5. zachować link do oryginału, źródło opisu, datę analizy i poziom dopasowania;
6. przy niejednoznacznym dopasowaniu poprosić administratora o wskazanie właściwego opisu zamiast tworzyć fałszywe połączenie.

## Wielojęzyczność

- wykrywanie języka pytania i odpowiedź w tym samym języku;
- tłumaczenia opisów, ofert, dokumentów i odpowiedzi z zachowaniem liczb, walut, nazw własnych, warunków prawnych i jednostek;
- wersja oryginalna i tłumaczenie przechowywane oddzielnie;
- dla umów i treści prawnych tłumaczenie oznaczone jako robocze, z ostrzeżeniem o konieczności weryfikacji prawnej;
- testy jakości dla polskiego, angielskiego, niemieckiego, francuskiego, hiszpańskiego i kolejnych języków dodawanych na podstawie popytu.

## Agenci specjalistyczni

- **Knowledge & Research** — wyszukiwanie i synteza wiedzy z dokumentów, repozytoriów i źródeł internetowych.
- **Business Plan Analyst** — analiza biznesplanów, założeń, przepływów, rentowności, ryzyk i sprzeczności między wersjami.
- **Product & Pricing** — katalog produktów, ceny, koszty, marże, warianty i zmiany; odróżnia dane zatwierdzone od szacunków.
- **Market Intelligence** — konkurencja, popyt, ceny rynkowe, trendy, regulacje i źródła z datą sprawdzenia.
- **Legal & Compliance** — lista wymogów i ryzyk według kraju; nie przedstawia odpowiedzi AI jako opinii prawnej.
- **Translation & Localization** — tłumaczenie i lokalizacja językowa oraz rynkowa.
- **Customer Support** — publiczne informacje o projektach, produktach, ofertach, zasadach i kontakcie; przekazywanie trudnych spraw do administratora.
- **System Diagnostics** — współpraca z istniejącymi agentami diagnostycznymi MTC OS, raporty o stanie aplikacji, błędach, linkach, API, synchronizacji i niezgodnościach.
- **Operations & Finance** — koszty, budżety, prognozy, granty, rozliczenia i raporty, z ograniczeniem dostępu do danych finansowych.

## Dwa rozdzielone tryby wiedzy

### Wewnętrzny — administrator i upoważnieni operatorzy
Może korzystać z biznesplanów, kosztów, umów, marż, dokumentów roboczych, raportów i danych operacyjnych zgodnie z przyznanymi rolami.

### Publiczny — zainteresowani klienci i partnerzy
Widzą wyłącznie zatwierdzone opisy projektów, produkty, ceny publiczne, ofertę, FAQ i dane kontaktowe. Nie mogą uzyskać dostępu do prywatnych biznesplanów, danych osobowych, kosztów wewnętrznych, nieopublikowanych umów ani sekretów.

## Standard odpowiedzi i kontrola jakości

Każda odpowiedź oparta na wiedzy MTC powinna zawierać:
- wniosek lub odpowiedź;
- źródła (nazwa pliku/projektu, link, wersja lub data modyfikacji);
- datę ostatniej synchronizacji;
- rozróżnienie: POTWIERDZONE / SZACUNEK / BRAK DANYCH / WYMAGA WERYFIKACJI;
- założenia, ryzyka i następny krok.

Dla cen i kosztów priorytet ma zatwierdzony cennik/arkusz lub rekord produktu, nie swobodna odpowiedź modelu. Przy sprzecznych dokumentach agent pokazuje obie wersje i daty. Nie wolno samodzielnie zmieniać cenników, umów, rekordów ani wysyłać wiadomości bez uprawnienia i zatwierdzenia.

## Bezpieczeństwo i prywatność

- OAuth 2.0 po stronie serwera, z minimalnymi zakresami i stopniowym proszeniem o dostęp.
- Oddzielne role administratora, pracownika, klienta i agenta.
- Użytkownik wybiera foldery i źródła, do których agent ma dostęp.
- Tokeny odświeżania przechowywane szyfrowane; możliwość odłączenia źródła i unieważnienia dostępu.
- Dziennik audytowy: kto, kiedy i do jakiego źródła uzyskał dostęp oraz jakie działanie wykonał.
- Dane klientów nie mogą mieszać się z wewnętrznym indeksem biznesowym.
- Gmail i Calendar są opcjonalne; nie są wymagane do uruchomienia analizy biznesplanów z Drive.
- Żadnych automatycznych płatności, wysyłek, podpisów, zmian prawnych lub publikacji bez osobnego zatwierdzenia.

## Etapy wdrożenia

### 1. Uruchomienie stabilnego API
- przenieść backend z niedziałającej ścieżki Pages na Cloud Run;
- skonfigurować sekrety, CORS, uwierzytelnianie i health checks;
- zweryfikować aktualny model Gemini i SDK;
- testy endpointu, błędów, limitów i logowania;
- skonfigurować frontend do używania adresu API bez zmiany wyglądu.

### 2. Google Drive — pierwsze źródło wiedzy
- skonfigurować OAuth web-server i zgody;
- dodać wybór folderów/dysków;
- indeksować Docs, PDF, DOCX, XLSX/Sheets, prezentacje i zdjęcia;
- zapisać źródła, wersje, linki, daty i status indeksowania;
- wykonać synchronizację początkową oraz przyrostową.

### 3. Analiza biznesplanów i produktów
- grupować dokumenty według projektów;
- wyciągać budżety, ceny, koszty, przychody, marże, harmonogramy, ryzyka i założenia;
- porównywać wersje i oznaczać rozbieżności;
- generować raporty z odnośnikami do źródeł.

### 4. Agenci, rynek i diagnostyka
- uruchomić agentów specjalistycznych;
- dodać kontrolowane wyszukiwanie rynku i regulacji;
- zintegrować wyniki z diagnostyką MTC OS;
- harmonogramy oraz alerty dla zmian, błędów i nieaktualnych danych.

### 5. Obsługa klienta i pozostałe aplikacje Google
- osobna baza wiedzy publicznej;
- wielojęzyczny asystent klienta;
- eskalacja do człowieka;
- opcjonalne Gmail/Calendar po osobnej zgodzie;
- testy bezpieczeństwa i testy odpowiedzi w wielu językach.

## Konfiguracja wymagana w Google Cloud

Projekt docelowy: `formal-strategy-8zp2g`.

Do wykonania w konsoli Google Cloud:
- włączyć Cloud Run, Cloud Build, Artifact Registry, Secret Manager, Drive API, Docs API i Sheets API;
- skonfigurować ekran zgody OAuth oraz klienta typu Web application;
- dodać dokładny adres callback Cloud Run do autoryzowanych URI;
- dodać sekrety Gemini i OAuth do Secret Manager;
- nadać usłudze Cloud Run tylko wymagane role IAM;
- skonfigurować Pub/Sub lub inne mechanizmy powiadomień i harmonogram rekonsyliacji.

Nie umieszczamy client secret, refresh tokenów ani klucza Gemini w repozytorium. Sam identyfikator OAuth z konfiguracji Firebase nie zastępuje OAuth client secret dla serwera.

## Kryteria odbioru

- panel AI odpowiada przez działający backend i ma czytelny status połączenia;
- agent znajduje wskazany biznesplan i podaje odnośnik do źródła;
- agent porównuje liczby z dokumentów bez dopisywania brakujących danych;
- dodanie/zmiana pliku w podłączonym folderze aktualizuje indeks i historię synchronizacji;
- zdjęcie zostaje powiązane z opisem tylko przy wystarczającej pewności;
- pytanie klienta nie ujawnia danych wewnętrznych;
- odpowiedzi wielojęzyczne zachowują liczby, waluty i warunki;
- awaria konektora lub brak uprawnień jest zgłaszana, a nie ukrywana;
- wszystkie zmiany są testowane przed uznaniem ich za wdrożone.

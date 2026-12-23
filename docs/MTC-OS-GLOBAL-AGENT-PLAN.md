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


---

# Strategia globalnej sieci MK Express, hubów, lokali i usług licencyjnych

## 1. Model rozwoju — zasada nadrzędna

MK Express jest warstwą logistyczno-usługową, która może działać na rynkach globalnych w zakresie dozwolonym przez lokalne prawo. Sieć należy rozwijać w dwóch równoległych modelach:

1. **Własna infrastruktura MK Express** — huby, lokale śniadaniowe, punkty odbioru, flota niskoemisyjna/zeroemisyjna, rowery cargo, obsługa lokalna i własna aplikacja.
2. **Ekspansja licencyjna i partnerska** — większe miasta i rynki o wysokich kosztach wejścia obsługiwane przez lokalnych licencjobiorców, apteki, licencjonowane punkty CBD/THC tam, gdzie jest to legalne, kliniki, operatorów medycznych i lokalnych partnerów dostaw.

Własna sieć ma budować standard, jakość, technologię i logistykę. Model licencyjny ma umożliwiać szybsze wejście na duże rynki bez konieczności posiadania każdego lokalu i zatrudniania całej lokalnej załogi przez MTC.

**Nie otwieramy lokalu ani nie publikujemy oferty medycznej lub CBD/THC, dopóki agent prawny nie potwierdzi dopuszczalności konkretnego modelu w danym kraju, regionie i gminie.** Legalność produktu, sprzedaży, reklamy, dostawy, teleporady, magazynowania, wieku klienta i lokalizacji należy sprawdzać oddzielnie.

## 2. Polska — plan startowy 50 hubów

### Założenie bazowe

- 16 województw.
- 3 huby planowane na województwo = 48 hubów.
- 2 dodatkowe huby elastyczne/rezerwowe = 50 hubów łącznie.
- Każdy hub koordynuje 3 lokale/punkty MK Express.
- Docelowo: 50 hubów × 3 lokale = **150 lokali/punktów**.
- Model lokalizacji ma obejmować miasta średniej wielkości, mniejsze miasta i gminy w zasięgu obsługi. Przedziały 60–100 tys. mieszkańców są jednym z segmentów do analizy, a nie sztywnym warunkiem otwarcia.
- Hub nie musi leżeć w największym mieście województwa. Ma obsługiwać możliwie duży, spójny obszar bez niepotrzebnego nakładania się tras i stref dostaw.

### Rozmieszczenie

Trzy huby w województwie nie mogą być rozmieszczane automatycznie według równych odległości. Agent geolokalizacyjny powinien najpierw wyznaczyć klastry popytu, a następnie ocenić:
- gęstość mieszkańców i gospodarstw domowych;
- liczbę mieszkańców w zasięgu dojazdu;
- czas dojazdu samochodem, rowerem i transportem publicznym;
- gęstość lokali gastronomicznych, sklepów, aptek, placówek medycznych i konkurencji;
- dostępność lokali, magazynów, parkingów, ładowania i dostaw;
- natężenie ruchu, bariery terenowe, rzeki, linie kolejowe i granice administracyjne;
- sezonowość, ruch turystyczny, kampusy, strefy przemysłowe i biurowe;
- koszty najmu, personelu, energii, podatków, pozwoleń i adaptacji;
- ryzyko powodzi, pożarów, upałów, przerw energetycznych i innych zdarzeń;
- lokalne ograniczenia planistyczne, sanitarne, środowiskowe, drogowe i reklamowe.

Agent powinien rekomendować lokalizację wraz z uzasadnieniem, punktacją, mapą obszaru obsługi, konkurencją, szacowanym popytem, kosztami i listą pozwoleń. Nie może uznawać punktu za zatwierdzony wyłącznie na podstawie atrakcyjnego adresu.

### Reguła niekolizyjności

Trzy lokale przypisane do jednego hubu mają uzupełniać się, a nie walczyć o tych samych klientów:
- wyznaczyć strefy podstawowe i strefy nakładania;
- mierzyć czas dostawy, a nie tylko promień w kilometrach;
- ograniczać kanibalizację sprzedaży między lokalami;
- przydzielać zamówienie do najkorzystniejszego punktu według dostępności, czasu, kosztu i obciążenia;
- dopuszczać kontrolowane nakładanie stref tam, gdzie popyt jest wysoki lub występuje szczyt sezonowy;
- pokazywać administratorowi konflikty lokalizacyjne i proponować alternatywy.

## 3. Flota i mikromobilność — założenie planistyczne

Do modelowania pierwszego etapu przyjąć roboczo:
- **250 pojazdów** w planie floty;
- około **200 pojazdów miejskich** w podstawowej obsłudze dostaw i logistyki;
- **250 rowerów cargo** jako osobna pula mikromobilności;
- pojazdy i rowery rozdzielone pomiędzy huby według popytu, topografii, czasu dostawy, sezonu i dostępności ładowania.

Wartości są założeniami planistycznymi użytkownika, a nie potwierdzonym zamówieniem ani zatwierdzonym budżetem. Agent finansowy ma przygotować warianty zakupu, leasingu, najmu, partnerstwa flotowego i etapowania. Wymagane są kalkulacje całkowitego kosztu posiadania, ubezpieczenia, serwisu, baterii, ładowania, przestojów i wartości rezydualnej.

Każdy hub powinien otrzymać przydział floty na podstawie realnej liczby zamówień. Nie należy mechanicznie dzielić pojazdów po równo pomiędzy 50 hubów.

## 4. Model zatrudnienia i kurierów

System ma rozdzielać trzy grupy:
1. pracownicy własni MK Express i operatorów hubów;
2. kurierzy współpracujący na podstawie lokalnie dopuszczalnych umów;
3. kurierzy platform zewnętrznych i partnerów dostawczych, np. Uber Eats, Pyszne.pl lub odpowiedniki regionalne — wyłącznie po potwierdzeniu dostępności, warunków i umowy na danym rynku.

### Wstępny model zatrudnienia dla Polski

Dla 150 lokali należy liczyć obsadę na podstawie godzin otwarcia, liczby zmian i minimalnej obsady na zmianę. Przykład planistyczny: 2 osoby jednocześnie na zmianie, 2 zmiany dziennie, 7 dni w tygodniu oznaczają 224 roboczogodziny tygodniowo na lokal, czyli 5,6 etatu przy 40 godzinach tygodniowo. Po doliczeniu urlopów, chorobowego, szkoleń i rezerwy operacyjnej daje to około 6–7 etatów na lokal.

| Obszar | Założenie planistyczne |
|---|---:|
| 150 lokali × 6–7 etatów | 900–1 050 etatów |
| 50 hubów × 2–4 osoby operacyjne | 100–200 etatów |
| Obsada pojazdów — jedna lub dwie zmiany | 250–500 stanowisk kierowców/kurierów |
| 250 rowerów cargo — zależnie od wykorzystania | około 300–400 stanowisk kurierskich przy współczynniku 1,2–1,6 osoby na rower dziennie |
| Centrala, dyspozytornia, serwis, HR, jakość i wsparcie | do wyliczenia po określeniu godzin i poziomu outsourcingu |

Powyższe pozycje są modelem obciążenia, nie gotową deklaracją liczby etatów. Nie wolno ich sumować bez korekty, ponieważ część kurierów może obsługiwać kilka punktów, a część dostaw będzie realizowana przez partnerów zewnętrznych. Agent HR ma przygotować trzy scenariusze: własna załoga, model mieszany i maksymalny outsourcing kurierski.

### Aplikacja i zakładka „Praca”

- osobna zakładka **Praca / Kurierzy / Partnerzy**;
- osobne ogłoszenia dla pracowników lokali, kierowców EV, kurierów rowerowych, dyspozytorów, techników, personelu medycznego i operatorów licencyjnych;
- ogłoszenia mają mieć lokalizację, zakres obowiązków, rodzaj współpracy, wymagane uprawnienia, widełki wynagrodzenia jeśli zatwierdzone, język i status rekrutacji;
- system nie może pokazywać danych prywatnych pracowników na publicznej mapie;
- pracownik może udostępnić status dostępności tylko w czasie aktywnej zmiany i zgodnie z polityką prywatności.

## 5. Model ekspansji globalnej

Każdy kraj przechodzi przez ten sam proces oceny, ale otrzymuje własny model wejścia. Nie zakłada się, że struktura polska może być kopiowana bez zmian do innego państwa.

### Faza A — analiza kraju
- wielkość rynku, siła nabywcza, urbanizacja, demografia i infrastruktura;
- dostępność lokali, dostawców, pracowników, kurierów i flot;
- podatki, forma prawna, zatrudnienie, franczyza/licencjonowanie i ochrona konsumenta;
- regulacje żywnościowe, sanitarne, transportowe, środowiskowe i energetyczne;
- przepisy dotyczące telemedycyny, praktyki lekarskiej, pielęgniarskiej, recept, aptek i danych medycznych;
- odrębna ocena CBD, konopi medycznych, THC, reklamy, importu, magazynowania, sprzedaży i dostawy;
- ograniczenia dla zagranicznych podmiotów i wymagania lokalnego licencjobiorcy.

### Faza B — wybór modelu wejścia
- **Własny hub i lokale** — gdy rynek, koszty, prawo i dostępność personelu uzasadniają inwestycję.
- **Licencja/operator lokalny** — gdy rynek jest duży, ale wymaga lokalnej koncesji, partnera lub kapitału.
- **Partnerstwo z istniejącym operatorem** — gdy infrastruktura już istnieje i współpraca jest bezpieczniejsza ekonomicznie.
- **Platforma cyfrowa bez własnego lokalu** — gdy usługi informacyjne, rezerwacyjne lub logistyczne są dozwolone, ale własna sprzedaż lub placówka nie jest dopuszczalna.
- **Brak wejścia / obserwacja rynku** — gdy ryzyko prawne, ekonomiczne lub bezpieczeństwa jest zbyt wysokie.

### Faza C — ekspansja w dużych aglomeracjach
W metropoliach i krajach o rynku wielokrotnie większym od Polski agent ma porównywać:
- jeden hub centralny i kilka stref satelitarnych;
- wiele mniejszych hubów;
- sieć licencjobiorców;
- partnerów kurierskich i platformy dostawcze;
- punkty apteczne i medyczne prowadzone przez lokalnie uprawnione podmioty.

Założenie dwóch lub większej liczby punktów CBD/THC w dużym mieście może być rozpatrywane wyłącznie jako wariant warunkowy. Liczba punktów zależy od prawa, licencji, limitów lokalizacyjnych, popytu i zgód. W niektórych krajach dopuszczalny będzie tylko model medyczny, w innych wyłącznie CBD, a w innych żaden z tych modeli.

### Faza D — wzrost etapowy
- najpierw pilotaż w ograniczonej liczbie regionów;
- pomiar popytu, kosztu pozyskania klienta, czasu dostawy, marży, reklamacji i retencji;
- dopiero po osiągnięciu progów KPI uruchamianie kolejnych lokali;
- licencjobiorca nie może otworzyć kolejnego punktu bez przejścia kontroli lokalizacji i prawa;
- agent ma przedstawiać wariant ostrożny, bazowy i przyspieszony.

## 6. Globalna platforma medyczno-pielęgniarska

Platforma MMT ma być warstwą technologiczną i partnerską, a świadczenia medyczne wykonują wyłącznie uprawnieni lokalni profesjonaliści i podmioty.

Zakres do oceny prawnej i wdrożenia:
- wyszukiwanie lokalnych lekarzy, pielęgniarek, klinik, aptek i placówek;
- teleporady i wideokonsultacje tam, gdzie są prawnie dopuszczalne;
- rezerwacja wizyt stacjonarnych i domowych;
- opieka pielęgniarska, wizyty kontrolne i koordynacja opieki;
- cyfrowe przypomnienia, dokumenty i obsługa pacjenta zgodnie z lokalnym prawem;
- dostawy produktów medycznych przez uprawnione apteki i przewoźników;
- oddzielne procedury dla recept, produktów kontrolowanych, łańcucha chłodniczego i identyfikacji pacjenta.

### Minimalna sieć partnerska
- cel: co najmniej 2 zweryfikowanych partnerów kurierskich w każdym kraju, w którym prawo i ekonomia pozwalają na uruchomienie dostaw;
- jeśli dwóch partnerów nie ma, rynek otrzymuje status „ograniczona gotowość”, a agent wskazuje lukę;
- partnerzy medyczni, pielęgniarscy i apteczni są weryfikowani oddzielnie od zwykłych kurierów;
- dostawa leków, recept i produktów kontrolowanych wymaga osobnego sprawdzenia licencji, łańcucha odpowiedzialności i warunków transportu.

MTC nie może sugerować, że sama platforma jest apteką, kliniką lub świadczeniodawcą, jeśli nie posiada wymaganych zezwoleń. Odpowiedzialność kliniczna pozostaje po stronie licencjonowanego świadczeniodawcy.

## 7. Geolokalizacyjny konfigurator lokali i sieci

Konfigurator ma być jednym z głównych narzędzi MTC OS. Dla wybranego kraju, regionu, miasta lub gminy powinien:

1. pobrać granice administracyjne, siatkę ludności, dane transportowe i warstwy ryzyka z legalnych źródeł;
2. wykryć najlepsze obszary dla hubów i lokali MK Express;
3. osobno ocenić lokale gastronomiczne, punkty odbioru, apteki, kliniki, punkty CBD/THC i infrastrukturę ładowania;
4. przeprowadzić kontrolę regulacyjną dla dokładnej kategorii punktu;
5. porównać koszty najmu, personelu, energii, logistyki i konkurencji;
6. zaproponować strefy obsługi, trasy i rozkład floty;
7. wykryć konflikty między punktami, nakładanie się stref, zbyt mały popyt i luki w pokryciu;
8. przygotować raport lokalizacyjny z oceną, mapą, źródłami, datą i warunkami otwarcia;
9. umożliwić porównanie kilku lokalizacji i zapisanie rekomendacji do zatwierdzenia przez administratora.

### Model punktacji lokalizacji

Punktacja 0–100 jest narzędziem porównawczym, nie automatyczną zgodą na otwarcie:
- potencjał popytu i liczba klientów — 25%;
- dostępność i czas obsługi — 20%;
- koszty operacyjne i rentowność — 15%;
- konkurencja i luka rynkowa — 10%;
- dostępność pracowników i partnerów — 10%;
- transport, ładowanie i infrastruktura — 10%;
- ryzyka środowiskowe i odporność operacyjna — 5%;
- gotowość dokumentacyjna i lokalna — 5%.

**Bramka prawna jest nadrzędna wobec punktacji.** Lokalizacja z zakazem lub brakiem wymaganej licencji otrzymuje status BLOKADA, niezależnie od wyniku punktowego.

## 8. System znaczników mapy i ogłoszeń

Mapa MTC OS ma pokazywać różne rodzaje infrastruktury jako odrębne warstwy, z osobnymi ikonami, filtrami i statusami. Nie wolno łączyć wszystkich punktów w jeden znacznik.

### Warstwy mapy

| Warstwa / znacznik | Co pokazuje | Widoczność |
|---|---|---|
| Hub MK Express | centrum operacyjne, magazyn, dyspozytornia | publiczna lokalizacja zatwierdzona + szczegóły wewnętrzne |
| Lokal MK Express własny | lokal śniadaniowy / punkt obsługi | publiczna |
| Lokal MK Express licencyjny | punkt prowadzony przez licencjobiorcę | publiczna po zatwierdzeniu |
| Punkt odbioru / pickup | odbiór zamówień | publiczna |
| Apteka partnerska | apteka z potwierdzonym statusem | publiczna w dozwolonym zakresie |
| Klinika / gabinet | placówka medyczna | publiczna, po weryfikacji licencji |
| Lekarz / pielęgniarka | dostępność profesjonalisty lub usługi | tylko zakres udostępniony i zatwierdzony |
| Punkt CBD | punkt z ofertą CBD dopuszczoną lokalnym prawem | publiczna po weryfikacji |
| Punkt THC / medyczny | licencjonowany punkt w odpowiednim reżimie | publiczna tylko jeśli prawo i licencja pozwalają |
| Hub logistyczny | przeładunek, sortowanie i dyspozycja | zależnie od bezpieczeństwa |
| Stacja ładowania / eko | ładowanie EV i infrastruktura energii | publiczna, jeśli dostępna |
| Kurier aktywny | przybliżona dostępność kuriera na zmianie | tymczasowa, tylko po zgodzie i bez ujawniania prywatnej trasy |
| Partner kurierski | firma/platforma realizująca dostawy | publiczna |
| Ogłoszenie pracy | stanowisko i obszar rekrutacji | publiczna |
| Lokal w analizie | potencjalna lokalizacja, jeszcze nieotwarta | wyłącznie wewnętrzna |
| Lokal zablokowany | konflikt prawny, lokalizacyjny lub operacyjny | wyłącznie wewnętrzna |

### Oddzielenie MTC Work od mapy usług

- MTC Work nie jest znacznikiem lokalu ani hubu usługowego i zostaje usunięty z warstwy punktów usługowych mapy.
- Sam projekt MTC Work pozostaje odrębną aplikacją/obszarem rekrutacji, jeśli administrator nie zdecyduje inaczej.
- Ogłoszenia pracy otrzymują własną warstwę mapy oraz osobną zakładkę „Praca”.
- Nie wolno usuwać ani zmieniać innych aplikacji, kafelków lub paneli bez osobnej dyspozycji.

### Interaktywne szczegóły znacznika

Po kliknięciu znacznika użytkownik widzi odpowiednie dane:
- nazwę i kategorię punktu;
- status: planowany, w weryfikacji, zatwierdzony, otwarty, czasowo zamknięty;
- zakres usług i godziny;
- dostępność dostawy/odbioru;
- informację o operatorze własnym lub licencjobiorcy;
- link do aplikacji lub rezerwacji;
- ograniczenia prawne i informację o zakresie usług;
- datę ostatniej weryfikacji.

Dane wewnętrzne, koszty, umowy, dokładne trasy kurierów i dane osobowe nie mogą być wyświetlane publicznie.

## 9. Role i widoki aplikacji

- **Mapa publiczna** — otwarte lokale, apteki i kliniki partnerskie, punkty odbioru, partnerzy dostaw i ogłoszenia publiczne.
- **Mapa operatora** — jego punkty, strefy obsługi, dostępność floty i zlecenia.
- **Mapa administratora MTC OS** — wszystkie warstwy, projekty, statusy prawne, koszty, konflikty i potencjalne lokalizacje.
- **Zakładka Praca** — oferty zatrudnienia i współpracy; oddzielona od mapy usług.
- **Zakładka Apteki i opieka** — apteki, kliniki, lekarze, pielęgniarki i dostępne usługi, filtrowane według lokalnych uprawnień.
- **Zakładka MK Express** — lokale, dostawy, huby, flota, punkty odbioru i operatorzy.
- **Panel licencjobiorcy** — tylko jego umowy, punkty, dokumenty, wskaźniki i zgłoszenia.

## 10. Agenci odpowiedzialni za sieć

- **GeoLocation & Site Selection Agent** — wyszukiwanie i ranking lokalizacji, geokodowanie, mapy, strefy i konflikty.
- **Local Market Agent** — popyt, demografia, konkurencja, czynsze i lokalne zwyczaje zakupowe.
- **Regulatory Gatekeeper** — prawna bramka otwarcia dla każdej kategorii punktu i każdej usługi.
- **Hub & Fleet Planner** — przydział hubów, pojazdów, rowerów, ładowania i tras.
- **Workforce Planner** — liczba zmian, etatów, kurierów, wymagane uprawnienia i rekrutacja.
- **License Expansion Agent** — wybór operatorów, warunki licencji, kontrola terytoriów i rozwój miast.
- **Medical Network Agent** — weryfikacja partnerów medycznych, pielęgniarskich, klinik i aptek.
- **Courier Network Agent** — weryfikacja operatorów kurierskich, dostępności API, warunków dostaw i zastępczych przewoźników.
- **Map Integrity Agent** — kontrola poprawności znaczników, duplikatów, nieaktualnych punktów, stref i uprawnień.
- **Financial Scenario Agent** — CAPEX, OPEX, cash flow, próg rentowności, leasing, licencje i warianty wzrostu.

## 11. KPI i bramki rozwoju

Każdy hub, lokal i kraj ma raportować co najmniej:
- liczbę zamówień i klientów;
- czas przyjęcia, przygotowania i dostawy;
- koszt dostawy i koszt obsługi zamówienia;
- średnią wartość koszyka i marżę kontrybucyjną;
- wykorzystanie lokalu, pojazdów i rowerów;
- dostępność floty i odsetek awarii;
- reklamacje, zwroty i jakość obsługi;
- rotację pracowników i pokrycie zmian;
- koszt pozyskania klienta i retencję;
- zgodność prawną, ważność licencji i datę kolejnej kontroli;
- rentowność punktu i czas zwrotu nakładów.

Nie zwiększać liczby lokali wyłącznie dlatego, że istnieje wolna lokalizacja. Rozwój przyspiesza dopiero wtedy, gdy poprzedni etap spełnia zatwierdzone KPI, standard obsługi i wymogi prawne.

## 12. Wymagane produkty pracy agenta

Dla każdego województwa w Polsce oraz każdego kolejnego kraju agent ma przygotować:
1. mapę rekomendowanych hubów i 3 przypisanych punktów na hub;
2. mapę stref dostaw i obszarów niepokrytych;
3. listę potencjalnych lokali z rankingiem i uzasadnieniem;
4. listę konkurencji i partnerów;
5. raport prawny według kategorii działalności;
6. plan floty i infrastruktury ładowania;
7. plan zatrudnienia i współpracy kurierskiej;
8. budżet CAPEX/OPEX i scenariusze rentowności;
9. listę ryzyk, blokad i wymaganych pozwoleń;
10. rekomendację: uruchomić pilotaż, rozwijać licencję, korzystać z partnera albo wstrzymać wejście.

Wszystkie liczby mają mieć źródło lub jawne oznaczenie jako założenie. Agent nie może przedstawiać szacunków zatrudnienia, cen najmu, popytu ani liczby licencji jako danych potwierdzonych bez źródła.

## 13. Kolejność wdrożenia

1. Zbudować model danych dla typów znaczników i statusów prawnych.
2. Zbudować konfigurator lokalizacji i mapę wewnętrzną w trybie planowania — bez automatycznego publikowania punktów.
3. Przygotować Polskę: 50 hubów planistycznych, 150 lokali/punktów, flota i strefy obsługi.
4. Uruchomić agenta regulacyjnego i bramkę prawną przed publicznym pokazaniem punktów aptecznych, medycznych, CBD/THC.
5. Przygotować model licencyjny dla dużych miast i krajów o większym potencjale.
6. Zintegrować rekrutację, kurierów i partnerów z osobną zakładką Praca.
7. Dopiero po weryfikacji danych i zatwierdzeniu administratora publikować znaczniki na mapie publicznej.



---

# MTC Work — globalna mapa stanowisk, rekrutacji i poszukiwania partnerów

## Cel MTC Work

MTC Work ma być centralnym panelem i mapą całego MicroTechCorpo. Na mapie umieszczamy:
- wszystkie stanowiska, które MTC musi obsadzić;
- ogłoszenia o pracę i współpracy;
- lokalizacje, w których poszukujemy partnerów;
- firmy, operatorów, dostawców, licencjobiorców i inwestorów branżowych, których chcemy pozyskać;
- miejsca planowanego rozwoju hubów, lokali, punktów usługowych, infrastruktury i projektów;
- obszary, w których szukamy klientów, dystrybutorów, producentów, serwisantów lub partnerów technologicznych.

To nie jest wyłącznie mapa istniejących placówek. To **mapa potrzeb rozwojowych i możliwości współpracy** dla całej grupy.

## Główne typy znaczników MTC Work

| Znacznik | Znaczenie |
|---|---|
| Stanowisko do obsadzenia | konkretna rola, zakres zadań, wymagania i lokalizacja lub tryb zdalny |
| Rekrutacja otwarta | aktywne ogłoszenie o pracę |
| Współpracownik / freelancer | zlecenie lub współpraca projektowa |
| Partner strategiczny | poszukiwany partner do rozwoju projektu lub wejścia na rynek |
| Partner lokalny | firma lub osoba do współpracy w konkretnym mieście/regionie |
| Licencjobiorca / operator | podmiot zainteresowany prowadzeniem punktu lub usługi na licencji |
| Producent / dostawca | poszukiwany producent, hurtownik, dostawca lub serwis |
| Partner kurierski | operator dostaw, flota lub platforma kurierska |
| Partner medyczny | uprawniona klinika, apteka, lekarz, pielęgniarka lub operator usług medycznych |
| Lokalizacja do uruchomienia | potencjalny hub, lokal, punkt lub biuro |
| Partner finansowy / grantowy | źródło finansowania, program wsparcia lub partner projektu |
| Partner technologiczny | integrator, software house, operator chmury, AI lub infrastruktury |
| Dystrybutor / kanał sprzedaży | partner do sprzedaży, marketplace, eksportu lub dystrybucji |
| Klient B2B / zapytanie | firma lub instytucja, która może kupić usługę lub produkt |
| Weryfikacja / due diligence | znacznik podmiotu lub lokalizacji oczekującej na sprawdzenie |
| Konflikt / ryzyko | brak zgodności, kolizja terytorialna, nieopłacalność lub ryzyko prawne |

## Zakres stanowisk — wszystkie projekty MTC

MTC Work ma utrzymywać centralny katalog stanowisk, a nie tylko pojedyncze ogłoszenia MK Express. Role dzielą się na:

### Zarządzanie i centrala
- koordynator operacyjny grupy;
- kierownicy projektów i programów;
- kierownicy krajowi i regionalni;
- koordynatorzy partnerstw i licencji;
- asystenci administracyjni i obsługa klienta;
- specjaliści ds. zakupów, umów i dokumentacji;
- HR, rekrutacja, szkolenia i onboarding.

### Technologia, AI i bezpieczeństwo
- programiści frontend/backend/mobile;
- administratorzy chmury, DevOps i baz danych;
- inżynierowie AI, automatyzacji i integracji;
- analitycy danych i specjaliści GIS/geolokalizacji;
- testerzy QA i automatyzacji testów;
- specjaliści cyberbezpieczeństwa i ochrony danych;
- administratorzy systemów, helpdesk i wsparcie techniczne;
- lokalizatorzy językowi i testerzy wielojęzyczni.

### MK Express i infrastruktura
- kierownicy hubów i lokali;
- pracownicy gastronomii, obsługi punktów i magazynów;
- dyspozytorzy i koordynatorzy tras;
- kierowcy samochodów elektrycznych;
- kurierzy rowerowi i cargo;
- mechanicy, technicy floty i serwisanci ładowania;
- specjaliści ds. zakupów, logistyki i łańcucha dostaw;
- regionalni operatorzy i licencjobiorcy.

### Sprzedaż, marketing i obsługa klienta
- konsultanci klienta;
- handlowcy B2B i account managerowie;
- opiekunowie partnerów i licencjobiorców;
- specjaliści marketplace i e-commerce;
- marketing lokalny, social media i PR;
- tłumacze, copywriterzy i lokalizatorzy;
- analitycy rynku i konkurencji.

### Micro Med Therapeuticus i sieć opieki
- koordynatorzy partnerów medycznych;
- lekarze i pielęgniarki — wyłącznie jako niezależni, uprawnieni partnerzy lub personel właściwych podmiotów;
- koordynatorzy teleopieki i rejestracji;
- specjaliści ds. zgodności medycznej i ochrony danych;
- partnerzy apteczni i operatorzy dostaw produktów medycznych.

MTC Work może publikować te role jako zapotrzebowanie lub ofertę współpracy, ale nie może przedstawiać nieobsadzonego stanowiska jako zatrudnionej osoby ani sugerować, że MTC samodzielnie świadczy regulowane usługi medyczne.

### recGlobalEco / GAL i infrastruktura środowiskowa
- operatorzy urządzeń i mobilnych linii przetwarzania;
- inżynierowie procesu, mechanicy i elektrycy;
- specjaliści recyklingu, jakości i BHP;
- partnerzy surowcowi, odbiorcy materiałów i zakłady przetwórcze;
- partnerzy technologii solarnej, magazynowania energii i CNC.

### Ghost Drive i mobilność
- opiekunowie floty premium;
- specjaliści leasingu i finansowania;
- partnerzy dealerscy, serwisowi i ubezpieczeniowi;
- operatorzy wynajmu i obsługi pojazdów;
- partnerzy nieruchomości premium i infrastruktury.

### DilloCrocodilo, produkty i marketplace
- projektanci produktów i odzieży;
- producenci tekstyliów, pluszaków i akcesoriów;
- dostawcy NFC i kart kolekcjonerskich;
- operatorzy magazynów, fulfillmentu i dropshippingu;
- fotografowie produktów, twórcy treści i opiekunowie marketplace.

### GAL, MTC OS i pozostałe spółki/projekty
Każdy projekt otrzymuje własny zestaw stanowisk i partnerów na podstawie aktualnego repozytorium, biznesplanu i katalogu zadań. Agent ma wykrywać brakujące kompetencje oraz proponować role, ale publikacja ogłoszenia wymaga zatwierdzenia administratora.

## Katalog partnerów i aktywne poszukiwania

Dla każdego projektu MTC agent ma tworzyć listę partnerów do pozyskania w kategoriach:
- operatorzy lokalni i licencjobiorcy;
- producenci, fabryki i dostawcy;
- hurtownie i dystrybutorzy;
- firmy kurierskie i operatorzy flot;
- właściciele lokali, magazynów i nieruchomości;
- apteki, kliniki i licencjonowane podmioty medyczne;
- partnerzy technologiczni i integratorzy;
- partnerzy finansowi, leasingowi, grantowi i ubezpieczeniowi;
- partnerzy sprzedaży, marketplace i eksportu;
- samorządy, inkubatory, uczelnie i organizacje branżowe.

Każdy rekord partnera ma zawierać: nazwę, kraj/region, kategorię, stronę i publiczny kontakt biznesowy, źródło pozyskania, datę sprawdzenia, zakres możliwej współpracy, wymagania prawne, status rozmów, ocenę wiarygodności i kolejny krok. Nie zbierać prywatnych danych kontaktowych ani nie oznaczać podmiotu jako partnera MTC bez jego zgody.

## Model szybkiego i taniego rozwoju

Priorytetem jest minimalizacja kosztów stałych i wykorzystanie istniejącej infrastruktury:
1. najpierw partnerzy, operatorzy i podwykonawcy, dopiero potem własny lokal lub flota;
2. leasing, wynajem, współdzielenie infrastruktury i rozliczenia za użycie zamiast dużych zakupów z góry;
3. licencjobiorcy i lokalni operatorzy na dużych rynkach zamiast samodzielnego otwierania wszystkich placówek;
4. małe pilotaże i punkty partnerskie przed pełnym hubem;
5. wykorzystanie istniejących platform kurierskich, marketplace i kanałów sprzedaży, jeśli kosztowo i prawnie jest to korzystne;
6. zdalna centrala i automatyzacja procesów administracyjnych;
7. wspólne zakupy, logistyka, obsługa klienta i technologie dla wielu projektów;
8. finansowanie grantowe i programy rozwoju przed kosztownym finansowaniem dłużnym, jeśli warunki są korzystne;
9. porównanie kosztu własnego pracownika, podwykonawcy, freelancera i automatyzacji;
10. uruchamianie kolejnych regionów według mierzalnych wyników pilotażu.

Agent ma zawsze przygotować co najmniej trzy warianty: **najtańszy start**, **model mieszany** i **szybka ekspansja**. W każdym pokazuje CAPEX, miesięczny OPEX, czas uruchomienia, wymagane osoby, zależności, ryzyka, próg rentowności i koszty, których można uniknąć dzięki partnerom.

## Workflow MTC Work

1. Agent czyta biznesplany, repozytoria, opisy projektów i listy brakujących kompetencji.
2. Tworzy propozycje stanowisk i zapotrzebowania na partnerów.
3. Bada rynek i wyszukuje realne podmioty z publicznymi źródłami kontaktu.
4. Sprawdza lokalne prawo, wiarygodność, konflikty i dopasowanie.
5. Umieszcza propozycje jako znaczniki **WEWNĘTRZNE — DO WERYFIKACJI**.
6. Administrator zatwierdza treść, zakres i publikację ogłoszenia.
7. Po publikacji kandydaci i partnerzy mogą zgłaszać zainteresowanie.
8. Agent klasyfikuje zgłoszenia, porównuje wymagania i proponuje krótką listę.
9. Człowiek zatwierdza kontakt, ofertę, umowę i rozpoczęcie współpracy.
10. Po podpisaniu umowy znacznik zmienia status na **PARTNER POTWIERDZONY**; nie wcześniej.

## Widoki MTC Work

- **Mapa globalna** — wszystkie kraje, regiony, stanowiska, partnerzy i miejsca rozwoju.
- **Stanowiska** — katalog ról, priorytet, wymagania, liczba wakatów, tryb pracy i status.
- **Szukamy partnerów** — kategorie partnerów, regiony, kryteria, źródła i status kontaktu.
- **Projekty MTC** — potrzeby kadrowe i partnerskie pogrupowane według aplikacji/projektu.
- **Kandydaci i zgłoszenia** — kontrolowany dostęp do aplikacji, CV i danych kandydatów.
- **Pipeline partnerów** — znaleziony, wstępnie sprawdzony, kontakt do zatwierdzenia, rozmowy, due diligence, umowa, aktywny, odrzucony.
- **Koszty i scenariusze** — porównanie własnych zasobów, leasingu, podwykonawców i licencji.
- **Zadania i alerty** — pilne braki, wygasające licencje, odpowiedzi oczekujące, ryzyka i terminy.

## Statusy i uprawnienia znaczników

- **Potrzeba zidentyfikowana** — wewnętrzna, niepubliczna.
- **Poszukujemy** — ogłoszenie zatwierdzone do publikacji.
- **Kandydat/partner znaleziony** — dane źródłowe sprawdzone.
- **Weryfikacja** — due diligence lub kontrola prawna w toku.
- **Rozmowy** — kontakt rozpoczęty za zgodą administratora.
- **Warunki uzgodnione** — warunki robocze, bez sugerowania podpisanej umowy.
- **Partner potwierdzony** — umowa lub formalne potwierdzenie współpracy.
- **Aktywny** — współpraca uruchomiona.
- **Wstrzymany / odrzucony** — powód i data odnotowane wewnętrznie.

Dane kandydatów, prywatne kontakty, wynagrodzenia, umowy i wewnętrzne notatki są widoczne wyłącznie dla upoważnionych osób. Publiczna mapa pokazuje wyłącznie zatwierdzone ogłoszenia i ogólne obszary poszukiwań, nie poufne szczegóły.

## Agenci MTC Work

- **Workforce & Skills Agent** — określa wszystkie role, liczbę osób, kompetencje i priorytety.
- **Partner Discovery Agent** — znajduje realnych partnerów, producentów, operatorów i dostawców.
- **Global Expansion Agent** — wskazuje kraje i regiony z najlepszym stosunkiem potencjału do kosztu wejścia.
- **Recruitment Agent** — przygotowuje ogłoszenia, porządkuje zgłoszenia i shortlisty.
- **Due Diligence Agent** — sprawdza wiarygodność, źródła, konflikty interesów i ryzyka.
- **Cost Optimization Agent** — porównuje etaty, outsourcing, leasing, licencje i automatyzację.
- **Map & Coverage Agent** — rozmieszcza znaczniki, wykrywa luki i konflikty terytorialne.
- **Legal & Country Agent** — kontroluje zgodność współpracy i rekrutacji z prawem kraju.
- **Customer & Partner Support Agent** — obsługuje zapytania kandydatów i partnerów w ich języku, bez ujawniania danych wewnętrznych.

## Reguła nadrzędna

MTC Work jest mapą tego, **kogo i czego potrzebujemy, gdzie szukamy, z kim rozmawiamy i co już zostało uruchomione**. Nie jest mapą do publikowania fikcyjnych wakatów, niezweryfikowanych partnerów ani niezatwierdzonych lokalizacji. Każdy znacznik ma źródło, właściciela, status, datę aktualizacji i następny krok.

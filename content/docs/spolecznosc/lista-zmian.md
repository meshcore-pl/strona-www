---
title: Lista zmian na stronie
description: Historia aktualizacji strony meshcorepolska.org, wersja po wersji - nowe funkcje, poprawki i zmiany w kodzie oraz treści.
canonical: /dokumentacja/spolecznosc/lista-zmian
createdAt: 2.08.2026
updatedAt: 28.12.2026
themeColor: '#10131b'
---

# Lista zmian na stronie meshcorepolska.org {toc: Lista zmian}
Poniżej znajdziesz listę zmian wprowadzanych na tej witrynie.
Zmiany dotyczące `mapa.meshcorepolska.org` znajdziesz osobno: kliknij ikonę `i` w prawym dolnym rogu tamtej strony, a następnie przycisk `Lista zmian`.

> [!TIP]
> Jeśli po aktualizacji strona nie wyświetla się poprawnie, wykonaj twarde odświeżenie kombinacją `CTRL + F5`.

## v1.12.1 (28.12.2026)
> [!NOTE]
> To najprawdopodobniej ostatnia aktualizacja tej witryny w 2026 roku.

1. Odświeżono logo i ikony. Są lżejsze, ostre na każdym ekranie i czytelne na białym tle. Nowe pliki znajdziesz w [materiałach graficznych](https://meshcorepolska.org/dokumentacja/spolecznosc/materialy-graficzne).
2. Poprawiono wygląd motywu zimowego i animację śniegu.
3. Dodano skróty i lepiej dopasowaną ikonę dla strony zainstalowanej jako aplikacja.
4. Zoptymalizowano wizualizację sieci na stronie głównej.
5. Dodano krajobraz na stronie głównej również w klasycznym motywie: góry, las, jezioro i maszty połączone siecią.
6. Dodano baner do [Podsumowania roku 2026](https://meshcorepolska.org/aktualnosci/spolecznosc/podsumowanie-roku-2026).
7. Zaktualizowano politykę prywatności (przechowywanie logów) i zależności backendu.
8. Inne drobne poprawki.

## v1.12.0 (23.12.2026)
1. Aktualności
   - Dodano wpis [Podsumowanie roku 2026](https://meshcorepolska.org/aktualnosci/spolecznosc/podsumowanie-roku-2026) z osią czasu najważniejszych wydarzeń.
   - Od wersji 1.11.0 pojawiły się też wpisy: [Firmware 1.19.0](https://meshcorepolska.org/aktualnosci/lista-zmian/aktualizacja-firmware-meshcore-1-19-0), [GDFU](https://meshcorepolska.org/aktualnosci/poradnik/gdfu-aktualizacje-ota), [meshcore-cli 1.6](https://meshcorepolska.org/aktualnosci/narzedzia/meshcore-cli-poza-powloka), [Jak MeshCore znajduje nowe trasy?](https://meshcorepolska.org/aktualnosci/poradnik/jak-meshcore-znajduje-nowe-trasy) i [Ripple UI 13.0](https://meshcorepolska.org/aktualnosci/oprogramowanie/aktualizacja-ripple-13-0).
   - Pod wpisami widać teraz zarówno datę publikacji, jak i aktualizacji. W tłumaczeniach zaznaczono, że chodzi o datę publikacji oryginału.
2. [Generator regionów](https://meshcorepolska.org/generator-regionow) i [Flasher](https://flasher.meshcorepolska.org) zapamiętują wspólnie wybrane województwo, region lokalny i sąsiednie województwa. Służy do tego ciasteczko opisane w polityce prywatności.
3. Zmniejszono zdjęcia w tle strony głównej (z osobną wersją dla mniejszych ekranów), logo w stopce i ilość danych pobieranych do trybu offline.
4. Zoptymalizowano rysowanie wizualizacji sieci na stronie głównej.
5. Dodano komunikat dla osób, które trafiły na stronę z ChataGPT.
6. Dodano domyślnie włączony motyw zimowy. Aby wrócić do klasycznego wyglądu strony, kliknij płatek śniegu w górnym menu.
7. Zaktualizowano zależności backendu.
8. Inne drobne poprawki.

## v1.11.0 (27.11.2026)
1. [Generator regionów](https://meshcorepolska.org/generator-regionow) (więcej we wpisie [Odświeżony generator regionów MeshCore](https://meshcorepolska.org/aktualnosci/spolecznosc/nowy-generator-regionow))
   - Podzielono konfigurację na kroki, zależne od tego, czy konfigurujesz repeater i companiona, czy tylko companiona.
   - Dodano regiony lokalne dla wszystkich powiatów i miast na prawach powiatu.
   - Dodano eksport kanałów wraz z regionami do pliku importowanego w aplikacji MeshCore, opcjonalnie z kontaktami repeaterów i presetem radiowym EU/UK Narrow.
   - Przeniesiono narzędzie do usuwania starych regionów do kroku „Przygotuj repeater”. Ostrzega ono, gdy wynik komendy `region` może być niepełny.
   - Dodano instrukcję ręcznego dodawania kanałów.
   - Doprecyzowano komunikaty.
2. [Generator nazw](https://meshcorepolska.org/generator-nazw)
   - Dodano generator nazw i opisów (`owner.info`) repeaterów z wyszukiwarką kodów UN/LOCODE.
   - Listę kodów dla województwa można też przeglądać na jego stronie.
3. Statystyki i województwa
   - Dodano mapę i tabelę [urządzeń według województw](https://meshcorepolska.org/statystyki#stats-voivodeships).
   - Dodano [strony województw](https://meshcorepolska.org/wojewodztwa) z liczbą urządzeń, kanałami, regionami lokalnymi i społecznościami.
   - Z każdej strony województwa można otworzyć generator regionów z już wybranym województwem.
4. [Publiczne API](https://meshcorepolska.org/dokumentacja/spolecznosc/api)
   - Udostępniono dokumentację.
   - Dodano `/api/v1/regions` z danymi o regionach i kanałach.
   - Dodano `/api/v1/nodes` z listą węzłów.
   - Dodano `/api/v1/stats/voivodeships` ze statystykami województw.
   - Dodano `/api/v1/locodes` z kodami UN/LOCODE.
   - Przeniesiono bieżące statystyki pod `/api/v1/stats`. Adres `/api/v1/repeater-stats` działa jako alias.
5. Dokumentacja i Aktualności
   - Dodano [kanał RSS](https://meshcorepolska.org/aktualnosci/rss.xml) oraz osobne kanały dla tagów.
   - Dodano [FAQ](https://meshcorepolska.org/dokumentacja/meshcore/faq).
   - Rozbudowano artykuł [Regionalizacja wiadomości](https://meshcorepolska.org/dokumentacja/meshcore/regionalizacja-wiadomosci).
   - Dodano wpis [Aktualizacja aplikacji MeshCore 1.52.0](https://meshcorepolska.org/aktualnosci/lista-zmian/aktualizacja-aplikacji-meshcore-1-52-0).
   - Opublikowano tłumaczenie poradnika [Czujnik obecności LD2410S w MeshCore](https://meshcorepolska.org/aktualnosci/poradnik/czujnik-obecnosci-ld2410s).
   - Uzupełniono opisy plików w [materiałach graficznych](https://meshcorepolska.org/dokumentacja/spolecznosc/materialy-graficzne) i dodano przycisk drukowania etykiety do paczek.
6. Urządzenia mobilne i dostępność
   - Poprawiono responsywność strony na urządzeniach mobilnych.
   - Przy włączonym w systemie ograniczeniu animacji mapa na stronie głównej jest teraz ukryta (wcześniej wyświetlała się jako nieruchoma).
7. Pozostałe zmiany
   - Poprawiono wygląd strony i niektórych komponentów.
   - Uporządkowano kod backendu, w tym generowanie mapy witryny.
   - Inne zmiany jakościowe.

## v1.10.6 (22.11.2026)
1. Dodano opisy kanałów oraz kanał `#emergency` w Generatorze regionów.
2. Usunięto białą ramkę wokół zdjęć powiększanych na pełnym ekranie i zmniejszono rozmycie tła.
3. Poprawiono zgodność kodu HTML ze standardami (ustawienia mapy, wyszukiwarka dokumentacji, struktura nagłówków i sekcji).
4. Inne drobne poprawki.

## v1.10.5 (20.11.2026)
1. Zmigrowano backend i frontend do ESM.
2. Inne poprawki i ulepszenia.

## v1.10.4 (15.11.2026)
1. Dodano opisy tagów w Aktualnościach.
2. Przeniesiono wyszukiwarkę wpisów do nagłówka i dodano drugie, zsynchronizowane pole pod listą wpisów, nad ciekawostką.
3. Ujednolicono wygląd pól wyboru na całej stronie: rozjaśniono ptaszek, przyciemniono niezaznaczone pola i dodano obrys przy obsłudze klawiaturą.
   ![Porównanie zaznaczonych i odznaczonych pól wyboru przed i po zmianie wyglądu](/images/screens/checkbox-przed-po-1-10-4.png)
4. Układ węzłów w wizualizacji sieci na stronie głównej jest teraz losowany przy pierwszej wizycie i zapamiętywany w przeglądarce. Usunięto przycisk „Ustawienia fabryczne”.
5. Przebudowano wizualizacje mapy pakietów w sieci, logiczniej na wzór sieci mesh.
6. Dokumentacja zapamiętuje pozycję przewinięcia i przywraca ją po odświeżeniu strony.
7. Zmieniono adres strony „Materiały graficzne” na `/dokumentacja/spolecznosc/materialy-graficzne` (stary adres przekierowuje).

## v1.10.3 (11.11.2026)
1. Rozbudowano porównanie sprzętu na stronie głównej i dodano Wio Tracker L1 Pro.
2. Uzupełniono „Od zera do pierwszej wiadomości” na stronie głównej o dodatkowe informacje.
3. Dodano przycisk „Zapytaj o wydruk”, otwierający formularz kontaktowy z gotowym tytułem wiadomości.
4. Poprawiono wygląd przycisków. Inne, drobne poprawki w stylach.
5. Nagłówki w Aktualnościach nie chowają się już pod nawigacją (navbar) po otwarciu linku do sekcji.
6. Dodano na stronie głównej sekcję informującą o działaniu witryny offline.

## v1.10.2 (09.11.2026)
1. Rozbudowano i poprawiono wizualizację sieci na stronie głównej. Dodano ustawienia gęstości węzłów, liczby i tempa pakietów oraz losowanie układu.
2. Poprawiono wygląd i treść sekcji hero na stronie głównej, w tym układ na urządzeniach mobilnych.
3. Poprawiono Generator regionów, w tym konfigurację zakresu `rze` dla kanału `#rzeszow`. Dodano też zrzut ekranu pokazujący, gdzie można znaleźć CLI repeatera.
4. Dodano polskie tłumaczenie [zmian w Ripple UI 12.3](https://meshcorepolska.org/aktualnosci/oprogramowanie/aktualizacja-ripple-12-3) w Aktualnościach.
5. Dodano wpis [Zmiany w aplikacji MeshCore 1.51.0](https://meshcorepolska.org/aktualnosci/lista-zmian/aktualizacja-aplikacji-meshcore-1-51-0) w Aktualnościach wraz z tabelą brakujących tłumaczeń.
6. Poprawiono treść dokumentacji, uzupełniono tagi aktualności oraz zoptymalizowano obrazki. Uzupełniono też metadane grafik o opisy, autorstwo i informacje o prawach autorskich.
7. Uzupełniono końcowe ukośniki w linkach do pobierania aplikacji MeshCore.
8. Zaktualizowano zależności backendu do najnowszych wersji.
9. Inne drobne poprawki.

## v1.10.1 (30.10.2026)
1. Poprawiono [Generator regionów](https://meshcorepolska.org/generator-regionow) - przypisania kanałów i zakresów oraz wygląd. Dodano wybór regionów lokalnych i zapamiętywanie ustawień.
2. Zaktualizowano dokumentację regionalizacji.
3. Usprawniono działanie strony offline. Przy pierwszej wizycie w tle zapisują się zasoby potrzebne do działania witryny bez połączenia. Kolejne podstrony trafiają do pamięci podręcznej przy pełnym załadowaniu strony.
4. Zmieniono wygląd powiadomień o utracie i przywróceniu połączenia: mniejsze zaokrąglenie rogów, a ostrzeżenie o braku internetu ma teraz kolor żółty zamiast czerwonego. Ich kod jest wspólny i ładowany z CDN, dzięki czemu używają go również [docs.meshcorepolska.org](https://docs.meshcorepolska.org) oraz Flasher.
5. Połączono wspólne pliki CSS (zmienne, przyciski, nawigacja, stopka i inne) w jeden plik `global.css`, co ogranicza liczbę żądań. Wygląd strony pozostał bez zmian.
6. Gdy wkleisz link do strony dokumentacji lub wpisu w Aktualnościach (np. na Discordzie), podgląd pokazuje teraz obrazek z tej strony zamiast ogólnego banera, a kolor paska w podglądzie i w przeglądarce na telefonie pasuje do tego obrazka.
7. Płynniej zmienia się wygląd paska nawigacji podczas przewijania - tło, rozmycie i ramka narastają stopniowo zamiast przełączać się skokowo.
8. Poprawiono wyśrodkowanie obrazów w trybie pełnoekranowym (powiększenie zdjęć). Kliknięcie z wciśniętym klawiszem Ctrl, Cmd lub Shift albo użycie środkowego przycisku myszy otwiera obraz jak zwykły link.
9. Dane strukturalne artykułów (schema.org) zawierają teraz typ `Article`.
10. Zaktualizowano zależności backendu.
11. Zmiany jakościowe w treści dokumentacji.
12. Inne ulepszenia oraz poprawki.

## v1.10.0 (24.10.2026)
1. Strona jest teraz dostępna również offline! Po jej wcześniejszym załadowaniu możesz korzystać z niej bez połączenia z internetem.
2. Dodano wpis [Jak poprawić zasięg SenseCAP Solar P1](https://meshcorepolska.org/aktualnosci/poradnik/poprawa-zasiegu-sensecap-solar-p1) w Aktualnościach.
3. Dodano wpis [Tryb repeat companiona na Wio Tracker L1 Pro](https://meshcorepolska.org/aktualnosci/poradnik/tryb-repeat-companiona-wio-tracker-l1-pro) w Aktualnościach.
4. Dodano subtelne wibracje (haptic feedback) na urządzeniach z Androidem podczas klikania przycisków, linków i pól wyboru, podobnie jak wcześniej na mapie. ~~Funkcja uwzględnia systemowe ustawienia ograniczania animacji.~~
5. Mapa witryny (`sitemap.xml`) jest teraz generowana automatycznie na podstawie dostępnych stron, dokumentacji i aktualności.
6. Chart.js na stronie Statystyki jest ładowany od teraz zawsze w najnowszej wersji (4.x).
7. Dodano w regulaminie serwera Discord linki do Terms of Service oraz Community Guidelines Discorda.
8. Zaktualizowano zależności backendu do najnowszych wersji.
9. Wprowadzono także inne zmiany oraz ulepszenia.

## v1.9.0 (19.10.2026)
1. Przebudowano strukturę stylów CSS - pliki zostały podzielone na mniejsze moduły (współdzielone komponenty oraz osobne pliki dla poszczególnych sekcji strony głównej i dokumentacji), co ułatwia dalszy rozwój strony. Wygląd pozostał bez zmian.
2. Dodano endpointy API dla Aktualności: `/api/v1/news/sources` oraz `/api/v1/news/post`.
3. Drobne poprawki w dokumentacji.
4. Zaktualizowano zależności backendu do najnowszej wersji.

## v1.8.1 (15.10.2026)
1. Uporządkowano style CSS, ujednolicono rozmiary i odstępy w `px` oraz uproszczono zapis kolorów.
2. Poprawiono treści na stronie głównej i w dokumentacji, w tym artykuł o Discordzie i grupach na Facebooku.
3. Dodano blokowanie wybranych agentów AI na podstawie nagłówka `User-Agent` oraz zaktualizowano informacje w `llms.txt`.
4. Dodano wpis [Aktualizacja firmware MeshCore 1.18.0](https://meshcorepolska.org/aktualnosci/lista-zmian/aktualizacja-firmware-meshcore-1-18-0) w Aktualnościach.

## v1.8.0 (02.10.2026)
1. Dodano nową podstronę [Generator regionów](https://meshcorepolska.org/generator-regionow) - generuje komendy CLI regionów dla repeatera zgodnie z polskim schematem `pl` / `pl-<województwo>` (z opcjonalnym regionem miejskim i sąsiednimi województwami), podgląd oczekiwanego drzewa regionów oraz listę kanałów i zakresów do ustawienia na companionie. Zawiera też narzędzie zamieniające wynik komendy `region` na komendy usuwające obecne regiony.
2. Przepisano dokument [Regionalizacja wiadomości](https://meshcorepolska.org/dokumentacja/meshcore/regionalizacja-wiadomosci) pod firmware 1.16+ (komenda `region def`), z nowymi sekcjami o konfiguracji repeatera, companiona i domyślnym zakresie.
3. Zmieniono menu nawigacyjne - dodano Generator regionów, a Statystyki, oficjalną witrynę MeshCore i prognozę propagacji przeniesiono do stopki.
4. Przebudowano stopkę - linki są teraz podzielone na grupy: Sieć, Zasoby, Społeczność i Informacje.
5. Dodano link do Statystyk w sekcji „Sieć w liczbach” na stronie głównej.
6. Różne drobne poprawki.

## v1.7.2 (15.09.2026)
1. Rozwiązano znane problemy z CSP (Content-Security-Policy).
2. Dodano wpis [Wprowadzenie do czujników](https://meshcorepolska.org/aktualnosci/poradnik/wprowadzenie-do-wezlow-czujnikowych) w Aktualnościach.
3. Zaktualizowano zależności backendu do najnowszej wersji.
4. Różne drobne poprawki.

## v1.7.1 (06.09.2026)
1. Dodano plik [llms.txt](https://meshcorepolska.org/llms.txt) z zasadami dla agentów AI oraz link „Instrukcje AI” w stopce strony. Większość agentów go i tak ignoruje ze względu na prompt injection, ale niech sobie będzie.
2. Zmieniono drugi przycisk w sekcji hero z „Serwer Discord” na „Oficjalna dokumentacja”, prowadzący do [docs.meshcorepolska.org](https://docs.meshcorepolska.org).
3. Dodano podpowiedzi (atrybut `title`) do linków w menu nawigacyjnym oraz przycisków w sekcji hero.
4. Zwiększono szerokość paska nawigacji, treści stron i stopki.
5. Zwiększono szerokość treści artykułów w Aktualnościach.
6. Dodano wpis [docs.meshcorepolska.org - spolszczona dokumentacja](https://meshcorepolska.org/aktualnosci/spolecznosc/docs-meshcorepolska-org) w Aktualnościach.

## v1.7.0 (28.08.2026)
1. Dodano nową podstronę [Statystyki](https://meshcorepolska.org/statystyki) - codzienna historia sieci MeshCore w Polsce (łączna liczba urządzeń, repeaterów, room serwerów i companionów) w formie wykresu, z wyborem zakresu (30 dni, 90 dni, 180 dni, rok, wszystkie).
2. Dodano link do Statystyk w menu nawigacyjnym.
3. Dodano wpis [Modem KISS](https://meshcorepolska.org/aktualnosci/oprogramowanie/modem-kiss) w Aktualnościach.
4. Rozszerzono stronę [Materiały graficzne](https://meshcorepolska.org/dokumentacja/spolecznosc/materialy-graficzne) o komplet faviconek do pobrania.
5. Ujednolicono zapis „room serwer” i „room-peater” w dokumentacji i ciekawostkach.
6. Zaktualizowano zależności backendu do najnowszej wersji.
7. Różne drobne poprawki.

## v1.6.0 (22.08.2026)
1. Dodano nową sekcję na stronie głównej.
2. Różne poprawki na stronie głównej.
3. Dodano losowe ciekawostki („Czy wiesz, że...?”) na dole `/dokumentacja` i `/aktualnosci`.
4. Dodano przycisk „Szybki start” w `/dokumentacja`, prowadzący do sekcji „Od zera do pierwszej wiadomości”.
5. Nagłówki sekcji na stronie głównej można teraz kliknąć, aby skopiować bezpośredni link do danej sekcji.
6. Dodano wpis [Aktualizacja aplikacji MeshCore 1.49.0](https://meshcorepolska.org/aktualnosci/lista-zmian/aktualizacja-aplikacji-meshcore-1-49-0) w Aktualnościach.
7. Poprawiono pod SEO nagłówki w Aktualnościach i Dokumentacji - H1 nie jest już duplikatem tytułu strony.
8. Dodano [Politykę prywatności](https://meshcorepolska.org/polityka-prywatnosci).
9. Dodano link Oficjalna dokumentacja w stopce strony.
10. Zaktualizowano komplet favicon i ikon PWA. Zmieniono logo w stopce na nowy wordmark MeshCore Polska.
11. Ikona Discorda w dokumentacji to teraz grafika wektorowa (SVG) zamiast PNG.
12. Zwiększono limity ochrony formularza kontaktowego i ogólnego ruchu przed nadużyciami.
13. Poprawiono spójność tła na stronie głównej.
14. Różne poprawki.

## v1.5.0 (21.08.2026)
1. Dodano nową grupę [Schematy](https://meshcorepolska.org/dokumentacja/schematy) w dokumentacji.
2. Drobne poprawki w wyglądzie stron z dokumentacją.
3. Drobne poprawki w treści witryny.
4. Zaktualizowano zależności backendu do najnowszej wersji.
5. Inne poprawki i ulepszenia.

## v1.4.1 (09.08.2026)
1. Dodano wpis „[MeshCore Firmware v1.17.0](https://meshcorepolska.org/aktualnosci/lista-zmian/aktualizacja-firmware-meshcore-1-17-0)” w Aktualnościach.
2. Dodano `sourceUrl` dla `content/news/oficjalne/**` - plakietka źródła przy wpisie prowadzi teraz do oryginału na blog.meshcore.io.
3. Poprawiono styl (hover) plakietki źródła na stronie wpisu aktualności.
4. ~~Wewnętrzne linki do Discorda prowadzą teraz bezpośrednio pod docelowy adres zaproszenia, zamiast przez przekierowujący `/discord` (poprawa SEO - mniej łańcuchów przekierowań).~~
5. Dodano brakujący atrybut `alt` dla obrazka w lightboxie.
6. Poprawiono długość ponad 20 meta opisów oraz 4 zbyt długich tytułów stron (Aktualności, Dokumentacja).

## v1.4.0 (02.08.2026)
1. Dodano podstronę Aktualności (`/aktualnosci`) z newsami i changelogami MeshCore.
2. Dodano zabezpieczenie captcha (Cloudflare Turnstile) w formularzu kontaktowym (`/kontakt`).
3. Dodano nowe treści w dokumentacji.
4. Odświeżono wygląd strony - m.in. efekty tła i kart.

## v1.3.0 (31.07.2026)
1. Dodano podstronę Kontakt (`/kontakt`).
2. Rozbudowano dokumentację o nowe treści oraz dodano i poprawiono część obrazków.
3. Dodano sekcję `Sieć w liczbach` na stronie głównej.
4. Drobne poprawki treści, jakości strony i kodu.

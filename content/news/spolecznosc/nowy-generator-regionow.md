---
title: Nowy generator regionów, statystyki i rozwój społeczności
description: Nowe możliwości generatora regionów, import konfiguracji MeshCore, statystyki wojewódzkie, kanały RSS, rozszerzone publiczne API i rekrutacja do zespołu Discord.
createdAt: 26.11.2026
updatedAt: 1.12.2026
themeColor: '#0e0d17'
image: /images/screens/nowy-generator-regionow.jpg
imageAlt: Generator regionów MeshCore z wyborem sprzętu i ustawieniami repeatera
tags: [Społeczność, Narzędzia]
featured: true
---

# Nowości w serwisie MeshCore Polska

W wersji **1.11.0** serwisu przebudowaliśmy generator regionów, rozszerzyliśmy statystyki oraz udostępniliśmy nowe funkcje publicznego API. Wprowadziliśmy również strony poszczególnych województw i możliwość śledzenia aktualności przez RSS.

Równolegle rozpoczynamy rekrutację do zespołu odpowiedzialnego za moderację i rozwój naszej społeczności na Discordzie.

## Generator regionów

Nowa wersja [generatora regionów](/generator-regionow) pozwala przygotować plik zawierający kanały wraz z ich regionami, kontakty repeaterów oraz preset radiowy. Gotową konfigurację można bezpośrednio zaimportować do aplikacji MeshCore.

### Wybór sprzętu

Generator obsługuje dwa warianty konfiguracji:

- **Mam repeater i companiona** - dostęp do kanałów, regionów oraz struktury regionów repeatera wraz z komendami CLI do ich dodawania i usuwania.
- **Mam tylko companiona** - dostęp do kanałów i przypisanych do nich regionów.

### Regiony powiatowe

Lista regionów lokalnych obejmuje teraz wszystkie powiaty i miasta na prawach powiatu w Polsce. W generatorze znajdziesz je w grupach **Miasta i obszary** oraz **Powiaty**.

Dziękujemy użytkownikowi [sstanczuk](https://github.com/sstanczuk) za przygotowanie nazw regionów powiatowych.

### Eksport i import konfiguracji

Pod tabelą kanałów wybierz **Eksportuj kanały do pliku**, a następnie zaznacz kanały, które chcesz zaimportować do aplikacji MeshCore.

Oprócz kanałów i przypisanych do nich regionów plik może zawierać:

- **Kontakty repeaterów** - z Twojego województwa oraz wybranych województw sąsiednich. Dostępne limity to 30, 80 lub 150 kontaktów. Możesz również określić okres, z którego mają być uwzględniane aktualizacje wpisów na mapie (od 1 do 60 dni, domyślnie 5). Pierwszeństwo mają repeatery z Twojego województwa. W obrębie każdego województwa kontakty są wybierane według daty ostatniej aktualizacji, od najnowszych.
- **Preset radiowy EU/UK Narrow** - `869,618 MHz`, `62,5 kHz`, `SF8`, `CR8`. Moc nadawania należy ustawić osobno.

Po przygotowaniu konfiguracji kliknij **Pobierz plik do importu**. Następnie w aplikacji MeshCore przejdź do **Ustawienia → Importuj konfigurację** i wskaż pobrany plik.

> [!IMPORTANT]
> Przed importem wykonaj kopię zapasową za pomocą opcji **Eksportuj konfigurację**. Jeśli w Twojej okolicy wykorzystywane jest `SF6`, nie dołączaj do pliku presetu radiowego.

<video class="news-video" width="538" height="990" controls playsinline preload="metadata" aria-label="Import kanałów i regionów w aplikacji MeshCore">
    <source src="/pliki/aktualnosci/import-kanalow-i-regionow-meshcore.mp4" type="video/mp4">
    <a href="/pliki/aktualnosci/import-kanalow-i-regionow-meshcore.mp4">Pobierz nagranie importu kanałów i regionów</a>
</video>

Generator nadal znajduje się w fazie beta. Błędy oraz propozycje nazw regionów możesz zgłaszać na [Discordzie](/discord) lub za pośrednictwem [formularza kontaktowego](/kontakt).

## Statystyki i strony województw

Rozszerzyliśmy [statystyki serwisu](/statystyki#stats-voivodeships) o mapę i zestawienia urządzeń w podziale na województwa. Dostępne dane obejmują:

- Łączną liczbę urządzeń.
- Repeatery.
- Aktywne repeatery.
- Room serwery.
- Companiony.

Za aktywny uznajemy repeater zgłoszony przez [Map Auto Uploader](https://github.com/recrof/map.meshcore.io-uploader), którego wpis na mapie został zaktualizowany mniej niż 5 dni temu. Z tego względu statystyki aktywności mogą nie uwzględniać wszystkich działających repeaterów.

Każde [województwo](/wojewodztwa) otrzymało również własną stronę zawierającą statystyki urządzeń, kanały, regiony lokalne oraz znane regionalne serwery Discord.

Przycisk **Skonfiguruj regiony** pozwala przejść bezpośrednio do generatora z automatycznie wybranym województwem.

## RSS i publiczne API

### Kanały RSS

Aktualności publikowane w serwisie możesz teraz śledzić za pomocą czytnika RSS. Wystarczy dodać adres głównego kanału:

```text
https://meshcorepolska.org/aktualnosci/rss.xml
```

Dostępne są również kanały tematyczne. Aby subskrybować aktualności z wybranej kategorii, przejdź na stronę odpowiedniego tagu, np. [Poradnik](/aktualnosci/poradnik), i kliknij przycisk **RSS**.

Każdy kanał zawiera 25 najnowszych wpisów wraz z ich pełną treścią.

### Publiczne API

Rozszerzyliśmy publiczne API o możliwość pobierania danych dotyczących:

- Regionów i kanałów poszczególnych województw.
- Węzłów z wybranych województw.
- Statystyk urządzeń w podziale na województwa.
- Polskich wersji wpisów z oficjalnego bloga MeshCore w formacie Markdown.

Szczegółowe informacje o dostępnych endpointach, parametrach i formatach odpowiedzi znajdziesz w [dokumentacji API](/dokumentacja/spolecznosc/api).

Poniższe przykłady przedstawiają kolejno pobieranie regionów i kanałów województwa zachodniopomorskiego, maksymalnie 80 kontaktów repeaterów z województw zachodniopomorskiego i wielkopolskiego, zaktualizowanych w ciągu ostatnich 5 dni, oraz statystyk wszystkich województw.

```bash
curl "https://meshcorepolska.org/api/v1/regions/voivodeships/zp"
curl "https://meshcorepolska.org/api/v1/nodes?voivodeship=zp,wlkp&type=repeater&days=5&limit=80"
curl "https://meshcorepolska.org/api/v1/stats/voivodeships"
```

Aby pobrać polską wersję wpisu z bloga MeshCore, w parametrze `sourceUrl` podaj adres oryginalnego artykułu.

Poniższy przykład pobiera polską wersję [poradnika o czujniku obecności LD2410S](/aktualnosci/poradnik/czujnik-obecnosci-ld2410s).

```bash
curl --get "https://meshcorepolska.org/api/v1/news/post" --data-urlencode "sourceUrl=https://blog.meshcore.io/2026/11/26/motions-sensors"
```

## Rekrutacja do zespołu Discord

W związku z rozwojem społeczności poszukujemy osób zainteresowanych moderowaniem, wspieraniem użytkowników oraz współtworzeniem [serwera Discord MeshCore Polska](/discord).

W strukturze zespołu funkcjonują trzy stanowiska:

- **Pomocnik** - dba o porządek na kanałach, wspiera użytkowników i posiada podstawowe uprawnienia moderacyjne.
- **Moderator** - czuwa nad przestrzeganiem regulaminu, rozwiązuje konflikty i reaguje na naruszenia zasad.
- **Administrator** - zarządza serwerem, koordynuje pracę zespołu i odpowiada za dalszy rozwój społeczności.

Każdy nowy członek zespołu rozpoczyna współpracę na stanowisku Pomocnika. Awans zależy od kompetencji, zaangażowania, aktywności oraz zdobytego zaufania.

**Wymagania wobec kandydatów:**

- Ukończone 18 lat.
- Sprawny mikrofon.
- Znajomość [regulaminu serwera](/dokumentacja/discord/regulamin?dsc).
- Kultura osobista, opanowanie i umiejętność prowadzenia merytorycznych dyskusji.
- Odpowiedzialność i umiejętność pracy w zespole.
- Posiadanie co najmniej jednego własnego repeatera MeshCore, działającego od dłuższego czasu.
- Doświadczenie w moderowaniu serwerów Discord (wymagane na stanowiskach Moderatora i Administratora).

W uzasadnionych przypadkach możemy poprosić kandydata o krótką rozmowę weryfikacyjną na kanale głosowym.

Nie wymagamy całodobowej dostępności. Szanujemy czas prywatny i pozostałe obowiązki członków zespołu. Istotne są dla nas regularna aktywność, odpowiedzialność i zaangażowanie w życie społeczności.

Osoby zainteresowane współpracą prosimy o kontakt z administracją w wiadomości prywatnej na Discordzie.

W najbliższym czasie uruchomimy również rekrutację do zespołu moderatorów i testerów serwisu [meshcoreprofiles.com](https://meshcoreprofiles.com).

---

Pełną listę zmian wprowadzonych w wersji 1.11.0 znajdziesz w [historii aktualizacji serwisu](/dokumentacja/spolecznosc/lista-zmian#v1110-27112026).
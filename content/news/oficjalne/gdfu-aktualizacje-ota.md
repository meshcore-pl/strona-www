---
title: GDFU - aktualizacje OTA repeaterów MeshCore na odległość kilku kilometrów
description: Jak zaktualizować firmware repeatera z nRF52840 poza zasięgiem Bluetooth? Zobacz, jak przygotować Helteca T114 i użyć Helteca V3 jako pośrednika GDFU.
createdAt: 9.12.2026
themeColor: '#5e8bd3'
sourceUrl: https://blog.meshcore.io/2026/12/09/gdfu-intro
sourceAuthor: kasvoton
tags: [Poradnik, Oprogramowanie]
---

# GDFU - jak zaktualizować repeater MeshCore spoza zasięgu Bluetooth?
![GDFU - zdalna aktualizacja firmware repeatera MeshCore](https://blog.meshcore.io/assets/images/2026/12/09/gdfu-hero.webp)

_Jak zaktualizować trudno dostępny repeater MeshCore z nRF52840 za pomocą osobnego łącza radiowego dalekiego zasięgu?_

W miarę jak rozbudowujemy nasze sieci MeshCore, montujemy repeatery w coraz trudniej dostępnych miejscach. Szczyty gór, dachy, wieże telekomunikacyjne i samotne maszty z panelami słonecznymi zapewniają świetny zasięg. Gorzej, gdy wychodzi nowa wersja firmware.

Aktualizacje OTA przez Bluetooth już ułatwiły nam życie, a społeczność poszła o krok dalej, opracowując choćby [sposób na aktualizację z drona](/aktualnosci/poradnik/aktualizacje-ota-z-drona). W obu przypadkach urządzenie z Bluetooth musi jednak znaleźć się dość blisko repeatera.

Po co więc polegać na maleńkiej antenie Bluetooth na płytce, często schowanej w obudowie, skoro repeater ma już radio pracujące w paśmie poniżej 1 GHz i podłączoną do niego porządną antenę zewnętrzną?

Od tego pytania zaczęła się historia GDFU.

Liczy się też wygoda. Jeśli masz repeater na dachu, możesz go teraz zaktualizować z kanapy, z piwem w ręku.

## Czym jest GDFU?

GDFU (_GFSK Device Firmware Update_) to projekt o otwartym kodzie źródłowym, który powstał w społeczności [MeshCore Portugal](https://meshcore.pt). Umożliwia bezprzewodową aktualizację firmware urządzeń z nRF52840 na duże odległości.

Układ radiowy SX1262, który znajdziemy w wielu repeaterach MeshCore, oprócz LoRa obsługuje też modulację GFSK (_Gaussian Frequency Shift Keying_). W dużym uproszczeniu polega ona na tym, że nadajnik zmienia częstotliwość sygnału, żeby przesłać kolejne zera i jedynki. Właśnie w ten sposób repeater odbiera nowy firmware przez GDFU.

Jeśli masz zgodny repeater, nie musisz niczego w nim montować. Nie potrzebujesz też dostępu do internetu. Firmware trafia bezpośrednio do repeatera przez łącze radiowe punkt-punkt, z pominięciem sieci MeshCore.

## Dlaczego GFSK?

Skoro LoRa ma tak dobry zasięg, to dlaczego nie przesłać w ten sposób firmware?

LoRa świetnie sprawdza się przy wysyłaniu niewielkich porcji danych na duże odległości, nawet w trudnych warunkach radiowych. To idealne rozwiązanie dla sieci mesh, w której wiadomości mają od kilkudziesięciu do kilkuset bajtów.

Obraz firmware zajmuje kilkaset kilobajtów. Przy typowych ustawieniach LoRa w MeshCore przesyłanie takiego pliku na długo zajęłoby kanał radiowy.

GFSK pozwala zwiększyć szybkość transmisji kosztem części zasięgu. Pod względem zasięgu i czułości odbiornika ustępuje LoRa. W naszym zastosowaniu ma jednak znacznie większy zasięg niż Bluetooth, a dane przesyła dużo szybciej niż LoRa przy ustawieniach typowych dla MeshCore.

GDFU przesyła dane z szybkością **80 kb/s**. Nie musimy aktualizować repeatera z odległości kilkudziesięciu kilometrów. Wystarczy, że uda się to zrobić bez wspinania się na maszt.

GDFU pracuje na osobnej częstotliwości, więc przesyłanie firmware nie zajmuje kanału MeshCore ani nie generuje dodatkowego ruchu w sieci mesh. Jeśli odstęp między częstotliwościami jest wystarczająco duży, reszta sieci działa normalnie. Tylko aktualizowany repeater znika z sieci na czas pracy w trybie DFU.

## Trzy elementy GDFU

![Aplikacja w telefonie, pośrednik GDFU i repeater z bootloaderem GDFU](https://blog.meshcore.io/assets/images/2026/12/09/three-components.jpeg)

### Bootloader GDFU

Bootloader to niewielki program, który po włączeniu repeatera uruchamia MeshCore. Pozwala też wgrać nowy firmware.

Podstawą bootloadera GDFU jest [projekt OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX) Huwa Duddy’ego (oltaco), który z kolei bazuje na bootloaderze Adafruit nRF52. GDFU dodaje możliwość odbioru firmware przez radio SX1262.

Gdy repeater przejdzie w tryb aktualizacji firmware (DFU), co pewien czas zgłasza przez radio swoją obecność i czeka, aż pośrednik GDFU rozpocznie aktualizację.

Bootloader działa niezależnie od MeshCore. Dzięki temu możemy uratować repeater, nawet jeśli sam MeshCore przestał się uruchamiać.

### Pośrednik GDFU (proxy)

Jak więc przesłać firmware z telefonu, skoro nie ma on radia sub-GHz? Potrzebujemy pośrednika.

Tę rolę pełni płytka ESP32 z radiem SX1262 lub SX1276. Telefon przesyła do niej firmware przez Bluetooth Low Energy (BLE), a ona przekazuje go dalej do repeatera przez GFSK.

Na początek dobrze sprawdzi się Heltec WiFi LoRa 32 V3. Ma wszystko, czego potrzebuje pośrednik, a do tego wyświetlacz OLED, na którym widać postęp aktualizacji.

Masz taką płytkę i leży w szufladzie? Właśnie znalazło się dla niej zajęcie.

### Aplikacja GDFU

W aplikacji GDFU wyszukasz repeatery, skonfigurujesz pośrednika, wybierzesz firmware i sprawdzisz postęp aktualizacji.

Aplikacja działa na Androidzie i iOS. Do aktualizacji repeatera nie potrzebujesz laptopa ani znajomości poleceń terminala.

Tak wygląda cała droga, jaką pokonuje firmware.

**Telefon → Bluetooth → pośrednik GDFU → łącze radiowe GFSK → repeater**

W zasięgu Bluetooth telefonu musi być tylko pośrednik. Resztę dystansu pokonuje sygnał radiowy w paśmie sub-GHz.

## Co to daje w praktyce?

Przy dobrych antenach, sprzyjającym ukształtowaniu terenu i bezpośredniej widoczności między antenami zasięg łącza GFSK w paśmie sub-GHz może wynieść kilka kilometrów. W przypadku odległych instalacji oszczędza nam to wielu wyjazdów.

- **Mniej dojazdów.** Repeater zaktualizujesz z pobliskiej drogi, parkingu lub innego łatwo dostępnego miejsca.
- **Bez wspinaczki i otwierania obudowy.** Nie ryzykujesz rozszczelnienia instalacji.
- **Szybsze aktualizacje.** Wgranie nowej wersji na odległe repeatery zajmuje znacznie mniej czasu.
- **Bez dodatkowego ruchu w sieci mesh.** Transmisja odbywa się poza kanałem MeshCore.
- **Jeden pośrednik, wiele repeaterów.** Jeden przenośny pośrednik wystarczy do obsługi wszystkich zgodnych repeaterów, którymi się opiekujesz.
- **Zdalne przywracanie urządzeń do działania.** Po nieudanej aktualizacji lub awarii głównego oprogramowania nie zawsze trzeba jechać na miejsce.
- **Niezawodna transmisja.** Sumy kontrolne CRC, potwierdzenia, retransmisje i weryfikacja firmware pozwalają wykrywać i korygować błędy transmisji.

To, że możesz połączyć się z repeaterem przez MeshCore, nie gwarantuje łączności przez GDFU. Zależy ona od terenu, anten, mocy nadawania i warunków radiowych.

## Jak skonfigurować GDFU i zaktualizować repeater?

W tym poradniku rolę repeatera pełni Heltec T114, a pośrednika - Heltec WiFi LoRa 32 V3. Na obu urządzeniach sprawdziliśmy działanie GDFU w praktyce.

### 1. Przygotuj repeater

Zanim zamontujesz repeater w trudno dostępnym miejscu, wymień jego bootloader na bootloader GDFU.

1. Otwórz [repozytorium GDFU Bootloader](https://github.com/jbrazio/gdfu-bootloader).
2. Pobierz bootloader z obsługą GFSK odpowiedni dla Twojej płytki i częstotliwości pracy radia.
3. Wgraj go przez USB lub SWD.
4. Zainstaluj zgodną wersję [firmware repeatera MeshCore](https://github.com/meshcore-dev/MeshCore/commit/25f9f38e98f1a47522e3f58ef00f87fb6d0683d8). Obsługa GDFU trafiła do gałęzi `dev` w commicie `25f9f38`.
5. Sprawdź, czy repeater może przejść w tryb DFU.

Robisz to tylko raz. Od tej pory główne oprogramowanie możesz aktualizować drogą radiową.

Twój repeater jest już na maszcie i ma bootloader OTAFIX? Wystarczy, że znajdziesz się w zasięgu Bluetooth i wgrasz bootloader GDFU przez BLE DFU. Być może trzeba będzie jeszcze raz wspiąć się na wieżę, żeby znaleźć się w zasięgu Bluetooth, ale przynajmniej obejdzie się bez zdejmowania repeatera i otwierania obudowy.

Bootloader z obsługą GFSK nadal obsługuje USB DFU, więc w razie potrzeby możesz przywrócić repeater do działania za pomocą kabla.

### 2. Przygotuj pośrednika GDFU

1. Otwórz [repozytorium GDFU Proxy](https://github.com/jbrazio/gdfu-proxy).
2. Pobierz firmware pośrednika dla swojej płytki ESP32.
3. Podłącz płytkę do komputera przez USB i wgraj firmware zgodnie z instrukcją w repozytorium.
4. Podłącz antenę dostosowaną do częstotliwości pracy radia.
5. Włącz zasilanie pośrednika.

Po uruchomieniu pośrednik będzie widoczny przez Bluetooth pod nazwą `GFSK DFU PROXY`.

Odłącz go od komputera, podłącz do powerbanku przez USB i ruszaj w teren.

### 3. Zainstaluj aplikację GDFU

Pobierz aplikację na swój telefon.

- [Android - Google Play](https://play.google.com/store/apps/details?id=pt.meshcore.gdfu)
- [iOS - App Store](https://apps.apple.com/app/gfsk-dfu-firmware-updater/id6837293282)

Uruchom aplikację i połącz się z pośrednikiem.

Sprawdź, czy pośrednik i repeater korzystają z tego samego profilu radiowego GDFU. Profil repeatera ustala się podczas kompilacji bootloadera. Jeśli profile się różnią, zmień profil pośrednika w aplikacji.

Używaj sprzętu i anten dostosowanych do wybranej częstotliwości i przestrzegaj lokalnych przepisów radiowych.

### 4. Zaktualizuj repeater

1. Wybierz łatwo dostępne miejsce, z którego masz dobrą łączność radiową z repeaterem.
2. Włącz pośrednika GDFU.
3. Uruchom aplikację GDFU i połącz się z pośrednikiem przez Bluetooth.
4. Sprawdź profil radiowy i moc nadawania.
5. Korzystając ze zdalnego zarządzania w MeshCore, wyślij do repeatera polecenie `start ota`.
6. Poczekaj, aż repeater pojawi się na liście urządzeń wykrytych przez aplikację.
7. Wybierz repeater, który chcesz zaktualizować.
8. Wybierz odpowiedni pakiet firmware. Możesz go pobrać bezpośrednio w aplikacji.
9. Rozpocznij aktualizację i obserwuj jej postęp.
10. Po zakończeniu aktualizacji poczekaj, aż repeater uruchomi się ponownie.
11. Połącz się z repeaterem przez MeshCore i sprawdź wersję firmware.

Gotowe! Repeater zaktualizowany, a nawet nie trzeba było do niego podchodzić.

## O czym warto pamiętać?

Zanim zamontujesz repeater w trudno dostępnym miejscu, przetestuj cały proces na stole warsztatowym.

Nie każda płytka z nRF52840 jest zgodna z GDFU. Sprawdź listę obsługiwanego sprzętu w repozytorium projektu. Zwróć uwagę, na których płytkach autorzy przetestowali działanie GDFU, a dla których sprawdzili tylko, czy kod się kompiluje.

## Od społeczności dla społeczności

Budowa sieci mesh to dopiero połowa pracy. Druga połowa to dbanie o to, by w miarę rozwoju sieci wszystko nadal działało i miało aktualne oprogramowanie.

GDFU powstało, gdy zaczęliśmy sprawdzać, co jeszcze potrafi sprzęt, który już mamy, i dzielić się wynikami.

Kod źródłowy wszystkich trzech elementów GDFU jest otwarty.

- [Aplikacja GDFU](https://github.com/jbrazio/gdfu) (MIT)
- [GDFU Proxy](https://github.com/jbrazio/gdfu-proxy) (GPL-3.0)
- [GDFU Bootloader](https://github.com/jbrazio/gdfu-bootloader) (MIT)

Więcej informacji znajdziesz na [stronie projektu w serwisie MeshCore Portugal](https://www.meshcore.pt/en/projects/gdfu).

Jeśli wypróbujesz GDFU, daj nam znać, jak poszło. Szczególnie ciekawi nas, jaki zasięg udało Ci się uzyskać, jakich anten używasz i na jakim nowym sprzęcie udało Ci się uruchomić GDFU.

Może przy kolejnym wydaniu MeshCore drabina zostanie w domu.

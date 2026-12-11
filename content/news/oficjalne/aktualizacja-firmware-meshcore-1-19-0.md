---
title: Zmiany w firmware MeshCore 1.19.0 - telemetria GPS i dostęp tylko do odczytu
description: MeshCore 1.19.0 pozwala śledzić ruch węzłów na podstawie danych GPS. W repeaterach i czujnikach można teraz ustawić osobne hasło do logowania w trybie tylko do odczytu.
createdAt: 03.12.2026
updatedAt: 06.12.2026
themeColor: '#21263d'
sourceUrl: https://blog.meshcore.io/2026/12/03/release-1-19-0
sourceAuthor: meshcore
tags: [Lista zmian, Oprogramowanie]
---

# Telemetria GPS i dostęp tylko do odczytu w MeshCore 1.19.0
![MeshCore Firmware](https://blog.meshcore.io/assets/images/firmware_release.jpg)

3 grudnia 2026 r. ukazała się wersja **v1.19.0** oprogramowania MeshCore.
Na stronie [flasher.meshcorepolska.org](https://flasher.meshcorepolska.org) możesz zainstalować oprogramowanie na swoim urządzeniu lub zaktualizować je do nowszej wersji.

## Nowe funkcje
- Repeatery mogą automatycznie wysyłać telemetrię w trybie push ([#3892](https://github.com/meshcore-dev/MeshCore/pull/3892))
- Companiony połączone przez Wi-Fi można wykrywać w sieci lokalnej przez mDNS. W tym wydaniu funkcja jest włączona tylko na Heltec V4 ([#3770](https://github.com/meshcore-dev/MeshCore/pull/3770))
- Modem KISS pozwala skonfigurować interwał resetowania automatycznej regulacji wzmocnienia (AGC), wzmocnienie modułu radiowego (FEM) oraz podbite wzmocnienie odbioru (RX boosted gain) na obsługiwanym sprzęcie ([#3496](https://github.com/meshcore-dev/MeshCore/pull/3496))
- W CLI companiona dodano `get adc.multiplier` i `set adc.multiplier` do kalibracji pomiaru napięcia akumulatora ([#3785](https://github.com/meshcore-dev/MeshCore/pull/3785))
- W CLI można ustawić własną nazwę Bluetooth companiona ([#3754](https://github.com/meshcore-dev/MeshCore/pull/3754))
- Polecenia `get advert.loc` i `set advert.loc` pozwalają sprawdzić i zmienić sposób dołączania pozycji do advertów, także w firmware bez obsługi GPS. Polecenie `gps advert` nadal działa w wersjach z obsługą GPS, co zachowuje zgodność z dotychczasowymi narzędziami ([#3815](https://github.com/meshcore-dev/MeshCore/pull/3815))
- Interfejs companiona - dwukrotne kliknięcie przycisku menu blokuje joystick ([#3931](https://github.com/meshcore-dev/MeshCore/pull/3931))
- Czujnik może wysłać nową pozycję subskrybentom telemetrii GPS, gdy przemieści się o określoną odległość ([#3936](https://github.com/meshcore-dev/MeshCore/pull/3936))
- Repeatery i czujniki - dodano hasło `ro.password` do logowania z uprawnieniami tylko do odczytu ([#4014](https://github.com/meshcore-dev/MeshCore/pull/4014))

## Usprawnienia
- T-Beam Supreme - dodano Wi-Fi ([#3627](https://github.com/meshcore-dev/MeshCore/pull/3627))
- Heltec V4 TFT - dodano Wi-Fi w wariancie BLE ([#3614](https://github.com/meshcore-dev/MeshCore/pull/3614))
- RAK4631 - automatyczne wykrywanie typu wyświetlacza ([#3651](https://github.com/meshcore-dev/MeshCore/pull/3651))
- Thinknode M5 - włączono Wi-Fi w wariancie companiona USB ([#3680](https://github.com/meshcore-dev/MeshCore/pull/3680))
- Thinknode M8 - wszystkie warianty firmware kompilują teraz kod obsługi czujników. Poprawka umożliwia kompilację wersji repeatera i room serwera ([#3509](https://github.com/meshcore-dev/MeshCore/pull/3509))
- Poprawiono reguły obsługi zakresu regionalnego `scope 0` ([#3682](https://github.com/meshcore-dev/MeshCore/pull/3682))
- Dodano polecenie CLI do włączania i wyłączania brzęczyka companiona ([#3603](https://github.com/meshcore-dev/MeshCore/pull/3603))
- Pakiety bez sumy kontrolnej CRC są odrzucane ([#3739](https://github.com/meshcore-dev/MeshCore/pull/3739))
- SenseCAP Solar P1 Pro - dodano obsługę białej diody stanu o niskim poborze mocy ([#3599](https://github.com/meshcore-dev/MeshCore/pull/3599))
- RAK4631 automatycznie usypia wbudowane radio SX1262 przy współpracy z modułem RAK13302 ([#3613](https://github.com/meshcore-dev/MeshCore/pull/3613))
- Wio Tracker L1 E-Ink - dodano wariant firmware repeatera ([#3623](https://github.com/meshcore-dev/MeshCore/pull/3623))
- Dodano obsługę modułu RAK16000 (INA219 pod adresem `0x41`) ([#3778](https://github.com/meshcore-dev/MeshCore/pull/3778))
- Na wybranych urządzeniach usprawniono oczekiwanie na gotowość wyświetlacza e-ink. Wyświetlacz przechodzi w stan uśpienia po wyłączeniu, jeśli ustawienia przewidują pozostawienie obrazu na ekranie ([#3793](https://github.com/meshcore-dev/MeshCore/pull/3793))
- `GPS_BAUD_PROBE_LIST` pozwala określić na etapie kompilacji, jakie prędkości transmisji ma sprawdzić sterownik GPS `NmeaGpsDriver`. Włączono tę opcję na Station G2 i G3 ([#3798](https://github.com/meshcore-dev/MeshCore/pull/3798))
- Ograniczono czas pierwszej próby ustalenia pozycji po uruchomieniu urządzenia w okresowym trybie GPS ([#3823](https://github.com/meshcore-dev/MeshCore/pull/3823))
- RAK4631 - ustawienie limitu czasu pierwszego ustalenia pozycji i polecenie diagnostyczne są przekazywane do sterownika GPS korzystającego z portu szeregowego ([#3844](https://github.com/meshcore-dev/MeshCore/pull/3844))
- Moduły GPS RAK korzystające z I2C obsługują synchronizację czasu ([#3843](https://github.com/meshcore-dev/MeshCore/pull/3843))
- Thinknode M1 - włączono GPS w wariancie companiona USB ([#3929](https://github.com/meshcore-dev/MeshCore/pull/3929))
- Interfejs companiona - dodano kompaktowy układ zegara i daty dla ekranów 128 × 64, zabezpieczenie zegara RTC oraz odświeżanie ekranu e-ink co minutę ([#3966](https://github.com/meshcore-dev/MeshCore/pull/3966))
- `GpsGuard` sprawdza, czy data i czas z danych NMEA lub modułu RAK12500 mieszczą się w dopuszczalnych zakresach ([#3972](https://github.com/meshcore-dev/MeshCore/pull/3972))
- Ujednolicono działanie wyświetlaczy e-ink ([#3659](https://github.com/meshcore-dev/MeshCore/pull/3659), [#3687](https://github.com/meshcore-dev/MeshCore/pull/3687), [#3724](https://github.com/meshcore-dev/MeshCore/pull/3724))
- Ujednolicono polecenia CLI do obsługi GPS i dodano obsługę okresowego ustalania pozycji oraz ustalania pozycji na żądanie ([#3753](https://github.com/meshcore-dev/MeshCore/pull/3753))
- Przebudowano kod zadania odpowiedzialnego za interfejs użytkownika ([#3881](https://github.com/meshcore-dev/MeshCore/pull/3881))

## Nowo obsługiwane urządzenia
- Waveshare ESP32-C3 Zero ([#3677](https://github.com/meshcore-dev/MeshCore/pull/3677))
- Heltec MeshPocket V2 ([#3803](https://github.com/meshcore-dev/MeshCore/pull/3803))
- Nucleo-WL55 ([#3762](https://github.com/meshcore-dev/MeshCore/pull/3762))
- LilyGO T3 STM32 ([#3648](https://github.com/meshcore-dev/MeshCore/pull/3648))
- DFRobot LoRaWAN ESP32-S3 ([#3664](https://github.com/meshcore-dev/MeshCore/pull/3664))
- Układy RP2350 ([#3774](https://github.com/meshcore-dev/MeshCore/pull/3774))
- Heltec RC52 ([#3032](https://github.com/meshcore-dev/MeshCore/pull/3032))

## Poprawki błędów i pozostałe zmiany
- Companion - przesunięcie strefy czasowej może mieć wartość ułamkową ([#3610](https://github.com/meshcore-dev/MeshCore/pull/3610))
- Ekran BLE jest ukrywany w wariantach firmware bez obsługi BLE ([#3606](https://github.com/meshcore-dev/MeshCore/pull/3606))
- Naprawiono awarię companiona przy obsłudze wysyłania wiadomości na kanał ([#3643](https://github.com/meshcore-dev/MeshCore/pull/3643))
- Naprawiono kompilację modemu KISS na sześciu platformach z ESP32-S3 ([#3667](https://github.com/meshcore-dev/MeshCore/pull/3667))
- Interfejs wyświetla strefy czasowe z przesunięciem w krokach co 15 minut ([#3617](https://github.com/meshcore-dev/MeshCore/pull/3617))
- Wyszukiwanie kontaktów pomija puste wpisy kontaktów anonimowych, co poprawia obsługę wymiany kluczy ECDH ([#3639](https://github.com/meshcore-dev/MeshCore/pull/3639))
- Naprawiono konwersję ujemnych wartości mocy nadawania w `CommonRadioPrefs` ([#3615](https://github.com/meshcore-dev/MeshCore/pull/3615))
- T-Echo korzysta ze sterownika wyświetlacza e-ink `GxEPD2_154_D67` ([#3702](https://github.com/meshcore-dev/MeshCore/pull/3702))
- LR2021 - naprawiono zmianę częstotliwości w trakcie pracy ([#3692](https://github.com/meshcore-dev/MeshCore/pull/3692))
- Licznik zduplikowanych pakietów zatrzymuje się na wartości maksymalnej ([#3688](https://github.com/meshcore-dev/MeshCore/pull/3688))
- Dodano inicjalizację licznika błędów odbioru ([#3715](https://github.com/meshcore-dev/MeshCore/pull/3715))
- M5Stack Unit C6L - dodano brakujące flagi USB CDC w konfiguracji kompilacji modemu KISS ([#3099](https://github.com/meshcore-dev/MeshCore/pull/3099))
- MeshTracker X1 - naprawiono kompilację modemu KISS, uwzględniając bibliotekę MicroNMEA we wszystkich wariantach ([#3637](https://github.com/meshcore-dev/MeshCore/pull/3637))
- Naprawiono awarię podczas zastępowania kontaktów przy uruchamianiu urządzenia ([#3782](https://github.com/meshcore-dev/MeshCore/pull/3782))
- Naprawiono kompilację wariantów `Generic_ESPNOW_*` dla płytek bez radia LoRa ([#3725](https://github.com/meshcore-dev/MeshCore/pull/3725))
- Naprawiono przepełnienie bufora odpowiedzi CLI ([#3807](https://github.com/meshcore-dev/MeshCore/pull/3807))
- Naprawiono odczyt poza granicami bufora NMEA w bibliotece MicroNMEA ([#3819](https://github.com/meshcore-dev/MeshCore/pull/3819))
- W okresowym trybie GPS naprawiono przedwczesne kończenie sesji przed synchronizacją czasu ([#3845](https://github.com/meshcore-dev/MeshCore/pull/3845))
- Naprawiono błąd blokady współbieżnego dostępu do modułu kryptograficznego CC310 ([#3849](https://github.com/meshcore-dev/MeshCore/pull/3849))
- XIAO ESP32-S3 Wio - naprawiono komunikację szeregową przez USB ([#3726](https://github.com/meshcore-dev/MeshCore/pull/3726))
- Naprawiono ponowne wysyłanie trasy powrotnej po odebraniu potwierdzenia (ACK) rozsyłanego w trybie flood ([#3903](https://github.com/meshcore-dev/MeshCore/pull/3903))
- Heltec T096 - włączono poprawkę rejestru `0x8B5` ([#3835](https://github.com/meshcore-dev/MeshCore/pull/3835))
- Thinknode M6 - magistrala I2C jest zwalniana przed wykryciem zegara RTC ([#3926](https://github.com/meshcore-dev/MeshCore/pull/3926))
- Współrzędne są ukryte do czasu ustalenia pozycji przez GPS ([#3912](https://github.com/meshcore-dev/MeshCore/pull/3912))
- Naprawiono nadpisywanie wpisu administratora, gdy wszystkie miejsca na liście kontroli dostępu klientów (ACL) zajmują wpisy administratorów ([#3950](https://github.com/meshcore-dev/MeshCore/pull/3950))
- Poprawiono zakończenie ciągów znaków z nazwami kontaktów ([#3945](https://github.com/meshcore-dev/MeshCore/pull/3945))
- Interfejs companiona informuje o braku pakietów ogłoszeniowych (advertów) lub odczytów z czujników ([#3914](https://github.com/meshcore-dev/MeshCore/pull/3914))
- CLI czujników - dodano sprawdzenia dla polecenia `io` ([#3974](https://github.com/meshcore-dev/MeshCore/pull/3974))

## Nowe polecenia GPS w CLI

Dokumentacja opisuje m.in. tryb okresowy, ustalanie pozycji na żądanie, synchronizację zegara i diagnostykę GPS.

- [Polecenia GPS dla repeaterów i room serwerów](https://docs.meshcorepolska.org/cli-commands#gps-gdy-obsluga-gps-jest-wkompilowana)
- [Polecenia GPS w CLI companiona](https://docs.meshcorepolska.org/companion-cli#gps)

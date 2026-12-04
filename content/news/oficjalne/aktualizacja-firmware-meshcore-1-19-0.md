---
title: Zmiany w firmware MeshCore 1.19.0 - telemetria GPS i dostęp tylko do odczytu
description: MeshCore 1.19.0 pozwala śledzić ruch węzłów na podstawie danych GPS. W repeaterach i czujnikach można teraz ustawić osobne hasło do logowania w trybie tylko do odczytu.
createdAt: 03.12.2026
themeColor: '#21263d'
sourceUrl: https://blog.meshcore.io/2026/12/03/release-1-19-0
sourceAuthor: meshcore
tags: [Lista zmian, Oprogramowanie]
---

# Telemetria GPS i dostęp tylko do odczytu w MeshCore 1.19.0
![MeshCore Firmware](https://blog.meshcore.io/assets/images/firmware_release.jpg)

3 grudnia 2026 r. ukazała się wersja **v1.19.0** oprogramowania MeshCore.
Na stronie [flasher.meshcore.io](https://flasher.meshcore.io) możesz zainstalować oprogramowanie na swoim urządzeniu lub zaktualizować je do nowszej wersji.

## Nowe funkcje
- Interfejs companiona - dwukrotne kliknięcie przycisku menu blokuje joystick ([#3931](https://github.com/meshcore-dev/MeshCore/pull/3931))
- Czujnik może wysłać nową pozycję subskrybentom telemetrii GPS, gdy przemieści się o określoną odległość ([#3936](https://github.com/meshcore-dev/MeshCore/pull/3936))
- Repeatery i czujniki - dodano hasło `ro.password` do logowania z uprawnieniami tylko do odczytu ([#4014](https://github.com/meshcore-dev/MeshCore/pull/4014))

## Usprawnienia
- Thinknode M1 - włączono GPS w wariancie companiona USB ([#3929](https://github.com/meshcore-dev/MeshCore/pull/3929))
- Interfejs companiona - dodano kompaktowy układ zegara i daty dla ekranów 128 × 64, zabezpieczenie zegara RTC oraz odświeżanie ekranu e-ink co minutę ([#3966](https://github.com/meshcore-dev/MeshCore/pull/3966))
- `GpsGuard` sprawdza, czy data i czas z danych NMEA lub modułu RAK12500 mieszczą się w dopuszczalnych zakresach ([#3972](https://github.com/meshcore-dev/MeshCore/pull/3972))

## Nowo obsługiwane urządzenia
- Waveshare ESP32-C3 Zero ([#3677](https://github.com/meshcore-dev/MeshCore/pull/3677))
- Heltec MeshPocket V2 ([#3803](https://github.com/meshcore-dev/MeshCore/pull/3803))

## Poprawki błędów i pozostałe zmiany
- XIAO ESP32-S3 Wio - naprawiono komunikację szeregową przez USB ([#3726](https://github.com/meshcore-dev/MeshCore/pull/3726))
- Naprawiono ponowne wysyłanie trasy powrotnej po odebraniu potwierdzenia (ACK) rozsyłanego w trybie flood ([#3903](https://github.com/meshcore-dev/MeshCore/pull/3903))
- Heltec T096 - włączono poprawkę rejestru `0x8B5` ([#3835](https://github.com/meshcore-dev/MeshCore/pull/3835))
- Thinknode M6 - magistrala I2C jest zwalniana przed wykryciem zegara RTC ([#3926](https://github.com/meshcore-dev/MeshCore/pull/3926))
- Współrzędne są ukryte do czasu ustalenia pozycji przez GPS ([#3912](https://github.com/meshcore-dev/MeshCore/pull/3912))
- Naprawiono nadpisywanie wpisu administratora, gdy wszystkie miejsca na liście kontroli dostępu klientów (ACL) zajmują wpisy administratorów ([#3950](https://github.com/meshcore-dev/MeshCore/pull/3950))
- Poprawiono zakończenie ciągów znaków z nazwami kontaktów ([#3945](https://github.com/meshcore-dev/MeshCore/pull/3945))
- Interfejs companiona informuje o braku pakietów ogłoszeniowych (advertów) lub odczytów z czujników ([#3914](https://github.com/meshcore-dev/MeshCore/pull/3914))
- CLI czujników - dodano sprawdzenia dla polecenia `io` ([#3974](https://github.com/meshcore-dev/MeshCore/pull/3974))

---
title: Jak MeshCore znajduje nowe trasy?
description: Co się dzieje, gdy repeater na zapisanej trasie przestaje działać? Zobacz, jak MeshCore dzięki rozgłaszaniu (flood) i potwierdzeniom ACK znajduje nową drogę.
createdAt: 16.12.2026
themeColor: '#86a42c'
sourceUrl: https://blog.meshcore.io/2026/12/16/route-finding
sourceAuthor: seeed-studio
tags: [Poradnik, Oprogramowanie]
---

# Jak MeshCore znajduje nową trasę, gdy repeater przestaje działać?
MeshCore wykorzystuje radia LoRa do wymiany wiadomości bez połączenia z internetem. **Companion** to urządzenie, za pomocą którego wysyłasz i odbierasz wiadomości. **Repeater** rozszerza zasięg sieci, przekazując pakiety między urządzeniami, które nie słyszą się bezpośrednio.

Załóżmy, że używasz [MeshTrackera X1](/dokumentacja/schematy/sensecap-meshtracker-x1) i piszesz do kontaktu znajdującego się poza bezpośrednim zasięgiem. Zarówno Ty, jak i Twój rozmówca jesteście w zasięgu dwóch repeaterów: A i B. Ostatnia wiadomość prywatna dotarła do odbiorcy przez repeater A, a Twój X1 zapisał tę trasę. Jeśli A przestanie działać, jak MeshCore znajdzie drogę przez B?

## Co X1 pamięta o kontakcie?
Companion, taki jak X1, przechowuje **klucz publiczny** kontaktu oraz **trasę wychodzącą** do niego.

- **Klucz publiczny** pozwala obu urządzeniom ustalić wspólny sekret używany do szyfrowania wiadomości. Urządzenia mogą wymienić klucze publiczne za pomocą podpisanych [advertów](/dokumentacja/meshcore/wprowadzenie#podstawowe-pojecia). **Advert 0-hop** dociera tylko do urządzeń w bezpośrednim zasięgu, a **advert do wszystkich** może dotrzeć dalej dzięki repeaterom.
- **Trasa wychodząca** mówi X1, przez które repeatery ma wysłać wiadomość. Jeśli repeater A zniknie z sieci, zaktualizować trzeba tylko trasę.

![Advert 0-hop dociera tylko do repeatera, a advert do wszystkich jest przekazywany dalej do odbiorcy](https://blog.meshcore.io/assets/images/2026/12/16/image.png)

Advert odebrany przez repeater A informuje, którędy dotarł do Ciebie. Twoja następna wiadomość prywatna biegnie w przeciwnym kierunku i korzysta z Twojej własnej trasy wychodzącej. Gdy oba urządzenia mają już zapisane swoje dane kontaktowe, mogą znaleźć nową trasę bez ponownej wymiany advertów.

![Przy rozgłaszaniu (flood) wiadomość od nadawcy przekazują do odbiorcy oba repeatery: A i B](https://blog.meshcore.io/assets/images/2026/12/16/image%202.png)

## Kiedy repeater B może przekazać wiadomość?
Przy **zapisanej trasie** (direct) pakiet zawiera listę repeaterów, z których ma kolejno skorzystać. Każdy repeater pasujący do następnej pozycji usuwa ją z listy i przekazuje pakiet dalej. Jeśli jedyną pozycją jest A, repeater B może usłyszeć transmisję, ale nie ma polecenia, aby ją przekazać. Ponawianie wysyłki tą samą trasą nadal pomija B.

Przy **rozgłaszaniu** (flood) trasa jest na początku pusta. Każdy repeater, który może przekazać pakiet, dopisuje do niej swój identyfikator. Kopia, która dotarła przez B, zawiera więc informację o tym przeskoku. Odbiorca może dzięki temu przekazać nadawcy, którędy przeszła wiadomość.

Kanały publiczne i prywatne również korzystają z rozgłaszania. Rozgłaszana wiadomość prywatna pozostaje zaszyfrowana dla jednego odbiorcy, więc repeater B może ją przekazać, nie mogąc odczytać jej treści.

## Jak X1 poznaje nową trasę, gdy repeater A przestaje działać?
Gdy repeater A przestaje działać, następna wiadomość prywatna nadal jest wysyłana zapisaną trasą przez A. Jeśli aplikacja nie doczeka się potwierdzenia dostarczenia (ACK), wie tylko tyle, że dostarczenie nie zostało potwierdzone. Mogła zaginąć sama wiadomość albo odpowiedź w drodze powrotnej.

![Stara trasa przez A zawodzi, ponowienie przez flood przechodzi przez B, a następna wiadomość korzysta z nowej trasy](https://blog.meshcore.io/assets/images/2026/12/16/image%201.png)

### 1. Aplikacja ponawia wysyłkę
Jeśli przerwa w działaniu była krótka, ponowna próba przez A może się udać. Gdy próby direct się wyczerpią, a ponawianie przez flood jest włączone, aplikacja może wysłać zaszyfrowaną wiadomość prywatną przez rozgłaszanie. Liczba prób zależy od wersji aplikacji i ustawień wiadomości. X1 może teraz dotrzeć do odbiorcy każdą dostępną drogą, również przez B.

### 2. Odbiorca odsyła trasę, która zadziałała
Repeater B dopisuje swój identyfikator i przekazuje wiadomość dalej. Urządzenie odbiorcy kopiuje zapisaną trasę do raportu doręczenia, dołącza ACK i odsyła ten raport osobnym pakietem rozgłaszanym (flood). Nawet jeśli wróci on przez inny repeater, nadal opisuje pierwotną drogę od X1 przez B do odbiorcy. To rozróżnienie jest ważne, gdy łącze działa lepiej w jednym kierunku niż w drugim.

### 3. X1 zapisuje trasę przez B dla następnej wiadomości
Firmware companiona zapisuje otrzymaną trasę jako trasę wychodzącą kontaktu i dopasowuje ACK do oczekującej wiadomości. ACK potwierdza, że urządzenie odbiorcy ją otrzymało, a trasa mówi X1, którędy wysłać następną. Jeśli raport zaginie, odbiorca może już widzieć wiadomość, podczas gdy nadawca nie ma ani potwierdzenia, ani nowej trasy.

## Co zrobić, gdy wiadomość prywatna pozostaje niepotwierdzona?
1. Poczekaj, aż skończą się trwające ponowienia. Sprawdź w ustawieniach wiadomości w aplikacji, czy dozwolone są próby flood. Wysyłanie kilku kopii w trakcie ponawiania zwiększa ruch w sieci i utrudnia interpretację wyników.
2. Jeśli kontakt nadal pokazuje starą trasę przez A, użyj dla niego opcji **Reset Path** (resetowanie trasy). Trasa wychodząca zostanie oznaczona jako nieznana, a klucz publiczny pozostanie zapisany. Wyślij jedną krótką wiadomość testową i poczekaj na ACK.
3. Jeśli test się powiedzie, ponownie sprawdź trasę wychodzącą kontaktu. Nowo zapisana trasa przez B pokazuje, którędy wiadomość testowa dotarła do odbiorcy. Wyślij drugą wiadomość w zwykły sposób, aby sprawdzić, czy X1 może ponownie użyć tej trasy.
4. Jeśli rozgłaszanie również zawiedzie, sprawdź, czy drugie urządzenie jest włączone i znajduje się w zasięgu sieci. Jeśli masz dostęp do konfiguracji repeatera B, sprawdź jego ustawienia [regionów](/dokumentacja/meshcore/regionalizacja-wiadomosci) i limity przeskoków (hopów). Repeater może usłyszeć pakiet, a mimo to go nie przekazać.

## Odbiorca dostał wiadomość. Dlaczego aplikacja nadal pokazuje ją jako niepotwierdzoną?
Poproś rozmówcę, aby w odpowiedzi podał godzinę wysłania albo kilka słów z wiadomości. Jeśli potrafi ją zidentyfikować, droga do niego zadziałała, a brak ACK wskazuje na problem z raportem zwrotnym lub jego przetworzeniem. Odpowiedź, która do Ciebie dotrze, jest świeżym przykładem ruchu w przeciwnym kierunku, nawet jeśli wcześniejszy raport zaginął.

## Czy ustawić trasę przez B ręcznie, jeśli słyszę jego adverty?
To, że słyszysz repeater B, oznacza tylko, że jego sygnał dociera do Ciebie. Druga część trasy pozostaje niesprawdzona. Jeśli wiesz, że B jest w zasięgu obu urządzeń, ustaw go ręcznie jako trasę i sprawdź, czy otrzymasz ACK. W przeciwnym razie skorzystaj z rozgłaszania, aby sieć sama wskazała działającą drogę.

Jeśli repeater A był jedynym połączeniem, komunikacja może wrócić, gdy A znów zacznie działać, pojawi się inna trasa albo oba companiony znajdą się w swoim bezpośrednim zasięgu.

---
title: Zmiany w Ripple UI 13.0 - zarządzanie trasami na mapie
description: Ripple UI 13.0 zapisuje historię tras dla każdego kontaktu i pomaga wybrać najlepszą trasę na podstawie pozycji GPS i skuteczności transmisji.
createdAt: 21.12.2026
sourceUrl: https://blog.meshcore.io/2026/12/21/ripple-13.0
sourceAuthor: scott-powell
tags: [Oprogramowanie, Lista zmian]
---

# Ripple UI v13.0 - historia tras, podpowiedzi i statystyki
Najnowsze wydanie firmware z interfejsem Ripple UI przynosi kilka poprawek i usprawnień.

- Na nowym ekranie **Path** możesz zarządzać trasami przychodzącymi i wychodzącymi każdego kontaktu bezpośrednio na mapie.
- Gdy na liście **Discover** brakuje miejsca, urządzenie usuwa teraz wpis o najdalszym węźle zamiast najstarszego wpisu.
- Wydłużono limity czasu nadawania.
- Zakończono obsługę profili sieci Ripple.
- Wiadomości przewijają się szybciej.
- Przy kanałach z wyłączonymi powiadomieniami pojawiły się małe ikony wyciszenia.
- Ulepszono pasek tytułu na ekranie głównym.

## Nowy sposób zarządzania trasami
Pod maską sporo się zmieniło. Pewnie zanudziłbym was, gdybym zaczął to wszystko opisywać, ale przez ostatnie dwa miesiące udało mi się kawałek po kawałku uporządkować sporą część kodu.

Zmieniłem między innymi sposób przechowywania danych kontaktów. Trasy są teraz zapisywane osobno. Najbardziej podoba mi się to, że w wersji 13.0 urządzenie dużo lepiej sobie z nimi radzi.

- Dla każdego kontaktu urządzenie zapisuje historię par tras (przychodzącej i wychodzącej) wraz ze współrzędnymi geograficznymi.
- Po wybraniu opcji **Path** (Trasa) otwiera się zupełnie nowy ekran z mapą. Możesz przeglądać wszystkie trasy zapisane dla danego kontaktu i po kolei oglądać je na mapie. Wybierz parę i naciśnij **ENTER**, żeby zmienić obie trasy, zarówno przychodzącą, jak i wychodzącą.
- Możesz też nacisnąć przycisk **Find best** (Znajdź najlepszą trasę). Na mapie wygląda jak ikona odświeżania. Urządzenie wybierze parę tras najlepiej dopasowaną do twojej aktualnej pozycji GPS.

![Pary tras do repeatera na dachu zapisane w różnych lokalizacjach](https://blog.meshcore.io/assets/images/2026/12/21/contact-paths2.png)

Oto kilka par tras, które zapisałem, logując się z różnych miejsc do mojego repeatera na dachu. Czerwona pinezka wskazuje położenie kontaktu, a pomarańczowy okrąg pokazuje, gdzie mniej więcej znajdował się T-Deck w chwili ustalania trasy.

Dziś na przykład byłem w pobliskim parku. Zamiast logować się w trybie flood, żeby znaleźć trasę, wybrałem **Path**, nacisnąłem **Find best** (na T-Decku można też nacisnąć **B**), a potem **ENTER** (lub pomarańczowy przycisk **O**). Wystarczyło już tylko wybrać **Login**, żeby zalogować się bezpośrednio po wybranej trasie. I faktycznie udało się za pierwszym razem!

Właśnie tak chciałem, żeby trasy działały już ponad rok temu, więc... lepiej późno niż wcale. :-)

## Propozycje tras
Przy wysyłaniu wiadomości prywatnych w MeshCore irytowała mnie jedna rzecz. Masz już wybraną trasę do kontaktu i wysyłasz nią wiadomości w trybie bezpośrednim, a wystarczy, że *druga osoba* wyśle ci wiadomość w trybie flood, żeby stracić tę trasę.

Od wersji 13.0 urządzenie zapamiętuje *twój* wybór trasy niezależnie od wyboru drugiej osoby. Jeśli rozmówca ustali inną trasę po zresetowaniu poprzedniej i wysłaniu wiadomości w trybie flood albo ręcznie wybierze inną parę na nowym ekranie **Path**, na pasku tytułu zacznie migać komunikat **Path suggestion: [1]**. Liczba w nawiasach oznacza liczbę przeskoków.

![Migający komunikat z propozycją trasy z jednym przeskokiem](https://blog.meshcore.io/assets/images/2026/12/21/path-suggestion.png)

Gdy stukniesz pasek tytułu lub wybierzesz **Path**, urządzenie spróbuje znaleźć w historii parę, w której trasa *wychodząca* odpowiada propozycji. Możesz przełączyć się na tę parę lub wybrać **Reset Path** (Zresetuj trasę) i ustalić nową. Zmiana trasy może przecież oznaczać, że rozmówca jest teraz w innym miejscu.

## Statystyki tras
Dodałem też statystyki dla każdej trasy. Gdy przeglądasz zapisane trasy, na pasku tytułu widzisz odsetek udanych transmisji.

![Odsetek udanych transmisji na pasku tytułu w widoku trasy](https://blog.meshcore.io/assets/images/2026/12/21/path-success-rate.png)

Algorytm **Find best** uwzględnia teraz te statystyki. Powyższy przykład jest o tyle ciekawy, że bardziej niezawodna trasa ma więcej przeskoków. Przypuszczam, że na każdym z nich stosunek sygnału do szumu (SNR) jest wyższy.

## Lista Discover
Do tej pory, gdy lista **Discover** była pełna, po odebraniu advertu nowego węzła urządzenie usuwało *najstarszy* wpis. Teraz usuwa wpis o *najdalszym* węźle. Na razie limit wynosi 240 węzłów, ale pierwszeństwo mają te najbliższe. Dzięki temu jest większa szansa, że urządzenie rozpozna węzły na trasie i wyświetli ją na mapie.

![Lista Discover na T-Decku przed aktualizacją do wersji 13.0 i około sześciu godzin później](https://blog.meshcore.io/assets/images/2026/12/21/discover-overwrites-furthest.png)

Tak wyglądała lista **Discover** na moim T-Decku przed aktualizacją do wersji 13.0 i jakieś sześć godzin później. Widać, jak dalsze węzły ustąpiły miejsca bliższym.

## Coś dla oka
Tu i ówdzie dopracowałem też wygląd interfejsu. Na ekranie głównym po lewej stronie widać nowe ikony zakładek, a na kafelkach w widoku **Grid** (Siatka) pojawiły się małe ikony wyciszenia.

![Ikony zakładek i wyciszonych kanałów na ekranie głównym Ripple UI 13.0](https://blog.meshcore.io/assets/images/2026/12/21/new-home.png)

## Pobieranie
Wszystkie nowe wersje firmware są dostępne w [MeshCore Flasher](https://flasher.meshcorepolska.org).

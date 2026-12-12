---
title: meshcore-cli 1.6 - potoki, aliasy, obsługa zdarzeń i timery
description: Jak wyświetlić kontakty na mapie w terminalu, dodać kanał z kodu QR i automatycznie odnawiać subskrypcję telemetrii? Autor meshcore-cli pokazuje nowości w wersji 1.6.
createdAt: 10.12.2026
themeColor: '#2f2f32'
sourceUrl: https://blog.meshcore.io/2026/12/10/meshcore-cli
sourceAuthor: fdlamotte
tags: [Narzędzia, Oprogramowanie]
---

# meshcore-cli wychodzi z powłoki - ciąg dalszy odysei
![meshcore-cli](https://blog.meshcore.io/assets/images/2026/12/10/meshcore-cli.svg)

Historia meshcore-cli zaczęła się pod koniec stycznia 2025 roku. Scott wprowadzał wtedy protokół komunikacji z companionem, a ja [zaproponowałem skrypt](https://github.com/meshcore-dev/MeshCore/issues/9), który miał pomóc mi poznać ten protokół.

W [poprzednim wpisie na blogu](https://digitalsober.wordpress.com/2025/05/29/the-odyssey-of-meshcore-cli/), który napisałem z okazji wydania wersji 1.0, przedstawiłem meshcore-cli i opowiedziałem, jak z pojedynczego polecenia powłoki wyrósł pełnoprawny klient MeshCore z interfejsem wiersza poleceń.

## Co się zmieniło od wersji 1.0?

Wersja 1.0 meshcore-cli ukazała się w maju 2025 roku, czyli ponad 18 miesięcy temu. Przyjrzyjmy się, co się od tego czasu zmieniło.

### Wersje 1.1 i 1.2

W czerwcu, krótko po wydaniu 1.0, projekt wraz z biblioteką meshcore_py trafił pod skrzydła [organizacji meshcore-dev](https://github.com/meshcore-dev). Dołączył tam do firmware MeshCore, meshcore.js, konfiguratora i flashera.

W lipcu 2025 roku ukazała się wersja 1.1 z obsługą węzłów czujnikowych i żądań binarnych. W październiku wyszła wersja 1.2. Można już było zarządzać kanałami i śledzić trasy. Obie wersje wprowadziły niewielkie zmiany w stosunku do 1.0.

### Wersja 1.3

Najwięcej nowości w tym okresie przyniosła wersja 1.3. Ukazała się w listopadzie 2025 roku i rozwijałem ją do lutego 2026 roku. Część zmian, takich jak wykrywanie węzłów i obsługa zakresów regionalnych (_scope_), wynikała z nowych możliwości firmware.

Sporo zmieniło się też w samym kliencie. Na przykład obsługa dziennika odbioru `rxlog` otworzyła drogę do wprowadzenia `channel_echoes`. W tej wersji dodałem też polecenie `apply_to`, które pozwala wykonać tę samą operację na wszystkich węzłach spełniających warunki filtra. Można w ten sposób usunąć choćby wszystkie węzły, których nie było słychać od 30 dni.

### Droga do wersji 1.6

Po wersji 1.3 nowych funkcji było niewiele. W wersji 1.4 pojawił się tryb repeatera, który pozwala zarządzać repeaterami bezpośrednio przez port szeregowy. Przed wydaniem wersji 1.5 musiałem z kolei przebudować sporą część kodu, żeby dodać obsługę wielobajtowych hashy ścieżki.

Jak pewnie zauważyliście, do sierpnia 2026 roku niewiele się działo. Narzędzie działało już całkiem stabilnie, a ze względu na zmiany w życiu osobistym rzadko zaglądałem do kodu. W zasadzie tylko dostosowywałem go do kolejnych zmian w firmware.

## I tak meshcore-cli wyszedł z powłoki

Od początku chciałem, żeby meshcore-cli był modułowym zestawem narzędzi do pracy z węzłami z poziomu komputera. Zależało mi na kilku zastosowaniach.

- Interaktywne debugowanie.
- Tworzenie zaawansowanych skryptów powłoki korzystających z wyników poleceń w formacie JSON.
- Dostęp do zdalnych companionów przez SSH.
- Praca w roli klienta MeshCore dla zaawansowanych użytkowników.

Za komunikację z urządzeniami odpowiadają dwa mechanizmy.

- Biblioteka `meshcore_py` służy do komunikacji z companionami.
- Z repeaterami program komunikuje się przez port szeregowy.

Do dyspozycji są też dwa interfejsy użytkownika.

- W powłoce podajemy polecenia przy uruchamianiu meshcore-cli.
- W trybie interaktywnym wpisujemy kolejne polecenia w tej samej sesji. Ten interfejs zbudowałem na bazie biblioteki `prompt_toolkit`.

Oba korzystają głównie z `meshcore_py`. Tryb repeatera ma własny interfejs, również oparty na `prompt_toolkit`.

Do wersji 1.6 powłoka i tryb interaktywny żyły w dwóch różnych światach.

### Po co mi powłoka w trybie interaktywnym?

W powłoce szczególnie przydatne były wyniki w formacie JSON. Mogłem je przekazać do `jq` i wybrać z odpowiedzi tylko te dane, które mnie interesowały. W poniższym przykładzie wykonuję na repeaterze o prefiksie `fcb5` polecenie `req_status` i z odpowiedzi wyciągam tylko pole `.bat`.

![Odczyt pola .bat w powłoce za pomocą jq](https://blog.meshcore.io/assets/images/2026/12/10/shell_redir_bat.png)

Kiedy dodałem obsługę `rxlog`, zacząłem się zastanawiać, jak wykorzystać ten ciągły strumień danych. Zawsze można połączyć się z poziomu powłoki i czekać na zdarzenia, ale taka sesja zajmuje węzeł na wyłączność.

Mogłem dodać do meshcore-cli mechanizmy filtrowania, szukałem jednak czegoś bardziej uniwersalnego. A gdyby tak włączyć powłokę do trybu interaktywnego?

Do tej pory takie funkcje planowałem na wersję 2. Wciąż jednak nie byłem gotowy na tę wersję, więc w końcu zdecydowałem się przebudować niezbędne fragmenty kodu. Na tym skupiłem się w gałęzi 1.6.

### Przekierowania i potoki

Pierwszy pomysł był prosty. Chciałem, by użytkownik mógł zapisać wynik polecenia do pliku lub przekazać go potokiem do polecenia powłoki.

W meshcore-cli operator przekierowania wpisujemy **na początku wiersza**.

- `> file` zapisuje wynik do nowego pliku.
- `>> file` dopisuje wynik na końcu pliku.
- `| cmd` przekazuje wynik do polecenia powłoki `cmd`.

Poniżej robię to samo co wcześniej w powłoce, czyli wyciągam z odpowiedzi pole `.bat`. Zwróćcie uwagę, że czasem trzeba ująć polecenie w cudzysłów.

![Odczyt pola .bat w trybie interaktywnym meshcore-cli](https://blog.meshcore.io/assets/images/2026/12/10/mccli_redir_bat.png)

Własne skrypty pozwalają wyświetlać w terminalu nawet grafikę, na przykład w formacie Sixel. Na kolejnym zrzucie widać, jak za pomocą skryptu `contact_markers.sh` z [katalogu scripts](https://github.com/meshcore-dev/meshcore-cli/tree/main/scripts) w repozytorium meshcore-cli wyświetlić lokalne kontakty na mapie.

Na wejście skryptu trafiają wyniki dwóch poleceń, `get coords` i `.lc`. Kropka na początku drugiego polecenia wymusza wynik w formacie JSON. Znak `|` służy tu do połączenia wyników obu poleceń w jeden strumień. Skrypt korzysta z narzędzia [coords2img](https://github.com/fdlamotte/coords2img).

![Mapa lokalnych kontaktów wyświetlona w terminalu przez contact_markers.sh](https://blog.meshcore.io/assets/images/2026/12/10/node_map.png)

A co, jeśli chcemy przekazać dane w drugą stronę, z zewnętrznego programu do meshcore-cli? Przydaje się to choćby przy układaniu własnych wiadomości, ustawianiu parametrów czy dodawaniu kontaktów i kanałów.

Służy do tego potok wejściowy `<param| cmd`. W poleceniu meshcore-cli wpisujemy `{param}` tam, gdzie ma się pojawić wynik polecenia `cmd`. Jeśli potrzebujemy kilku parametrów, ich nazwy oddzielamy przecinkami.

W poniższej sesji skrypt `parsechan.sh` przekazuje do polecenia `add_channel` nazwę i klucz kanału odczytane z kodu QR.

![Dodawanie kanału z kodu QR za pomocą parsechan.sh i add_channel](https://blog.meshcore.io/assets/images/2026/12/10/add_qr_chan.png)

Skrypt powłoki `parsechan.sh` po prostu wyciąga nazwę i klucz kanału z adresu URL zwróconego przez `zbarcam`. Treść skryptu można by też wpisać bezpośrednio w wierszu poleceń przy użyciu `sh -c`.

```bash
#!/bin/bash
zbarcam -1 --raw | awk -F'[?&=]' '{print $3, $5}'
```

Można użyć kilku potoków wejściowych naraz i połączyć je z potokiem wyjściowym, który przekaże wynik polecenia meshcore-cli do zewnętrznego skryptu.

### Aliasy

Polecenia wpisywane w CLI szybko robią się skomplikowane, prawda? A przecież wprowadzając przekierowania, chciałem dać użytkownikom więcej możliwości bez komplikowania im życia. Stąd pomysł na aliasy.

Dla uproszczenia alias zastępuje cały wiersz poleceń CLI. Tworzymy go poleceniem `alias`. Żeby go wywołać, na początku wiersza wpisujemy `@`, a zaraz po nim nazwę aliasu.

Poniżej tworzę alias `bat` dla znanego już polecenia `|'jq .bat' rs`. Jeśli mamy wybrany kontakt, przed poleceniem `alias` trzeba dopisać `/`.

![Tworzenie aliasu bat w kontekście kontaktu](https://blog.meshcore.io/assets/images/2026/12/10/bat_alias_creation.png)

Żeby usunąć alias `bat`, wystarczy ponownie go zdefiniować, tym razem podając pusty ciąg znaków.

![Usuwanie aliasu bat](https://blog.meshcore.io/assets/images/2026/12/10/bat_alias_deletion.png)

Aliasy można zapisać, przekierowując wynik polecenia `aliases` do pliku. Do ich przywrócenia służy polecenie `aliases_load`, któremu podajemy plik jako argument. W poniższym przykładzie zapisuję alias, usuwam go, a następnie przywracam.

![Zapisanie aliasu do pliku, usunięcie go i ponowne wczytanie](https://blog.meshcore.io/assets/images/2026/12/10/alias_save_and_restore.png)

A gdyby tak stworzyć alias `@aliases_save` i przy każdym wywołaniu podawać nazwę pliku? Wystarczy użyć zapisu `{n}`, gdzie `n` to numer argumentu. Numerację zaczynamy od zera.

Najpierw definiujemy alias.

```text
alias aliases_save '> {0} /aliases'
```

Teraz możemy go wywołać, podając ścieżkę do pliku.

```text
@aliases_save /tmp/aliases.json
```

W miejsce `{0}` trafi więc `/tmp/aliases.json`.

Wróćmy do `@bat`. Kiedy go definiowaliśmy, założyliśmy, że mamy już wybrany kontakt. A jeśli żadnego nie wybierzemy? Nasz alias polegnie z kretesem.

Na szczęście w definicji aliasu możemy użyć `{c}`. To, co wstawi tam meshcore-cli, zależy od tego, skąd wywołamy alias.

- Jeśli mamy wybrany kontakt, `{c}` oznacza właśnie ten kontakt, a `{0}` to pierwszy argument.
- Jeśli nie wybraliśmy kontaktu, podajemy go jako pierwszy argument. Trafi on w miejsce `{c}`, a pod `{0}` znajdzie się drugi argument.

Poniżej widać, jak ta drobna zmiana pozwala używać `@bat` w obu sytuacjach.

![Wywołanie aliasu bat dla wybranego kontaktu i z poziomu głównego](https://blog.meshcore.io/assets/images/2026/12/10/bat_alias_context.png)

### Obsługa zdarzeń

Przekierowania pozwoliły mi połączyć meshcore-cli z zewnętrznymi narzędziami. Tylko co z `rxlog`? Dane napływają w tle, więc nie mamy tu polecenia, którego wynik można by przekierować.

Tu przydają się procedury obsługi zdarzeń (_handlers_). Załóżmy, że za każdym razem, gdy repeater przyśle nowy odczyt napięcia, chcemy go wyświetlić w terminalu. Wystarczy przypisać do tego zdarzenia polecenie powłoki. Gdy przyjdą dane, meshcore-cli sam uruchomi to polecenie.

Wynik pojawi się w terminalu, chyba że samo polecenie przekieruje go gdzie indziej. W ten sposób można obsługiwać `rxlog`, `msgs`, `chan_data`, a od niedawna także `telemetry`.

Polecenie `handler_attach` przypisuje procedurę do zdarzenia i zwraca jej numer. Później można go przekazać do `handler_detach`, żeby odłączyć procedurę.

Na zrzucie poniżej widać sesję, w której utworzyłem procedurę obsługującą telemetrię w trybie push. Za pomocą `jq` wyświetlam każdy odczyt w jednym wierszu, w kolorze. Potrzebna jest tu opcja `--unbuffered`, bo inaczej `jq` przetrzyma wyniki, aż uzna, że pora opróżnić bufor.

![Podłączenie i odłączenie procedury obsługi telemetrii oraz lista aktywnych procedur](https://blog.meshcore.io/assets/images/2026/12/10/telemetry_handler.png)

Wynik polecenia `handlers` też sformatowałem za pomocą `jq`. Na liście widać naszą procedurę obsługi telemetrii i jej ustawienia. Gdy ją odłączam i ponownie wpisuję `handlers`, lista jest już pusta.

Telemetria w trybie push to świetny przykład. Po włączeniu subskrypcji urządzenie samo wysyła odczyty, więc nie musimy za każdym razem o nie pytać.

Ta funkcja pojawiła się w czujnikach w firmware 1.18, a w wersji 1.19 trafiła też do repeaterów. O tej funkcji można przeczytać we [wpisie o węzłach czujnikowych](/aktualnosci/poradnik/wprowadzenie-do-wezlow-czujnikowych) i w [dokumentacji protokołu](https://github.com/meshcore-dev/MeshCore/blob/main/docs/payloads.md#subscribe-to-telemetry-push---sensor-nodes).

Niedawno dodałem jej obsługę do meshcore-cli. Zobaczmy naszą procedurę w akcji. Subskrybujemy powiadomienia o zmianach napięcia na repeaterze i ustawiamy próg na 0,5 V.

![Subskrypcja zmian napięcia repeatera z progiem 0,5 V](https://blog.meshcore.io/assets/images/2026/12/10/telemetry_subscription.png)

Drugi parametr polecenia `sub_telemetry` (pierwszy, jeśli wywołujemy je z poziomu kontaktu) określa czas trwania subskrypcji. Maksymalnie jest to godzina, więc przydałby się sposób na jej regularne odnawianie.

### Timery

I tu z pomocą przychodzą timery. Wprowadziłem je właśnie z myślą o odnawianiu subskrypcji, ale za chwilę zobaczymy, do czego jeszcze mogą się przydać. Podobnie jak w przypadku procedur obsługi zdarzeń i aliasów mamy do dyspozycji kilka poleceń. `timer` tworzy timer, `timer_cancel` go anuluje, a `timers` wyświetla listę aktywnych timerów.

Wróćmy do naszej subskrypcji. Chcemy ją włączyć od razu na godzinę i odnawiać co 20 minut. Wystarczy jedno polecenie.

```text
timer -x -cSDQ_Heroes_R 20m 'sub_telemetry 1h 1:voltage:0.5'
```

- `-x` powoduje, że polecenie wykona się po raz pierwszy od razu.
- `-c` wskazuje, dla którego kontaktu wykonać polecenie. Tutaj jest to `SDQ_Heroes_R`. Jeśli pominiemy tę opcję, timer użyje aktualnie wybranego kontaktu.
- `20m` oznacza, że polecenie będzie się powtarzać co 20 minut.
- Ostatni argument to polecenie do wykonania.

Można też określić liczbę wykonań polecenia. Jeśli na przykład chcę 10 razy prześledzić trasę do repeatera i dostać powiadomienie, gdy timer zakończy pracę, używam opcji `-n10 -f`.

![Dziesięciokrotne śledzenie trasy do repeatera za pomocą timera](https://blog.meshcore.io/assets/images/2026/12/10/timer_trace.png)

Można też opóźnić wykonanie polecenia. Na przykład `timer -cFdlWatch -n1 10 "time's up"` wyśle wiadomość na zegarek z opóźnieniem (i po co komu minutnik w zegarku? 😉).

Timerów można używać także z poziomu powłoki. Pamiętajcie tylko, że program anuluje je przy wyjściu, więc trzeba opóźnić jego zakończenie poleceniem `sleep` lub `wait_key`.

Timery mają też swoje ograniczenia. Nie potrafią na przykład rozpoznać, że polecenie się nie powiodło, więc nie mogą zareagować na błąd i choćby ponowić próby. Żeby to poprawić, musiałbym gruntownie zmienić sposób wykonywania poleceń i obsługi błędów.

## A co z meshcore-cli 2.0?

W poprzednim wpisie pisałem, że trzeba będzie stworzyć wersję 2.0 od podstaw. Dziś pokazałem najnowsze funkcje z serii 1.x, które pierwotnie planowałem właśnie na wersję 2.

Dzięki nim można przede wszystkim rozszerzać możliwości meshcore-cli za pomocą zewnętrznych narzędzi. Mamy choćby `jq` do przetwarzania JSON-a, `mepo` do tworzenia map, `sixel` do ich wyświetlania i `zbarcam` do odczytu kodów QR. Dzięki aliasom możemy z nich korzystać tak, jakby były nowymi poleceniami meshcore-cli.

Pisząc te funkcje, naprawdę odczułem ograniczenia obecnego podejścia. Wynikają one z tego, jak powstawał program. Po prostu dokładałem kolejne funkcje. Nie mam ochoty przerabiać 6 tysięcy wierszy kodu w jednym pliku Pythona. Zresztą trzymanie wszystkiego w jednym pliku było świadomą decyzją. Chciałem, żeby program dało się łatwo skopiować na inny komputer.

Gdy następnym razem będę potrzebował podobnego rozszerzenia albo zaczną mi doskwierać ograniczenia obecnych rozwiązań, chyba wrócę do deski kreślarskiej. Zaprojektuję prosty rdzeń i zacznę na nim budować kolejne funkcje. Nowa wersja pewnie przez jakiś czas będzie rozwijana równolegle z wersją 1.x, zanim jej dorówna pod względem możliwości. Coraz bardziej jednak czuję, że to konieczne.

A tymczasem…

```bash
pipx install meshcore-cli
meshcore-cli -S
```

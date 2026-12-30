# THE MOST REALISTIC GAME — koncept gry liminal space

> Status: **zatwierdzony przez użytkownika 28.12.2026** — hybryda A+C+D
> (konserwator DESYNC + pętla 3:11 + kamera), 9 poziomów + finał,
> horror atmosferyczny bez potwora. Prototyp poziomów 0–2: `index.html` (Hol, Biuro, Poolrooms).
>
> **⚠ RESET 28.12.2026 (późniejsza decyzja użytkownika):** nocna zmiana,
> konserwator DESYNC i zadania zostały USUNIĘTE z gry. Gra nazywa się teraz
> **The Backrooms ∞**; celem jest bezcelowe błądzienie po dużych,
> pozornie nieskończonych poziomach i znajdowanie wyjścia do następnego
> (kolejność kanoniczna 0, 1, 2, 3…). Implementacja: Level 0 Lobby (endless)
> i Level 1 Parking (endless) w `index.html`. Poniższy koncept zostaje jako
> archiwum pomysłów (atmosfera, kamera, lokalizacje).
>
> **AKTUALIZACJA 28.12.2026 (research kanonu):** po przejrzeniu
> [The Backrooms Level Database](https://backrooms.fandom.com/wiki/Level_List)
> ustalono mapowanie na kanon tej wiki — nasz Hol = **Level 0 „The Lobby”**,
> Biuro = **Level 4 „The Abandoned Office”**, Poolrooms = **Level 37 „Sublimity”**.
> Szczegóły, pozostałe poziomy Main Nine (1 Parking, 2 Pipe Dreams,
> 3 Electrical Station, 5 Antiquity, 6 Lights Out, 7 Thalassophobia,
> 8 Cave) i plan generatorów endless: **`docs/KANON_POZIOMOW.md`**.

---

## 1. Jedno zdanie, które niesie całą grę

**Jesteś nocnym konserwatorem liminalnych przestrzeni. Dostajesz zlecenia:
wejdź w miejsce, które nie powinno istnieć o 3:00 w nocy, znajdź błędy
rzeczywistości (desync) i przywróć je do normy, zanim przestrzeń się zapadnie.**

Dzięki temu zwiedzanie liminal space jest nagrodą samą w sobie, ale gracz
zawsze ma po co chodzić: naprawiać, dokumentować, sprawdzać, wracać.

### Dlaczego to działa lepiej niż „tylko chodzenie"?

- Daje cel bez zamieniania gry w strzelankę / ucieczkę przed potworem.
- Każda anomalia to mały moment grozy: „to przed chwilą tak nie wyglądało".
- Naturalnie tłumaczy hub między poziomami, komunikaty, notatki i zakończenie.
- Łatwo dodawać poziomy: ten sam system, inne miejsce, inna anomalia.

Aromat: korporacyjne, nudne, biurowe zło. Nikt nie mówi „ratuj świat".
Tablet serwisowy pisze sucho: `POKÓJ 314: LICZBA DRZWI ≠ 2. POPRAW.`

---

## 2. Ile poziomów? Rekomendacja: **9 głównych + 1 finałowy**

- **5 poziomów** — za mało, szybko się znudzą i nie zdążą rozwinąć mechanik.
- **15+ poziomów** — za dużo roboty i gracz się wypali w połowie.
- **9 + finał** — ok. 2–4 godziny gry, każdy poziom 10–25 min, każdy poziom
  wprowadza *jedną* główną nowość. Idealny łuk: miejsca publiczne → prywatne.

| # | Poziom | Klimat | Główna mechanika tego poziomu | Cel w poziomie |
|---|--------|--------|-------------------------------|----------------|
| 0 | **Hol / Korytarz biurowy** | Białe ściany, brzęczące świetlówki, żółta poświata | Tutorial przez obserwację: zamykanie drzwi, latarka | Znaleźć drzwi, które nie prowadzą z powrotem |
| 1 | **Biuro po godzinach** | Open-space o 22:47, monitory, krzesła biurowe | Elektryczność: bezpieczniki, gasnące monitory | Przywrócić zasilanie 3 strefom |
| 2 | **Basen / Poolrooms** | Białe kafelki, echo wody, mokre odbicia | **Słuch ważniejszy od wzroku** — dźwięk odbija się i myli | Odprowadzić wodę / znaleźć zawory, nie kierować się echem |
| 3 | **Hotel** | Długie korytarze, drzwi z numerami, dywan | **Pamięć i „spot the difference"**: pokoje się zmieniają | Trafić do właściwego pokoju, którego numer się zmienia |
| 4 | **Galeria handlowa po zamknięciu** | Ekrany, ruchome schody, wystawy sklepowe | **Kamera VHS**: dokumentuj anomalie do raportu | Zrobić zdjęcia 5 błędów rzeczywistości |
| 5 | **Parking podziemny** | Beton, słupy, ciemność, alarm samochodowy | **Bateria latarki i światło jako wybór** | Wybrać drogę między ciemnością a alarmami |
| 6 | **Szkoła nocą** | Klasy, tablice, zegar stojący w miejscu | **Czas**: znaleźć właściwą godzinę spośród zepsutych zegarów | Ustawić wszystkie zegary na 3:11 |
| 7 | **Stacja metra** | Puste perony, odjeżdżające pociągi bez ludzi | **Rozkład jazdy i decyzja**: wejść / nie wejść do pociągu | Wybrać właściwy pociąg — błędny wraca na ten sam peron |
| 8 | **Szpital** | Poczekalnia, korytarze, interkom wzywający nazwiska | **Procedury i cisza**: lista zasad na ścianie | Wykonać checklistę, nie łamiąc zasad |
| **F** | **Mieszkanie, którego nie ma** | Twoje własne mieszkanie — puste i prawie idealne | Wszystko naraz, bez podpowiedzi | Decyzja finałowa / 3 zakończenia |

### Łuk fabularny poziomów

Miejsca **publiczne i bezosobowe** (biuro, galeria, parking) → miejsca
**wspólne, ale intymne** (hotel, szkoła, szpital) → miejsce **tylko_twoje**
(mieszkanie). Im dalej, tym mniej objaśnień, tym więcej przestrzeń wie o Tobie.

### Poziomy zapasowe (do wymiany / DLC / trybu endless)

- Lotnisko o 4:00 rano — puste bramki i табlica odlotów, które odlatują same
- Plac zabaw nocą — huśtawki zatrzymują się w złym momencie
- Aquapark zimą, zamknięty — baseny bez wody
- Serwerownia / data center — wentylatory jako jedyny dźwięk, migające diody
- Zaplecze teatru — kurtyna, która odsłania ten sam korytarz
- Pociąg nocny — przedziały, których nie powinno być
- Kuchnia restauracji po serwisie — zmywarka pracująca przy pustej kuchni
- Długa klatka schodowa między piętrami, które nie istnieją

---

## 3. Główna pętla rozgrywki (core loop)

1. **Wejście** — tablet serwisowy pokazuje suchy opis zlecenia.
2. **Rozeznanie** — gracz chodzi, słucha, zapamiętuje układ. Cisza, brzęczenie.
3. **Rozjeżdżanie (desync rośnie)** — przestrzeń zaczyna się zmieniać za plecami:
   drzwi przybywają/znikają, dźwięki nie pasują, numery pokoi się nie zgadzają.
4. **Naprawa / dokumentacja** — 3–5 zadań w poziomie: bezpiecznik, zdjęcie,
   właściwy zegar, zamknięte drzwi, poprawny numer.
5. **Stabilne wyjście** — drzwi, które brzmią inaczej (inny hum, inna cisza).
6. **Hub po powrocie** — lobby konserwatora lekko zmienione zależnie od błędów:
   zostawiona kartka od „poprzedniego Ciebie", nowe światło, brakujący krzesło.

Kluczowa zasada: **świat zmienia się głównie wtedy, gdy nie patrzysz.**
To jest esencja liminal space i jednocześnie tani, skuteczny horror.

---

## 4. Wiele innych pomysłów na to, czym gra mogłaby być
*(poza samym zwiedzaniem)*

| Pomysł | Na czym polega | Mocne strony | Ryzyko |
|---|---|---|---|
| **A. Konserwator rzeczywistości (DESYNC)** ⭐ rekomendacja | Naprawiasz błędy przestrzeni jak usterki elektryczne | Cel + atmosfera, łatwo o poziomy | Wymaga projektowania anomalii |
| **B. „Obserwator" / spot the anomaly** | Chodzisz po pokojach i zgłaszasz, co się zmieniło (jak *I'm on Observation Duty*, ale z perspektywy pierwszej osoby) | Bardzo grywalne, loop w loopie | Może być powtarzalne |
| **C. Pętla o 3:11** | Ta sama przestrzeń się powtarza; każda pętla zmienia *jedną* rzecz. Twoje notatki z poprzednich pętli zostają | Meta, tanie w produkcji, mocny klimat | Gracz może się frustrować brakiem postępu |
| **D. Archiwista VHS** | Nagrywasz filmy dowodowe; tylko przez kamerę widać prawdę (np. bez niej pokój jest pusty) | Świetne momenty „aha", klimat found footage | Kamera jako filtr może męczyć oczy |
| **E. Symulator pracy: nocna obsługa** | Pracujesz w hotelu/basenie: procedury, checklisty, zasady. Horror z łamania zasad | Dowcip + groza, bardzo „liminal" | Trzeba dobrze napisać procedury |
| **F. Gra pamięci** | Przestrzeń zmienia się zależnie od nawyków gracza: jeśli zawsze skręcasz w lewo, lewo znika | Nowatorskie, „inteligentna" przestrzeń | Trudne technicznie |
| **G. Byt, który kopiuje dźwięk** | Słyszysz własne kroki z opóźnieniem albo głos interkomu mówiący Twoim głosem | Czysty horror dźwiękowy | Strasznie łatwo o jumpscare-fest |
| **H. Zbieracz wspomnień** | Każdy poziom to puste mieszkanie/wspomnienie innego człowieka; składasz czyjąś historię z przedmiotów | Emocjonalny finał, narracja bez cutscenek | Wolniejsze tempo |
| **I. Gra zasad (rules horror)** | Tajemnicze zasady na ścianach: „Nie biegaj. Nie rozmawiaj. Nie patrz w lustra po 3:00". Wygrywanie = przestrzeganie | Proste, skuteczne, community lubi teorie | Zasady muszą być czytelne |
| **J. Asynchroniczny co-op** | W przestrzeniach spotykasz wiadomości zostawione przez innych graczy (jak *Death Stranding* / Souls) | Społeczność, długowieczność | Wymaga backendu (np. Supabase) |
| **K. Meta-pokoje** | Gra reaguje na prawdziwy czas gracza: prawdziwa godzina, data, ile grałeś dziś | Tanie „wow", idealne na finał | Może nie działać w wersji demo |

### Rekomendacja: hybryda A + C + D

- **Szkielet:** A — konserwator naprawiający desync (każdy poziom ma cel).
- **Spoiwo między poziomami:** C — lekka pętla 3:11, hub zmienia się po każdym zleceniu.
- **Narzędzie poziomo:** D — kamera pojawia się od poziomu 4 i wraca w finale.
- Z J (wiadomości innych graczy) zrobimy kiedyś tryb dodatkowy — tu idealnie
  pasuje backend, który już mamy pod ręką.

---

## 5. Byt / antagonista — 3 warianty

1. **Brak bytu (atmosfera)** — groza tylko z przestrzeni i dźwięku. Najbardziej
   liminalne, najtrudniej o „tani jumpscare". Polecane na poziomy 0–5.
2. **„Personel"** — sylwetka widziana kątem oka, zawsze nieruchoma, zawsze
   „na swoim miejscu". Nigdy nie goni. Pojawia się od poziomu 6+, rzadko.
3. **Mimik dźwięku** — nie widać go, słychać: odgłos kroków, zamykania drzwi,
   Twoje imię z interkomu. Horror wyłącznie audio.

Rekomendacja: **1 + 2 bardzo rzadko + 3 dźwiękowo.** Potwór goniący gracza
zamieniłby grę w zwykły horror-egencer, a liminal space wygrywa ciszą.

---

## 6. Zakończenia (3)

1. **Serwis zakończony** — naprawiasz wszystko, wychodzisz. Hub jest pusty i
   jasny. Cisza, ulga, może za czysta.
2. **Zostajesz konserwatorem** — przyjmujesz zlecenie nr 10. Pętla trwa.
   (Najlepsze do „jeszcze jednego poziomu".)
3. **Zauważasz siebie** — w mieszkaniu finałowym widzisz poprzedniego siebie
   przy pracy. Decyzja gracza: podejść / odejść / zamknąć drzwi.

---

## 7. Klimat i realizm („the-most-realistic-game")

- **Hiperrealistyczna codzienność**, nie PS1-horror: brzęczące świetlówki,
  mokre kafelki z odbiciami, kurz w świetle, zepsute wentylatory, echo kroków.
- **Dźwięk 70% atmosfery:** hum instalacji, syreny z daleka, woda, cisza, która
  „nie brzmi jak cisza".
- Brak broni, brak walki, brak UI-natłoku. Zero HUD poza tabletem/kamerą.
- Gracz słaby i zwykły: sprint tylko krótki, latarka słaba, bateria się kończy.

---

## 8. Ryzyka i jak ich unikamy

| Ryzyko | Lekarstwo |
|---|---|
| „Chodzę i nic się nie dzieje" | Cel serwisowy + desync od pierwszej minuty poziomu 1 |
| Za ciemno / za jasno | Test jasności na poziom; latarka jako wybór, nie kara |
| Nuda w połowie gry | Każdy poziom = nowa mechanika, żaden nie trwa >25 min |
| Jumpscare-fest | Horror z obserwacji i dźwięku, nie z wyskakiwania potwora |
| Za dużo roboty | 9 poziomów budowanych z wspólnych zestawów (korytarz, drzwi, pokój), parametryzowanych |

---

## 9. Proponowany następny krok

1. **Ty wybierasz:** główna mechanika (A–K / hybryda), liczba poziomów,
   poziom strachu i byt.
2. Budujemy **prototyp poziomu 0 + 1** (tutorial + biuro) w przeglądarce
   (Three.js, perspektywa FPP, brzęczenie świetlówek, zamykane drzwi).
3. Testujemy jedno pytanie: *czy sama atmosfera + 3 naprawy wystarczą, żeby
   chcieć wejść do następnych drzwi?*
4. Dopiero potem dokładamy kamerę VHS, hub i kolejne poziomy.

---

## 10. Kanoniczne poziomy (research 28.12.2026)

Pełny research: **`docs/KANON_POZIOMOW.md`**. Najważniejsze wnioski
dla planu powyżej:

- Poziomów numerowanych jest **0–999** (+ podpoziomy dziesiętne, np. 37.2,
  + poziomy anomalne bez numeru). Ręczne zrobienie wszystkich jest
  nierealne — dlatego każdy znany poziom robimy **generatorem proceduralnym**
  (system streamingu makrobloków znany z ENDLESS backrooms/poolrooms) +
  małą mapą kampanijną z zadaniami DESYNC.
- Rozkład jazdy kampanii po korekcie kanonicznej: dokończyć **Main Nine**
  (brakujące: 1 Parking Lot, 2 Pipe Dreams, 3 Electrical Station,
  5 Antiquity/hotel, 6 Lights Out, 7 Thalassophobia, 8 Cave System),
  a potem słynne spoza dziewiątki jako endlessy/kampanie: **33 Dead Mall,
  37 Sublimity (już mamy), 9 Darkened Suburbs, 11 Concrete Jungle,
  188 The Windows, 94 Motion, 10 Bumper Crop**.
- Nasze poziomy 0–2 mają kanoniczne odpowiedniki: 0 → Level 0, Biuro →
  Level 4, Poolrooms → Level 37 (patrz dokument kanonu, sekcja 2).

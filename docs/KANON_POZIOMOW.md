# Kanon poziomów Backrooms — research pod grę The Backrooms ∞

> Źródło: [The Backrooms Level Database (Fandom)](https://backrooms.fandom.com/wiki/Level_List)
> — przejrzane 28.12.2026. To wiki społecznościowa (każdy może edytować,
> część stron ma nagłówki „under rewrite”), więc traktujemy ją jako
> inspirację i bazę nazw/klimatów, a nie świętą księgę. Nasze zasady
> (bez potwora, atmosfera, zadania konserwatora DESYNC) zostają nadrzędne:
> byty z kanonu zamieniamy na dźwięk, cień i halucynacje.

---

## 1. Ile jest tych poziomów? (odpowiedź: nie da się ich wszystkich zrobić ręcznie)

- **Poziomy numerowane 0–999** (Cluster I). Lista jest zamrożona na 999
  (od Level 1000 zaczyna się Cluster II, np. Level 1000 „Never Days to Canaan”).
- **Podpoziomy** (sublevele) z numerami dziesiętnymi, np. `0.11` „Water Damage”,
  `37.2` „Sunlit Pools” — warianty poziomu-głównego. Są ich setki.
- **Poziomy anomalne** — bez numeru, nazwane od cechy, np. `Level !`
  „Run for your life!”, „The Beyond”, „The Core”. Te zwykle łamią zasady
  liminalności (inne wymiary itp.) — dla naszej gry wybieramy je rzadko.
- **Poziomy żartobliwe (joke)** — pomijamy.

**Wniosek praktyczny:** „wszystkie levele” robimy nie ręcznie, tylko tak jak
już zrobiliśmy ENDLESS backrooms i ENDLESS poolroomsy — **generatorem
proceduralnym per temat** (streaming makrobloków 30×30 m). Każdy znany
poziom = jeden generator + jedna wersja kampanijna z zadaniami. Wtedy da się
objąć dziesiątki słynnych poziomów rozszerzając wspólną maszynę, a nie
rysując tysiąc map.

---

## 2. Najważniejsze odkrycie: NASZE numery ≠ kanon tej wiki

To jest wiki „The Backrooms (Fandom)”. W starym kanonie z Reddita było
inaczej (tam 2 = Poolrooms). Tu:

| Co mamy w grze | Kanonicznie na tej wiki to jest |
|---|---|
| Poziom 0 „Hol” (kampania) + ENDLESS backrooms | **Level 0 — „The Lobby”** ✅ zgodne (nasz hol to tylko tutorialowy fragment) |
| Poziom 1 „Biuro po godzinach” | **Level 4 — „The Abandoned Office”** ⚠️ nie Level 1! |
| Poziom 2 „Poolrooms” (kampania) + ENDLESS POOLROOMS | **Level 37 — „Sublimity”** ⚠️ nie Level 2! |

Czyli w środku mamy dziury: kanoniczne **1 (Parking), 2 (Pipe Dreams),
3 (Electrical Station)** jeszcze nie istnieją, a biuro i basen wskoczyły
„do przodu”. Proponuję: nie przebudowywać ukończonych poziomów, tylko
dodać na tablecie odznakę kanoniczną (`LEVEL 37 // SUBLIMITY`) i kolejne
poziomy dodawać w kolejności kanonicznej 1 → 2 → 3 → 5 → 6 → 7 → 8.
W lore to nie jest problem: wyjścia między poziomami są nieliniowe,
numer to tylko częstotliwość rezonansowa klucza poziomu.

---

## 3. The Main Nine (poziomy 0–8) — rdzeń znany każdemu

Klasycznie uważane za jedyne istniejące; dziś najwpływowniejsze.

### Level 0 — „The Lobby” · Threat Class 1 · Safe / Unstable / bez bytów
- Żółta tapeta, wilgotny dywan, niekonsekwentnie rozmieszczone brzęczące
  świetlówki, przegródki wystające bez celu, topologia nieeuklidesowa.
  Przebycie nieprawdopodobne — „endless for all intents and purposes”.
- Kompasy szaleją, radio = szum statyczny, wędrowcy zawsze samotni
  (Phenomenon 15) — poza jednym miejscem: **The Manila Room**, wyjątkiem,
  gdzie ludzie mogą się spotkać (świetny pomysł na hub!)
- Brzęczenie wywołuje efekt Ganzfeld: mózg dopisuje głosy/muzykę.
  Próby naprawy świetlówek odradzane (rtęć, czasem materiały radioaktywne).
- **Nasza wersja:** kampanijny Hol (tutorial) + ENDLESS backrooms ✅

### Level 1 — „The Parking Lot” · Class 2 · Safe / Stable / umiarkowana liczba bytów
- Połączenie parkingów i magazynów: **2000 pięter**, każde ok. 650 tys. km²,
  sufity 4–5 m, goły beton, pęknięcia, słupy z oznaczeniem piętra.
- Znaki EXIT często wskazują na **puste ściany / nieistniejące drzwi**.
- Rzadkie auta (bez marki i tablic; czerwone/niebieskie/białe/czarne),
  wszystkie niesprawne. Kałuże + mgła, sporadyczne blackouty (więcej bytów
  w ciemności), gorąco do 50°C.
- Podtypy: **magazyny** (2× wysokość, ciężarówki, ~34°C, bezpieczniejsze)
  i **maintenance halls** — białe, czystsze korytarze z osobnym
  zasilaniem, pudłami elektrycznymi, wyciekami Almond Water. Rzadkie,
  idealne jako schronienie przy blackoutcie.
- **Pomysł DESYNC:** blackout → idź do maintenance hall → włącz pudło
  elektryczne przytomnie słuchając otoczenia. Znaki EXIT kłamią.

### Level 2 — „Pipe Dreams” · Class 2 · Unsafe / Stable / mało bytów
- Sieć tuneli technicznych i rur: rdza, para 60–100°C, wilgoć, śnieg
  w niektórych rejonach (skąd? nie wiadomo), trzęsienia ziemi jak na
  Pacyficznym Pierścieniu Ognia.
- Rzadko: geometria **nie przesuwa się na żywo** (łatwiejsza nawigacja),
  ale dalej od wejścia układ się komplikuje.
- W rurach bywa woda pitna (Almond Water), ale z patogenami — źródło
  epidemii Backroomsów. Nie pić.
- **Pomysł DESYNC:** zawory pary/sekwencja jak w naszych poolroomsach,
  tylko w rurach; słuchaj, która rura „gurgocze” właściwie.

### Level 3 — „Electrical Station” · Class 2 · Unsafe / Unstable / mało bytów
- Hale techniczne z transformatorami, cewkami, wentylatorami, kablami
  przecinającymi sufit i ściany. Maszyny działają, choć **źródło prądu
  nie istnieje** — wszystko zasilane „z innego miejsca”, w nieskończonym
  cyklu. Teoria: stacja zasila inne levele.
- Gorąco 32–46°C. Podziemia: okrągłe tunele pod włazami, temperatura
  poniżej zera natychmiast, woda nie zamarza, poziom wody **rośnie i opada
  nieregularnie** (kałuża → ~1 m).
- Znaki przy salach elektrycznych z bełkotliwym tekstem i losową liczbą.
- Layout przesuwa się, gdy nie patrzysz — mocniej im dalej od wejścia.
- **Pomysł DESYNC:** wymarzony dla konserwatora — znaleźć „źródło”, którego
  nie ma; naprawiać maszyny zasilane znikąd. (Wiki: strona w trakcie
  rewrite’u ok. 90% — klimat już ustalony.)
- **Uwaga:** to jest naturalny „poziom 3” po naszych 1–2 w kolejności
  kanonicznej i świetny następny krok fabularny.

### Level 4 — „The Abandoned Office” · Class Habitable · Safe / Stable / bez bytów
- Niekończące się biura i cubicles, większość pusta (wgniecenia w dywanie
  po meblach), wiele świetlówek niesprawnych, **brakuje włączników**.
- Za oknami: stały deszcz i **sztuczne, nieruchome niebo** (chmury i pora
  dnia się nie zmieniają), mgła. W środku tylko deszcz o szyby + echo rur.
- Schody sugerują piętra, ale prowadzą z powrotem na to samo piętro.
- ~120 tys. km² (stosunkowo „mały”), geometria **euklidesowa** — liniowo
  da się nawigować, populacja szacowana na dziesiątki, jeśli nie setki tysięcy.
- **Nasza wersja:** „Biuro po godzinach” ✅ — brakuje nam deszczu za oknami
  i fałszywego nieba (dołożenie = duży zysk klimatu).

### Level 5 — „Antiquity” (dawniej Terror Hotel) · Class 2 · Exit 3/5, bytów 0/5
- Luksusowy hotel w stylach 1910–1940, które się ze sobą gryzą: złoto,
  czerwień, sale balowe, kabarety, marmury, obrazy pastelowe („odbicia
  rzeczy/miejsc/ludzi”, niejasne), ogromne atria, balkony, windy.
- **Kasyna**, w których automaty działają bez obsługi: wrzucasz swoje
  rzeczy do zsypu, wygrywasz drewniane żetony.
- Piwnice: kotłownie i beczuły, cieplej (ok. 32,8°C), hotel 18,3°C.
- **Nasza wersja:** to nasz zaplanowany „Hotel” — numer pokoju się zmienia
  pasuje tu idealnie. Bytów brak = zero konfliktu z naszymi zasadami.

### Level 6 — „Lights Out” · Class Undetermined · Exit 4/5, Środowisko 3/5, byty ?
- **Wieczna ciemność + tundra/las** (nie biuro!). Latarki i ogień gasną
  po wejściu, elektronika nie działa, kompas/mapa bezużyteczne.
- Obeliski z nieczytelnymi glifami na polanach, niestabilny grunt,
  zapadliska, halucynacje słuchowe (ptaki, głosy), paranoja, mikrosen.
- Podziemia: spleśniałe korytarze, rdzawe rury ze smolistą cieczą,
  kładki metalowe, tunele łączące się być może z Level 8.
- **Adaptacja do gry:** kanoniczny „latarka nie działa w ogóle” byłby
  niegrywalny → u nas: zasięg światła mocno skrócony/migotanie, nawigacja
  słuchem i obeliskami jako punktami orientacyjnymi.

### Level 7 — „Thalassophobia” · Class 3 · Exit 4/5, Środowisko 4/5, 1 byt
- Metalowy bunkier pływający na **bezkresnym, mglistym oceanie** ultraczystej
  wody (ok. 4°C). W bunkrze woda po kolana, kojowe piętrowe, składzik.
  Wyjście: schody i właz na powierzchnię.
- Morze prawie nieruchome; nagły uskok dna w głąb. Mgła z mikroskopijnych
  odłamków kości (produkt jedynego bytu — u nas tylko jako dźwięk/
  zmarszczka na wodzie, bez pokazywania stworzenia).
- Anomalie: halucynacje dalekich łodzi (zespół Pip/Jonasza), obszary
  z **odwróconą grawitacją wody** — pionowe fale, ocean „nad głową”.
- **Pomysł DESYNC:** naprawić bunkier od strony wody / znaleźć właz,
  ignorując łodzie, które „nie istnieją”. Wizualnie najdroższy efekt
  (woda nad głową) warto zostawić na „wow”.

### Level 8 — „Cave System” · Class 3 · Exit 3/5, Środowisko 3/5, 2 byty
- Podziemne skalniaki: wysokie ściany skalne, kręte nory, stare drewniane
  mosty i obozowiska sprzed dekad/wieków, zwłoki i kości w tle.
- **The Burrows**: ciasne tunele pod podłogą jaskini, **układ zmienia się,
  gdy nie patrzysz** (powrót tą samą drogą prowadzi głębiej).
- Woda pod powierzchnią: lodowata, płynna poniżej 0°C, nieświecąca w głąb.
- Byty (ćmy Mortisdoptera, Troglosidae) przyciągane światłem → u nas:
  tylko dźwięk skrzydeł i wybór „latarka = lepsza widoczność, większe
  ryzyko”. Zero pościgu.
- **Pomysł DESYNC:** przejście przez Burrows z układanką „dróg, które
  zmieniają się za plecami” — nasza mechanika 314 w wersji jaskiniowej.

---

## 4. Słynne spoza Main Nine (wybór do zrobienia)

### Level 9 — „Darkened Suburbs” · Class 4 · Unsafe / Stable / dużo bytów
Pierwszy poziom „na zewnątrz” za Main Nine. Wieczna noc, mgła „wypłukująca
kolory” (zdjęcia czarno-białe!), ok. 8°C, nieskończona siatka dróg,
domy z powojennych przedmieść USA (zamknięte, czarne okna), latarnie
sodowe, ronda (fontanna / trawnik / krąg domów do środka), gwiazdy, które
migoczą i „patrzą”. Generator domów+latarń+drogowej siatki w mgle = bardzo
osiągalny i widowiskowy.

### Level 10 — „The Bumper Crop”
Nieskończone pole pszenicy (i stogi, stodoły, droga gruntowa do Level 11).
Jeden z najprostszych generatorów: kłosy instancjonowane + droga + mgła.
Dobry „odpoczynek” między ciasnymi poziomami — liminalność przez pustkę.

### Level 11 — „Concrete Jungle” · Class 2e (środowiskowa) · Safe / Unstable
Bezkresne miasto: monolityczne budynki, sygnalizacja migocząca bez wzoru,
znaki drogowe-bzdury, szczeliny między budynkami <1 m, wnętrza
nieeuklidesowe (schody donikąd, drzwi w ścianę), roślinność rozkłada się
w minuty. Budynki jako pudła z oknami-emisyjnymi + ulice = generator
jak podmiejski, tylko pionowy.

### Level 33 — „Dead Mall” · Class 1 · Safe / Unstable / bez bytów
- Galeria handlowa z lat 80.: neon, chodnikowe płytki w różnych wzorach,
  **muzyka z głośników, a jednak cisza**, światła losowych kolorów gaśnie
  i zapalają się bez wzoru, piętra w kółko te same (schody ruchome).
- Korytarze dzielone na „bloki” o losowych nazwach (A–Z, cyfry), fontanny,
  donice, balustrady; część sklepów zamknięta kratami, a **wnętrze sklepu
  bywa większe od zewnątrz** (hotel, basen, siłownia…).
- Im głębiej, tym gorzej: światła gasną na stałe, cisza, dekompozycja.
- **To jest nasz zaplanowany poziom „Galeria” + kamera VHS.** Najlepszy
  kandydat na pierwszy „nowy” endless po poolroomsach.

### Level 37 — „Sublimity” (Poolrooms) · Class 1 · Safe / Unstable / bez bytów ✅ MAMY
- Ogromny kompleks pomieszczeń i korytarzy **zanurzonych w letniej wodzie**,
  białe ceramiczne płytki nieskazitelne, woda błękitno-zielona z siarczanem
  magnezu (relaksująca) + nieznane związki.
- Stałe delikatne fale „bez źródła”, dźwięk dziwnie przygłuszony —
  mowa brzmi jak przez wodę; filary w wodzie bez sensu, schody schodzące
  w głębokie czarne doły.
- Podpoziomy świetne jako warianty ENDLESS: **37.1 The Deep End** (głęboka,
  ciemna), **37.2 Sunlit Pools** (jasna, słoneczna), **37.3 Ultraviolet
  Atrium** (fioletowe światło), **37.5 Mist Procedure** (mgła), **37.9
  Polluted Pools** (zanieczyszczona). Tanie warianty kolor/mgła/głębokość
  wody tego samego generatora.
- **Nasza wersja:** kampania Level 2 + ENDLESS POOLROOMS ✅ (wg kanonu:
  Level 37)

### Level 94 — „Motion”
Pociąg z **35 wagonów**, każdy w zupełnie innej epoce/stylu, sunący
w powietrzu bez torów; okna pokazują niebo **albo** pustkę (każdy widzi
inny widok, wyjście z wagonu przy pustce = zniknięcie). Ekrany nad drzwiami
pokazują listy stacji, które nigdy nie nadchodzą (zawsze „Whitland
Station” jako następna), są gorące na 400°C. Kokpit z przodu: prędkościomierze
kłamią (5–700 km/h naraz), czarna kula 9,05°C pod panelem. Liniowy,
kompaktowy do zbudowania w naszej technologii (korytarz wagonów),
świetny pod mechanikę „nie wsiadaj / wsiadaj”.

### Level 188 — „The Windows” · Class 1 · Exit 2/5, bytów 0/5
Hotelowy dziedziniec otoczony ścianami pełnymi małych okien (5 pięter
korytarzy). Okna „otwarte” pokazują inne miejsca, ale drzwi do nich są
zablokowane na zawsze; odsłonięcie zasłony okna „zamkniętego” od środka
powoduje zniknięcie osoby i zmianę widoku za oknem. Rzadkie „byty-okna”
z sylwetkami zapraszającymi do środka i „peripherals” — figury widziane
tylko kątem oka (u nas: nasz wariant „Personel”, idealny). Słynne zdjęcie
pochodzi z Holiday Inn Express Heathrow (2019). Mocny kandydat na poziom
wsobnego obserwatora.

---

## 5. Plan realizacji (kolejność proponowana)

**Faza A — porządek i etykiety (tanie, szybkie)**
1. Odznaki kanoniczne na tablecie/HUD: nasza kampania pokazuje
   `LEVEL 0 // THE LOBBY`, `LEVEL 4 // THE ABANDONED OFFICE`,
   `LEVEL 37 // SUBLIMITY`. Threat Class z wiki jako element ekranu
   zlecenia.
2. Do biura (L4): deszcz za szybą + nieruchome niebo.

**Faza B — dokończenie Main Nine w kampanii (poziomy 1, 2, 3, 5, 6, 7, 8)**
Kolejność: **1 Parking → 2 Pipe Dreams → 3 Electrical Station → 5 Antiquity
(hotel, kamera/numery) → 6 Lights Out → 7 Thalassophobia → 8 Cave**.
Każdy = mała, ręczna mapa z 3–5 naprawami DESYNC + wersja endless tym
samym generatorem, którego użyjemy pod spodem.

**Faza C — słynne endlessy (generatory tematów, poza kampanią)**
Priorytet wg stosunku efektu do kosztu:
1. **33 Dead Mall** (korytarze-bloki + sklepy; nasz plan galerii)
2. **9 Darkened Suburbs** (domy/latarnie/mgła)
3. **11 Concrete Jungle** (pudła budynków + ulice)
4. **188 The Windows** (atrium + okna-obrazki)
5. **10 Bumper Crop** (pszenica + droga)
6. **7 Ocean / 8 Cave / 6 Lights Out** — najtrudniejsze technicznie
   (otwarte niebo, skały nieregularne, ciemność), robić po zebraniu
   doświadczenia z 1–5.
7. **94 Motion** — raczej kampanijny „one-shot” niż endless.

**Faza D — podpoziomy jako warianty**
37.2 Sunlit Pools, 37.1 Deep End, 0.11 Water Damage, 4.3 Cubicles itd.
— te same generatory z inną paletą/mgłą/gęstością. Tanie mnożenie treści.

**Czego nie robimy:** tysięcy ręcznych map, poziomów-joke, poziomów
wymagających potwora-goniącego (albo adaptujemy je na atmosferę,
albo pomijamy). „Wszystkie znane levele” = wszystkie **ważne** levele
z tej listy w wersji grywalnej, w kolejności 0 → … → bez końca
dopisywanych generatorów.

---

## 6. Źródła (Fandom — The Backrooms Level Database)

- Lista: https://backrooms.fandom.com/wiki/Level_List
- https://backrooms.fandom.com/wiki/Level_0 · /Level_1 · /Level_2 · /Level_3
- https://backrooms.fandom.com/wiki/Level_4 · /Level_5 · /Level_6 · /Level_7 · /Level_8
- https://backrooms.fandom.com/wiki/Level_9 · /Level_11 · /Level_33
- https://backrooms.fandom.com/wiki/Level_37 · /Level_94 · /Level_188


---

## 7. Reset kierunku (28.12.2026) — co już zmieniło się w grze

Decyzją użytkownika gra zmieniła nazwę na **The Backrooms ∞**, a narracja
nocnej zmiany (konserwator, zlecenia, naprawy, miernik desyncu, zegar 3:11)
została usunięta z UI i tekstów. Aktualna struktura:

- **Level 0 „The Lobby”** — endless generator backrooms; prawdziwe WYŚCIE
  w makrobloku (4,1) ok. 135 m od spawnu w linii prostej (dojście labiryntem),
  z podpowiedzią dźwiękową „inny brzęk” z bliska. Wejście → Level 1.
- **Level 1 „The Parking Lot”** — endless generator parkingu (słupy, auta,
  kałuże, fałszywe znaki wyjść); WYŚCIE w makrobloku (5,1) → ekran
  „Level 2 — w budowie”.
- **Level 37 „Sublimity”** — endless poolrooms jako tryb bonusowy bez wyjścia.
- Stare sceny kampanii (hol/biuro/basenu) zostają wyłącznie w trybie
  obserwatora jako materiał na przyszłe Level 4 i Level 37 sekwencji.
- Następny krok: **Level 2 „Pipe Dreams”**.


---

## 8. Level 2 „Pipe Dreams” — zaimplementowany (28.12.2026)

Kanał progression: wyjście z Level 1 (Parking) prowadzi teraz do Level 2
(zamiast ekranu „w budowie” z sekcji 7). Generator `generatePipeChunk`:

- aleje co 10 m między blokami maszyn 6,8×6,8 m — sieć alei jest ciągła
  między makroblokami, więc level jest w pełni przechodzalny;
- kotły-cysterny, stojaki rur (poziome, na wspornikach), wiązki pionowych
  rur, skrzynie, wiązki rur sufitowych wzdłuż alei, belki;
- para z zaworów (wizualnie), płaty śniegu w co czwartym makrobloku
  (zimne rejony kanonu), losowe kapanie/bulgotanie w tle i rzadkie
  wstrząsy (camera shake + głuchy łomot) jak trzęsienia ziemi z wiki;
- prawdziwe WYŚCIE na skrzyżowaniu alei w makrobloku (5,1), świat (160,50)
  → ekran „Level 3 — w budowie”. Następny krok roadmapy: Level 3.


---

## 9. Intro kinowe „Spóźnienie” (rama fabularna, nie kanon)

Gra zaczyna się filmowym prologiem (8 ujęć w pierwszej osobie, przez mgłę, ~77 s, skip Esc/Enter/przycisk; tytuł końcowy na krótkim ujęciu trzecioosobowym):
biznesmen o 6:47 → bieg do biura Meridian Group → awaria windy → klatka
schodowa, w której glitch światła przechodzi w zapadanie stopni za
biegaczem i odrywanie się podestu pod jego stopami → upadek szybem →
lądowanie na dywanie Level 0 i wstanie w nieskończonym Lobby (tytuł
THE BACKROOMS ∞). Sterowanie przechodzi do gracza w spawnie Level 0.

**Aktualizacja kamery intro (28.12.2026, rundy 2–3):** wzrok kamery jest doklejony do głowy bohatera (pozycja oczu + kierunek twarzy), a nie liczony osobno celami w świecie — głowa faktycznie obraca się do telefonu, okna przy budzeniu, drzwi, panelu windy i za siebie na schodach. Dodano: FOV kick w biegu/spadaniu, kołysanie biegu (roll), heartbeat na klatce schodowej oraz odwrócenie głowy przez ramię do kamery w trzecioosobowym ujęciu tytułowym. Całe intro i rozgrywka są bez napisów/komunikatów — jedyny tekst to plansza tytułowa (cisza jako horror).

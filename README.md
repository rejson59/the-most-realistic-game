# The Backrooms ∞

Gra liminal space o błądzeniu po nieskończonych miejscach, które nie
powinny istnieć po zamknięciu. **Nie ma zlecenia, zmiany nocnej ani zadań.**
Każdy poziom jest ogromny i wydaje się nieskończony — ale gdzieś w nim
zawsze czeka wyjście do następnego levela. Levele przechodzi się **po kolei**.

> Kierunek gry zmieniony 28.12.2026 (reset z nocnej zmiany DESYNC).
> Research kanonu i plan leveli: [`docs/KANON_POZIOMOW.md`](docs/KANON_POZIOMOW.md).
> Stary koncept konserwatora: [`docs/KONCEPT_GRY.md`](docs/KONCEPT_GRY.md) (archiwum).

## Aktualna sekwencja

- **Level 0 — „The Lobby”**: nieskończony labirynt (żółta tapeta, wilgotny
  dywan, brzęczące świetlówki) generowany w makroblokach 30×30 m wokół gracza.
  Gdzieś daleko jest prawdziwe **WYŚCIE** (słychać inny brzęk, zanim je zobaczysz)
  → prowadzi do Level 1.
- **Level 1 — „The Parking Lot”**: nieskończona hala parkingowa — słupy co 6 m,
  auta bez tablic, kałuże, malowane linie i plakietki „wyjść”, które często
  kłamią. Prawdziwe wyjście prowadzi do Level 2.
- **Level 2 — „Pipe Dreams”**: nieskończona sieć tuneli technicznych — aleje
  między blokami maszyn, kotły, stojaki rur, para z zaworów, płaty śniegu
  w zimnych rejonach i sporadyczne wstrząsy. (Kanon: nie pij z rur.)
  Wyjście prowadzi do ekranu ukończenia; **Level 3 „Electrical Station”
  jest następny w budowie**.
- **Level 37 — „Sublimity” (Poolrooms, endless bonus)**: proceduralny kompleks
  wodny (woda, suche chodniki, filary, wodospady, palmy) — bez wyjścia,
  do swobodnego błądzienia.

**Intro kinowe „Spóźnienie”** (główny przycisk „HISTORIA: SPÓŹNIENIE”): biznesmen budzi się o 6:47, spóźnia się na spotkanie o 8:00 i biegnie przez miasto do biura. Winda ma awarię, więc schodzi klatką schodową — a tam światło zaczyna glitchować, stopnie zapadają się za nim jeden po drugim, wreszcie podłoga pod nim odrywa się i spada… prosto do Level 0. Całość to 8 ujęć (~77 s) **w pierwszej osobie** (dosłownie oczami bohatera: ręka po teczkę, telefon przed oczami, stopy na schodach, podłoga zapadająca się pod nogami), jakby przez gęstą mgłę — z jednym wyjątkiem: plansza tytułowa „THE BACKROOMS ∞” pojawia się na krótkim ujęciu w trzeciej osobie (stojący mężczyzna w Lobby), po czym kamera wraca do oczu bohatera już w rozgrywce. Zero napisów i zero komunikatów — cisza (tylko obraz, dźwięk otoczenia i tytuł); pomijalne przyciskiem »», `Esc` lub `Enter`. Przyciski endless/spectator w menu omijają intro.

**Stare sceny** (fragment Lobby, biuro, hala basenowa) zostały w grze jako
materiał na przyszłe levele — kanonicznie to **Level 4 „The Abandoned Office”**
i **Level 37 „Sublimity”**. Są dostępne w trybie obserwatora.

### Uruchomienie

Gra jest statyczną stroną (Three.js dołączony lokalnie w `vendor/` — działa offline):

```bash
python3 -m http.server 8000 --bind 0.0.0.0
# potem otwórz http://localhost:8000/
```

albo dowolny inny serwer statyczny, np. `npx serve .`

### Sterowanie

| Klawisz | Akcja |
|---|---|
| WASD / mysz | ruch i rozglądanie (wskaźnik myszy blokowany po starcie) |
| E | interakcja (drzwi w scenach legacy) |
| F | latarka |
| SHIFT | krótki bieg (stamina) |
| C | kucanie (opcjonalnie) |
| ESC | pauza |
| V | w trybach endless: przełącz spectator (lot) bez resetowania pozycji |

**Tryb obserwatora:** przycisk „◎ TRYB OBSERVATORA” na ekranie startowym —
wolny lot kamerą (WASD + Spacja/C, bez kolizji i bez wyjść). Skoki:
`1` fragment Lobby, `2` L4 biuro, `3` L37 basen, `7` L0 Lobby ∞, `8` L37 ∞,
`9` L1 Parking ∞, `0` L2 Pipes ∞; `4/5/6` odtwarzają stare momenty-zachowania scen legacy.

Wymagany komputer z klawiaturą i myszą. Graj ze słuchawkami — dźwięk niesie połowę grozy.

## Plan dalszych prac (wg kanonu)

1. **Level 3 — „Electrical Station”** (maszyny zasilane znikąd, tunele pod spodem)
3. **Level 4 — „The Abandoned Office”** (przebudowa starej sceny biura: deszcz + sztuczne niebo)
4. **Level 5 — „Antiquity”** (hotel; numery pokoi się zmieniają)
5. Dalej: 6 Lights Out, 7 Thalassophobia, 8 Cave System oraz endlessy
   tematyczne (33 Dead Mall, 9 Darkened Suburbs, 11 Concrete Jungle,
   188 The Windows…) — szczegóły w [`docs/KANON_POZIOMOW.md`](docs/KANON_POZIOMOW.md).

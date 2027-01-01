# Protokół ulepszeń A–Z (v2.9) — The Backrooms ∞

Adopcja: 28.12.2026. Obowiązuje od tego momentu dla wszystkich prac nad grą.

## Zasady bezwzględne (skrót kontraktu)

1. **Kolejność A→Z:** realizujemy wyłącznie krok (kartę) faktycznie dostarczony przez użytkownika, w kolejności alfabetycznej. Nie zgadujemy treści przyszłych liter.
2. **Izolacja:** jedna odpowiedź = jeden krok / jedna podkategoria.
3. **Bramka kontynuacji:** nie przechodzimy dalej, dopóki użytkownik nie powie „kontynuuj/dalej/następny krok” i nie prześle karty.
4. **Bramka N/A:** jeśli element nie występuje w grze albo brakuje pod niego obiektu/systemu — ZANIM cokolwiek zrobimy/N/A oznaczymy: wypisujemy braki i pytamy użytkownika „dorobić z obiektami/systemami, czy pominąć”. Decyzja użytkownika, potem wdrożenie.
5. **Priorytet użytkownika:** wiarygodność świata, czytelność oświetlenia, fizyka/ruch, „czucie” prędkości, płynność — detale decydujące o odbiorze.
6. **Kompletność zasobów:** pełna baza słów kluczowych aktywnego kroku (pakiety v2.1–v2.8, multiplayer, ogień/termika, lotniczo-morskie, optymalizacja, animacja/fizyka, renderowanie/powierzchnie, oświetlenie/post) — przy audycie i mapowaniu rozwiązań. Repozytoria referencyjne: Godot, Jolt Physics, Effekseer, Terrain3D, Voxel Tools, Material Maker, Recast Navigation, ozz-animation, meshoptimizer, FastNoiseLite, sculta.
7. **Zero taryfy ulgowej:** istniejące elementy też są audytowane i przebudowywane — zakaz „już istnieje, pomijamy”.
8. **Głębia wdrożenia:** osobno: parametry wejściowe, interakcje warstw, kod/shader/ustawienia docelowe, test weryfikacyjny w scenie.
9. **Higiena przestrzenna:** zakaz nakładania obiektów (z-fighting, przenikanie brył). Hierarchia warstw i stref wykluczenia (siatka dróg/zbiorników/fundamentów + clearance buffer przed rekwizitami), weryfikacja AABB/OBB/promienia separacji (Poisson Disk Sampling), uziemienie obiektów (terrain snapping) + limit nachylenia.
10. **Zawsze wariant zaawansowany:** zakaz „prosto czy zaawansowanie / MVP”. Jedyny poziom to pełne wdrożenie produkcyjne z fallbackami/LOD/presetami Low–Ultra przy kompromisach sprzętowych.
11. **Domknięcie podkroków:** krok można dzielić na A1, A2, A3…; każdy podkrok kompletny od A do Z (zero szkiców). Po podkroku proszę o kolejny podkrok tej samej litery; po ostatnim — o kartę następnej litery.
12. **Kontrakt integracyjny, brak regresji:** każdy krok podaje (a) wejścia z poprzednich liter, (b) wyjścia/API (`userData`, warstwy, hooki `update(dt, elapsed)`, `dispose()`), (c) kompozycję shaderów bez nadpisywania `onBeforeCompile`/`ShaderMaterial`, (d) wpływ na `renderer.info` (draw calls, triangles, geometries, textures).

## Format odpowiedzi per krok

Cel kroku i dopasowanie do gry → Weryfikacja N/A/braków (przed wdrożeniem) → Diagnoza/stan obecny (pełny audyt + kolizje/nakładki) → Konkretne wdrożenie (zaawansowana architektura, shadery, parametry, separacje) → Kontrakt wejścia/wyjścia + testy w scenie → Koszt wydajnościowy i optymalizacja (`renderer.info`, VRAM) → Kryterium ukończenia + pytanie o kontynuację.

## Kontekst startowy projektu (wypełniony 28.12.2026)

- **Nazwa / typ gry:** The Backrooms ∞ — pierwszoosobowy liminal-horror eksploracyjny; kinowe intro „Spóźnienie” (FP, kamera w głowie), potem endless levele: 0 „The Lobby” → 1 „The Parking Lot” → 2 „Pipe Dreams” → (3 „Electrical Station” ogłaszany, w budowie). Legacy: biuro = Level 4, poolrooms = Level 37 (spectator/wybór poziomu).
- **Silnik / stack:** Three.js 0.160 (vendored `vendor/three.module.min.js`, WebGL2), pojedynczy `index.html`, proceduralne generatory chunków (streaming + kolizje AABB), audio proceduralne (WebAudio), brak buildu/assetów zewnętrznych.
- **Docelowy sprzęt i FPS:** przeglądarka PC; cel 1080p / 60 FPS; presety jakości Low/Med/High/Ultra z adaptacją (do potwierdzenia przez użytkownika przy kroku optymalizacji).
- **Kluczowy kompromis:** filmowy realizm (PBR, oświetlenie, atmosfera mgły) vs stabilne 60 FPS przy nieskończonym streamingu światów. Assety tylko proceduralne (CanvasTexture, materiały generowane kodem) — brak dostępu do bibliotek tekstur/modelei online w tym środowisku.

## Inwentaryzacja systemów (pod bramki N/A przyszłych kroków)

**Obecne:** postać ludzka MAN (prymitywy + animacja proceduralna, kamera FP w głowie); architektura wnętrz (mieszkanie, biuro, lobby, klatka schodowa, shaft); generatory endless (backrooms/parking/pipes/poolrooms) ze streamingiem chunków i separacją spawnów; kolizje AABB + depenetration; woda (poolrooms); światła dynamiczne (do ~20), fog + sprite’y mgły, cząsteczki pyłu; kinowe sekwencje ręcznie sterowane (intro); audio proceduralne.

**Nieobecne (każdorazowo decyzja użytkownika przy odpowiednim kroku: dorobić czy pominąć):** włosy/mięśnie/skóra SSS postaci; terrain otwarty (gra to wnętrza); pojazdy i fizyka jazdy; multiplayer/sieć (WebSocket itd.); szkieletowa animacja (ozz) — obecnie proceduralna; silnik fizyki (Jolt) — obecna własna kinematyka/kolizje; skanowane modele i fototekstury (offline); roślinność; planar reflection dla wody; prawdziwy volumetric light (obecnie fog sprites); VFX particles klasy Effekseer (obecnie pył/iskry punktowe).

## Status

Czekamy na pierwszą kartę kroku (Krok A) od użytkownika. Nie realizujemy żadnych liter przed ich dostarczeniem.

## Dziennik kroków — Krok Q (N/A, decyzja użytkownika)

- **Krok Q „Efekty lotnicze i napędowe” — POMINIĘTY jako N/A** (bramka N/A, odpowiedź użytkownika: `na`).
  Audyt: w świecie gry nie istnieje żaden samolot/odrzutowiec/dron ani źródło wektora ciągu (grep: 0 wystąpień lotniczych; tramwaj jest pojazdem naziemnym, sekwencje spadania intro są kamerowe). Słowa kluczowe Afterburner / Wingtip Vortices / Wingtip Trails / Knife Edge / Flares / Shock Diamonds / Vapor Cone wymagają obiektu latającego.
  Zapisane preferencje użytkownika na wypadek przyszłego dodania lotnictwa (np. przelot w tle): sprzężenie **pełne** (wektor ciągu + prędkość + przeciążenie G sterujące geometrią) oraz **pełny pakiet** (flary + shock diamonds). Nośniki adaptacyjne istnieją (spadanie intro, para z rur O/P, tramwaj), ale użytkownik wybrał pominięcie adaptacji.
  Zero zmian w kodzie gry przy tym kroku.

## Dziennik kroków — Krok R (tone mapping, bloom, głębia i kolor)

- **Decyzje użytkownika (bramka):** grading **globalny** (jeden filmowy), DOF **TAK** (budżetowany, half-res, fokus 6 m), pakiet kinowy **pełny** (anamorficzny streak + impact frames).
- **ACES konsystentny:** composite honoruje teraz `renderer.toneMappingExposure` przez `azSyncExposureComp()` (clamp 0.4–2.2); wcześniej stała 1.12 ignorowała ekspozycje ujęć intro. Kompensacja termiczna kroku P operuje na tej samej wartości — spójna.
- **Anti-pumping:** soft shoulder wkładu bloomu w composite + samokalibrujący EMA z readbacku najmniejszego poziomu co 45 klatek (`azBloomAdaptTick`, awaria readbacku wyłącza adaptację na stałe, bez throw).
- **Grade:** po ACES, przed sRGB — split-tone (chłodne cienie/ciepłe światła), saturacja 1.07, miękki kontrast, lift czerni 0.009; HUD DOM nietknięty, sygnatury w scenie czytelne (łagodne krzywe + NaN guardy).
- **DOF:** half-res gather 12 tapów z `bloomDepthRT` (Step J), ochrona pierwszoplanowa (`nearMask` odrzuca tło przy bliskim centrum), blend wg CoC w composite; bramki: tier≥1, AO on, nie-cine; co 2. (tier2) / 3. (tier1) klatkę jak fog/SSR.
- **Streak + impact:** streak z `tB1` (tylko HDR > próg), impact = uniform w composite (zero passów; bloom liczony przed composite, więc impact go nie pompuje). Haki: `fade()` (odsłonięcie), crossing flickera schodów intro, `revealAnomaly0/1`.
- **Koszt:** DOF +1 pass pół-res przy tier≥1 (budżetowane); grade/streak/impact 0 passów. TestR 56/56; harness2 czysty 4535/AABB 628; preview HTTP 200.
- **Incydent naprawiony w tej samej rundzie:** komentarz `//` w linii flickera schodów zakomentował kod resetu `CINE.hbFl` — wykryty grepem po wdrożeniu, naprawiony i zweryfikowany (składnia + testR + harness ponownie czyste).

## Dziennik kroków — Krok S (kamera, ruch i czas)

- **Decyzje użytkownika (bramka):** Motion Blur **pełny** (kamera z reprojekcji depth + obiekty dynamiczne MAN/drzwi/tramwaj), SLOW MOTION **oba** (auto-dip przy impactach R + ręczny hold Q), shake/SPEED/Broadcast **pełne ujednolicenie**.
- **timeScale:** `azTimeTick(dtR)` przed symulacją; `dtS=dtR*azTimeScale` dla gracza/intro/drzwi/cząstek; czas shaderów = `azSimT` (skumulowany skalowany); `azAdaptAO` i rozpad impactów na czasie rzeczywistym. Auto-dip: `azImpact` (R) ustawia `azSlowEnv` bezpośrednio + detekcja w ticku (próg 0.55); API `azSetTimeScale/azClearTimeScale`. Ręczny Q tylko gameplay (nie cine).
- **Shake:** rejestr traumy `azShakeAdd/azShakeApply` (smooth noise `azNoiseS`, amp=trauma², rotacje + translacja); migracje: quake Pipe Dreams (koniec losowego jittera per-klatka), cineCam na wspólnym szumie i `azSimT`, thudy/anomalie/`fade` = trauma.
- **SPEED:** FOV kick od prędkości poziomej (sprint +7 do 79, spectator +10 do 82), przycięty przez timeScale; broadcast spectator: `flyMove` z dampingiem rotacji (dtS).
- **Motion Blur:** velocity buffer pół-res: reprojekcja depth wzg. poprzedniego VP + velocity override zarejestrowanych meshy (MAN, `doors[]`, tramwaj `azTram`; sync co 90 klatek, materiał per-mesh z prevModel, render przez attach do `azVelScene`, przywracanie w `finally`) z kodowaniem dystansu w alfa i testem okluzji vs głębia sceny. Composite gather z odrzucaniem tapów o złej głębi; skala velocity ×(0.35+0.65·timeScale), w kinie ×0.6. Bramki tier≥1/AO jak fog/SSR/DOF.
- **Weryfikacja:** składnia OK; testS **55/55**; testR **56/56** (zaktualizowane 2 igły źródłowe po dodaniu `azShakeAdd` w try impactów); harness2: AABB **628**, 4545 klatek, granice kanoniczne do ujęcia schodów, potem +6/+9/+10 klatek = **intencjonalny auto-dip slow-mo** na glitchu schodów (nowy kanon: 0,420,901,1441,1802,2283,3519,3823,4544); preview HTTP 200.
- **Incydenty naprawione w tej samej rundzie (pułapka komentarza `//` w połowie linii — czwarty nawrót wzorca):** (1) hook schodów S9 połknął klamrę `}` crossingu flickera; (2) hook `fade` S10 połknął resztę linii; (3) hook deszczu H12 połknął `}catch(e){}`; (4) nazwa tramwaju S12 połknęła `street.add(tram)` — wykryte przez spadek AABB 628→620 i diff list AABB (brakujące meshe zidentyfikowane pozycyjnie jako tramwaj), naprawione. (5) Linia dt w `animate` przywrócona do dokładnego kształtu `const dt=Math.min(clock.getDelta(),.05);` (harness podmienia ten string na stub `__dt`; wersja `dtR` wyłączyła podmianę i zdeformowała audyt) — dt symulacji niesie teraz `dtS`. Dodatkowo: trauma domykana do dokładnego zera przy progu oraz próg detekcji dipa 0.9→0.55 (kolejność ticków w klatce zjadała env impactu przed detekcją).

## Dziennik kroków — Krok T (Real Models / Real Parts / tessellacja / matematyka)

Decyzje bramki: pełny pakiet części rzeczywistych; pełny LOD; pełne utwardzenie matematyki. Bez migracji animacji MAN na quaterniony (zatwierdzone); bez zewnętrznych modeli/Draco (core-only).

- **Real Parts Not Boxes**: generator `azBuildChamferGeo` (44 tris, płaskie ściany, świadomie nieindeksowany) → `azChamferGeo` zastępuje `box()` i `iBox()` w całej grze; `azKitBox` dla kotłów/tramwaju/butów. MAN: tors walcowy, głowa kulista, czapka włosów sferyczna, kończyny capsule (te same grupowania/pivopy — kinematyka nietknięta), buty chamfer+palce kuliste, dłonie kuliste, uchwyt teczki torusowy. Auta parkingu: ekstruzja profilu z wnękami kół (0 dodatkowych draw calls na auto). Tramwaj intro: dach walcowy, pantograf z rur (quaternion `setFromUnitVectors`), bogie + 8 kół, lampy cylindryczne. Hydraulika: `azValveWheel` (torus+3 szprychy), `azFlange` ×3 lokalizacje.
- **Adaptive Tessellation / LOD**: `THREE.LOD` — podłoga parkingu hi 40×40/lo 10×10 (przełączenie 32 m, ten sam szum światowy, kwantyzowane Y), auta hi/lo (26 m), palmy pool hi/lo (26 m). Wirtualizacja = streaming chunków (bez zmian kontraktu).
- **Kitbashing + registr**: `azPartGeo`/`azPartRelease` (cache+refcount) dla części wspólnych (tors, głowa, kończyny, auta, rury, zawory, koła tramwaju, uchwyt teczki); chunk parkingu zwalnia klucze przez `partKeys`. Naprawiony wyciek: `removeChunk` pomija geometrie `userData.azShared` (poolArch, carWheel, foliage, flame/ember/grate/handle, hotJoint, chamfer) + `dispose()` instancji.
- **Vertex Indexing**: `azWeldGeo` zastosowany do foliage (crossed planes); flame juz indeksowana.
- **Mesh Quantization**: `azQuantizeGeo`/`azQuantizeVal` 1/512 m na geometriach lokalnych T (chamfer, tors, głowa, kończyny, auta, podłoga chunków) — błąd ≤1/1024 m, bez kumulacji.
- **Quaternion Rotation**: `azTubeBetween` (setFromUnitVectors) dla rur pantografu i szprych zaworów.
- Test T (prawdziwy Three.js): 61/61 PASS. Regresje: testS 55/55, testR 56/56, harness2 czysty (4535 klatek, granice cięć 0,420,901,1441,1802,2283,3513,3814,4534; AABB 640 = +12 oczekiwanych siatek tramwaju/MAN).
- Wpływ `renderer.info`: 0 nowych draw calls dla chamfer/capsule (zamiana 1:1); ekstruzja aut = 1232 tris/auto hi (lo ~24 tris); LOD: dalekie chunki tracą ~95% tris podłogi i aut; rampy pamięci: rejestr trzyma jedną kopię każdej współdzielonej części niezależnie od liczby chunków.

## Dziennik kroków — Krok U (Instancjonowanie i LOD)

Decyzje bramki: pełny pakiet GPU Instancing; pełny merge statyki per chunk; pełne billboardy; histereza LOD ±12% + stagger.

- **GPU/Procedural Instancing (`azInstCollector`)**: parking — filary, trymy, plakietki, linie oznakowania, pachołki, kałuże, pasy świetlne; pool — łuki żebrowe, doniczki i pnie palm, frondy (18/palma w 1 InstancedMesh, te same losowania RNG), panele; pipes — belki, wiązki sufitowe, rury stojaków i pionowe pary przez `ICYL` na wspoldzielonym `unitCyl`, śnieg, panele; backrooms — panele świetlne. Macierze kwantyzowane 1/512 m; collidery bez zmian (dane). Grass Instancing bez zmian (krok C); tematy bez roślinności N/A.
- **Draw Call Batching (`azFinalizeChunk`/`azMergeStaticChunk`)**: statyczne meshe chunka o geometriach chamfer/unitBox łączone per materiał w jeden mesh z upieczoną transformacją (konwersja do non-indexed + konkatenacja position/normal/uv). Wykluczenia: potomkowie grup azLOD, materiały flicker chunka, pivopy `doors`, InstancedMesh/inne geometrie. Dwa domknięcia audytowe: helpery `B()` generatorów endless przeszły z `unitBoxGeo` na `azChamferGeo` (intencja kroku T); naprawione `OX/OZ` pozycji shaftów pool (błąd kroku J — były tylko lokalne px/pz).
- **LOD + histereza (nacisk kroku U)**: `azLodRegister/azLodTick` zastępuje `THREE.LOD` (0 wystąpień w pliku): pasmo ±12% dystansu przejsciowego (w dol przy d>D·1,12, w gore przy d<D·0,88) — oscylacja gracza wokół granicy nie przełącza poziomu; stagger 48 LOD/klatkę round-robin. Poziomy: podłoga parkingu 0/32, auta 0/26, palmy 0/26/48, drzewko 0/40.
- **Billboard Impostors (`azMakeBillboardSet`)**: instancjonowane quady CPU-obracane do kamery, tekstury proceduralne canvas (korona palmy, korona drzewka, radial glow), jeden draw/set/chunk; poziom billboarda w azLOD steruje rekordem instancji przez proxy widoczności (skala 0/pełna). Poświata pasów parkingu: additive, renderOrder 9.
- **Dispose**: `removeChunk` zwalnia wpisy LOD (`_uLods`) i sety billboard (`_uBoards` + `bbQuad` refcount); instanced meshe przez istniejący dispose (T); zmerge’owane geometrie per chunk kasowane trawersem; `azDisposeInstancing` dla tekstur/materiałów billboard.
- Test U (prawdziwy Three.js): 68/68 PASS (histereza w obie strony + oscylacja 24↔27 stabilna, stagger=48, proxy billboarda, kolektor, merge z wykluczeniami, bbox po upieczeniu). Regresje: testT 61/61, testS 55/55, testR 56/56; harness2 czysty (4535 klatek, granice jak w T, AABB 640).
- Wpływ `renderer.info` (szac. draw calls/chunk): parking ~65→~12, backrooms ~62→~9, pool palmy 21→2/palmę + statyka w ~3 draw, pipes ~50→~12. LOD+histeza tnie tris dalekich chunków bez migotania na granicy.

## Dziennik kroków — Krok V (Culling i cache cieni)

Decyzje bramki: pełny portal culling per-cell; pełny menedżer cieni warunkowych; pełny pakiet frustum/freeze. GPU occlusion queries i selekcja map per-światło: N/A w core-only (adaptacje CPU).

- **Frustum Culling**: jawne `computeBoundingSphere()` na ręcznie budowanych InstancedMesh (trawa pool, dno niecki, koła aut; kolektor z U już je miał). Audyt punktów pary (krok O/P): celowo ustawiona `boundingSphere` lokalna — poprawna, bez zmian.
- **Freeze statyki**: korzeń sceny zamrożony (`matrixAutoUpdate=false` + `matrixWorldAutoUpdate=false` — force z renderera nie kaskaduje w statyczne poddrzewa, potwierdzone w vendored three 0.160); chunki: `matrixAutoUpdate=false` na wszystkim po finalize + `matrixWorldAutoUpdate=false` na grupie chunka i `endlessGroup` (całe poddrzewo pomijane w trawersie); grupy legacy/intro zamrażane leniwie przy pierwszej klatce (`azFreezeStatics`) z wykluczeniem pivotów drzwi, MAN, tramwaju i tłumu (poddrzewa animowane zachowują compose co klatkę).
- **Occlusion Culling — portal per-cell (backrooms)**: ściany i filary generowane przez `BW` do wiader per komórka (ściana graniczna komórkom sąsiednim podwójnie, filar węzła ×4); `azMergePortalCells` scala per komórka×materiał przed merge’em chunkowym; graf z `chunk.cells` (carveV/carveH + otwory granic liczone deterministycznie z obu stron). `azPortalTick`: BFS od komórki kamery, głębokość 13 kroków (~78 m ścieżki labiryntu), latch 3 klatek na komórkę i na warstwę ekstra chunka (podłogi/sufit/rekwizyty/panele chowane, gdy chunk nie ma żadnej widocznej komórki). Automatyczne wyłączenie z przywróceniem wszystkiego poza gameplayem backrooms (menu/intro, spectator powyżej sufitu, komórka kamery spoza załadowanych chunków).
- **Shadow Caching (nacisk)**: `shadowMap.autoUpdate=false`; `azShadowTick` renderuje tylko przy potrzebie: dryf świateł względem ostatniej rendery (słońce statyczne — tylko moverzy/staleness; latarka: >0,35 m natychmiast, drobny dryf po ≥2 klatkach), rejestr moverów MAN/tramwaj/drzwi/tłum (progi pozycji 0,01–0,03 m i kwaternionu 0,01 rad względem ostatniej rendery — ruchomy obiekt wymusza świeżą mapę nawet przy statycznej kamerze), `endlessLight` cube: cadencja co 3 klatki przy ruchu gracza + wymuszenie przy dryfie >2,5 m (teleport), syngatura liczby chunków, cap świeżości 45 klatek. Naprawiony w kroku błąd własny: `azDisposeShadowCtl` nie resetował flagi inicjalizacji (autoUpdate nie wracał do false po dispose).
- Test V (prawdziwy Three.js): 45/45 PASS (budżet cieni w bezruchu = 0 renderów/10 klatek, cadencja cube 4/12 przy ruchu, moverzy drzwi/MAN/tłum wymuszają render, portal: zamknięta komórka chowa się po 3 pominięciach, nieosiągalny chunk chowa extrasy, spectator przywraca wszystko). Regresje: testU 68/68, testT 61/61, testS 55/55, testR 56/56; harness2 identyczny z finałami T/U (4535 klatek, AABB 640).
- Wpływ `renderer.info`: mapy cieni z 3 co klatkę (2048² słońce + 2048² latarka + 6×512² cube) tylko w klatkach need (przy bezruchu ~1/45 klatek); `updateMatrixWorld` pomija tysiące statycznych obiektów (compose + całe poddrzewa chunków); portal przycina draw calls zasłoniętych komórek/chunków backrooms.

## Dziennik kroków — Krok W (cząsteczki / GPU Particles / Trails)

Decyzje bramki: pełny GPU (deszcz shader-time + jeden globalny pool GPU pary, 1 draw call; iskry/tropy CPU dla kolizji); pełny budżet populacji (ring pary 2640 cząstek/48 puff, statystyki `scene.userData.azPartStats`); pełne kolizje z powierzchniami (podłogi per-temat jak naprawę tematu w `azFloorAt`, sufit za sufit per-temat).

- **GPU Particles**: deszcz 700 punktow przechodzi na modyfikację shaderową (`uTimeW` = `azSimT`, wrap modulo 9 m + dryf x) — zero pisania pozycji w CPU w klatce; fallback CPU zachowny przy błędzie inicjalizacji. Para: jeden globalny `AZSTEAMPOOL` (`Points`, ring 2640 cząstek, atrybuty `aRand`/`aBirth`/`aScale`, statystyki budzetu 48 puff recykling najstarszego, `aBirth=-9999` martwe); clamp sufitu w shaderze (`p.y=min(p.y,uCeil)`). Legacy per-puff `Points` z kroku O/P zostaje jako fallback; alokacje geometrii per puff zniknęły z trasy gorącej. Dust/mist/platki z kroku O bez zmian (shader-time od początku); opyl schodow intro: Float32Array, zero alokacji.
- **Population Limits**: limity na stałe w module (sparks 300/trails 500 ringi z P; para 2640/48 puff ring), liczniki żywych zapisywane co klatke do `azPartStats` (sparks/trails/steamPuffs/emitters), bez HUD. Emiterzy iskier pomijani, gdy chunk 30×30 m nie jest zaladowany (koniec losowych blyskow w pustce po wyzerowaniu chunkow).
- **Trails**: tropy iskier bez zmian kontraktu (pool 500, spawn przy speed^2>4), kolory przez scratch (zero alokacji tablic per czastke per klatke — `azBBjs(tK,_azBBScratch)`); `azSparkTick` bez alokacji w petli czastek.
- **Collisions (powierzchnie glowna)**: naprawa `azFloorAt` — przekazuje `endlessMode`, wiec iskry odbijaja sie od podniesionych chodnikow pool (0.38 m) zamiast zawsze od 0; `AZGround.heightAt` dla niecki pool zwraca `basinDepthAt` (rzeczywiste dno fbm) zamiast 0. Sufity: embers/sparks odbijaja od sufitu per-temat (`AZ_CEIL_Y`: backrooms/parking/pipes 3.3/4.5/3.3, pool 7.1) — koniki nie przenikaja przez sufity ani nie uciekaja poza poziom; para clampowana w shaderze. Chunk-unload zabija zapisy jego puffow pary (`azSteamKillChunk` z `removeChunk`).
- **Dispose**: `azDisposeParticles()` — kasuje pool GPU (geometria/materiał/usuniecie z sceny), przywraca CPU deszczu, zeruje statystyki.
- Test W (prawdziwe Three.js): 52/52 PASS (odbicie iskry od chodnika .38 i dna niecki .25, cap sufitu embers, gating emiterow po chunkach, GPU deszczu: uniform uTimeW + zero zapisu CPU, pool pary: ring/budzet 48/kill przy unloadzie, scratch blackbody, statystyki, dispose+fallback CPU deszczu). Regresje: testV 45/45, testU 68/68, testT 61/61, testS 55/55, testR 56/56, testP 23/23; harness2 identyczny z finałami T/U/V (4535 klatek, AABB 640, granice kanoniczne). Incydent naprawiony w rundzie: brakująca klamra `}` w SP3 `heightAt` (komentarz w linii zwrotu) — wykryta składnią, naprawiona przed testami.
- Wpływ `renderer.info`: para gorąca: 1 draw call łącznie zamiast 1 Points na puff; deszcz: 0 zapisu CPU + 1 uniform; iskry/tropy: bez zmian draw calls (2), zero alokacji/klatke w petli.

## Dziennik kroków — Krok X (fizyka stałego kroku / kinematyka / AI / game feel)

Decyzje bramki: pełny fixed-timestep; pełny game-feel (hitstop + micro-shake + bufor wejścia + telemetria latencji); pełny spline traffic + crowd steering; adaptacje specjalistów. Predictive Goalkeeping: **N/A** — brak piłki/gry celnej w całej grze (potwierdzone audytem: zero wystąpień).

- **Fixed-Timestep Physics (nacisk)**: `azPhysTick(dtS,paused)` — akumulator `AZ_PHYS_DT=1/120` konsumuje czas symulacji S (slow-mo i hitstop nie destabilizują całek), cap 12 substepów/klatkę z odrzucaniem nadmiaru (`droppedSteps`), rejestr `azPhysReg(fn)` — każdy integrator dostaje stałe `h`. Migracje: ruch gracza i spectator (`movePlayer`/`flyMove` z własnymi bramkami started/paused — updateInteract/checkTriggers zostają per-klatkę), drzwi, iskry/tropy (integrator P/W; bouncing na 120 Hz = brak tunelowania przy spadkach FPS), tkanina Verlet MAN (wcześniej 2×1/60 na wywołanie animMan — zależna od FPS; teraz phase/amp stashowane przez pose, krokowane w rejestrze), tłum, zawieszenie tramwaju. Render zużywa stan po fizyce; interpolacja niepotrzebna (120 Hz > odświeżanie).
- **Impulse Physics**: drzwi — sprężyna kątowa z momentem (`angVel += ((target−angle)·30 − angVel·10)·h`, lekko niedotłumiona — drzwi „dobijają" z minimalnym przeregulowaniem zamiast lerpa); iskry zachowują odbicia z restytucją (P/W) na drobniejszym kroku; uderzenie gracza w ścianę = impuls proporcjonalny do prędkości zamykania (hitstop+micro-shake, cooldown 0,35 s).
- **Magnus Effect (adaptacja)**: spin per cząstka w puli iskier (lazy `magSpin`, zero alokacji po pierwszym spawnie), siła poprzeczna `ω×v` (K=0,05 iskry, 0,02 embery) — wirujące iskry zakrzywiają tor. Telemetria `magnusActive`.
- **Spring Suspension (adaptacja)**: tramwaj intro wrapowany w grupę `azTramSusp` — kadłub na sprężynie (k=95, c=11) z wymuszeniem nierówności szyn (`sin(dist·2,3)·speed`) oraz pochyleniem od przyspieszenia podłużnego (k=70). Kamera gracza: oko/cucek na sprężynie niedotłumionej (k=60, c=13, `player.eyeV`) zamiast lerpa — miękki overshoot przy kucaniu. Lekcja implementacyjna: pozycja tramwaju pochodzi z klatki renderu (60 Hz), a fizyka biegnie 120 Hz — prędkość jest wygładzana (`azTramSpSm`), inaczej co drugi krok widzi Δ=0 (wykryte testem X tramSpeed=0, naprawione w rundzie).
- **Spline Traffic**: tramwaj na `CatmullRomCurve3` ulicy (5 punktów, łagodne wężykowanie x≈4,8–5,3); pozycja przez `getPointAt(u)` (długość łuku — timing ujęć i cue dźwiękowy przy u>0,6 zachowane), yaw z `getTangentAt`; scratch wektory bez alokacji.
- **Crowd Steering**: agenci intro (6) ze steeringiem: cruise w kierunku sp + seek pasa (`lane`) + separacja międzyagentowa (lateralna, promień 1,2 m) + lateralne unikanie kamery (1,4 m); yaw przez shortest-arc do prędkości, bob z fazy dystansowej, wrap granic jak dawniej. Agent[0] w kinie nadal choreografowany (cine nadpisuje pozycję; steering go pomija przy `cineActive`).
- **Raycast Hitboxes (adaptacja)**: w grze nie ma ani jednego Raycastera; zaimplementowano `azRayBoxes` — ray w płaszczyźnie XZ vs hitboxy AABB (te same źródła co `collides`: chunki endless 3×3 / legacy wg poziomu, ekspansja o promień gracza 0,26), zero-alloc slab test. Użycie: sonda przed ruchem gracza (look-ahead `|v|·dt·1,7` przy sprintcie) przewiduje uderzenie w ścianę → impuls game-feel.
- **Hitstop**: `azHitstop(sek)` — `azTimeTick` (S) zeruje `azTimeScale` na czas freeze'a (lerp skali trwa pod spodem → brak popu przy powrocie; `azSimT` stoi, świat zamraża = twardy hitstop, nie slow-mo). Zdarzenia: twarde uderzenie w ścianę przy sprincie (25–90 ms wg prędkości) i lądowanie po intro (120 ms w `endCinematic`).
- **Micro-Screen Shake**: warstwa HF (~38 Hz, amplitudy ~0,001–0,002 rad) doklejona do `azShakeApply` (S) — działa także przy zerowej traumie; `azMicroBump(a)` dokarmia ze zdarzeń (ściany, lądowanie).
- **Input Buffering + mierzalna latencja (nacisk)**: akcje dyskretne KeyF (latarka), KeyV (spectator), KeyE (interakcja) przechodzą przez bufor 120 ms (ring 4, warunki sprawdzane przy konsumpcji w klatce fizyki); telemetria: latencja wzroku (mousemove → następna klatka fizyki) i akcji (keydown → zastosowanie), rolling avg (20) + max — wszystko w `scene.userData.azPhysStats` obok kroków/droppedSteps/uderzeń/hitstopu/bufora/Magnusa/tramwaju. Zero alokacji w pętli (ring obiektów bufora tworzony przy keydown — poza klatką).
- **Dispose**: `azDisposePhysics()` — opróżnia rejestr, zeruje hitstop/micro/bufor, odpakowuje susp tramwaju (dzieci wracają pod grupę tramwaju; nazwa `azTram` i rejestr velocity S bez zmian).
- Test X (prawdziwe Three.js): **63/63 PASS** (akumulator dokładny 2 kroki/1/60 + cap 12 + dropped=108, pause guard, spectator branch, bufor F/V/E + expiry + latencje, hitstop zamraża azSimT, micro-shake przy traumie 0, raycast legacy/endless/out, Magnus ω×v = +0,0050 Δvy, sprężyna drzwi settle, tkanina h=1/120, steering cruise/separacja/kamera/wrap/yaw/choreo-skip, spline mono + końcówki, susp + telemetria, dispose). Regresje: testW 52/52, testV 45/45, testU 68/68, testT 61/61, testS 55/55, testR 56/56, testP 23/23; harness2 identyczny z finałami T/U/V/W (4535 klatek, AABB 640, granice `0,420,901,1441,1802,2283,3513,3814,4534` — timing intro nietknięty mimo spline/steering/tkaniny 120 Hz).
- Wpływ `renderer.info`: 0 nowych draw calls (susp = przegrupowanie dzieci tramwaju); CPU fizyki: stałe 2 kroki/klatkę przy 60 FPS, rejestr 6 integratorów, sonda raycast tylko przy prędkości >2,5 m/s (≤9 chunków × boxy, zero-alloc).

## Dziennik kroków — Krok Y (dźwięk przestrzenny / budżet klatki / stabilność)

Decyzje bramki: pełny spatial audio; pełny governor (1% low + DRS + prekompilacja); pełny pooling + budżet kolejki; pełne presety. Tree Shaking: **N/A** — vendored `three.module.min.js` bez bundlera.

- **Audio Synthesis (istniejąca baza)**: buzz świetlówek 120/50 Hz, szum powietrza, `burst`/`tone` one-shoty z capem 14, `cineTone` intro — wszystko proceduralne, bez assetów. Krok Y dokłada warstwę przestrzenną i strefy.
- **Bussy + Reverb Zones**: przy `initAudio` powstają bussy `Foley/World/Beds` → master (kompresor bez zmian) oraz konwerter pogłosowy (2 generowane IR: impuls wykładniczy 1,9 s) z sendami World (1,0) i Foley (0,35). Strefy w `azAudioTick` (10 Hz): wet per-temat (pool 0,55 / pipes 0,38 / parking 0,30 / backrooms 0,18; legacy 0,5/0,3/0,22; kino 0,1) — smooth przez `setTargetAtTime`.
- **Occlusion (raycast)**: `azSpatialY(pos)` = pan stereo (kąt vs yaw kamery) + gain od dystansu + okluzja raycastem `azRayBoxes` (z kroku X): źródło za colliderem → lowpass 650 Hz + tłumienie ×0,45. Podpięte pod `poolGurgle`/`poolDrip` (legacy pool) i tramwaj. Y-adaptacja starego `spatialOf` (zostaje martwy helper, zero kosztu).
- **Doppler Shift**: przejazd tramwaju to ciągłe źródło (`azTramBedTick(u,dt)` w oknie u∈[0,4;0,985]): playbackRate i oscylator 52 Hz skalowane `343/(343−vr)` (clamp 0,82–1,22), pan/gain/okluzja jak wyżej; start/stop z fade. Zastąpiony jednorazowy burst z kroku S. Test: przybliżanie rate=1,036, oddalanie 0,920.
- **Procedural Beds**: wiatr (lowpass 420 Hz na pętli szumu — ujęcie ulicy intro + spectator powyżej 7 m), woda (650 Hz — pool endless/legacy w niecce), silnik (130 Hz — pipes). Buzz świetlówek bez zmian.
- **Dynamic Foley Layers**: `stepSound` przepisany warstwowo: powierzchnia z `azStepSurface` (endless: pool→water/tile wg komórki, parking→concrete, pipes→metal, backrooms→carpet; legacy analogicznie) × prędkość (sprint) × kucanie (×0,45 gain, miękciej): metal dokleja tone 180 Hz, tile dwuwarstwowy, carpet lowpass 240 Hz.
- **Frame-Time Pacing / 1% Low (nacisk)**: `azFrameTick(dtR)` — pierścień 600 klatek, co 60 klatek avg + 1% low (sortowana kopia). Governor z histerezą i cooldownem 2 s: zły stan (1% low >21 ms lub avg >18,5 ms) ×2 ewaluacje → krok w dół (najpierw DRS ×0,85 do 0,5, potem cap tieru); dobry (1% low <17,5 ms i avg <17,2 ms) ×3 → krok w górę, nigdy ponad sufit presetu. Lekcja implementacyjna: pierwotny próg good 15,5 ms oznaczał, że prawdziwe 60 fps (16,7 ms) nigdy nie wraca w górę — wykryte testem, naprawione w rundzie.
- **Dynamic Resolution Scaling**: `azApplyDRS` — pixelRatio = baza×skala + `setSize` + `bloomResize()` (centralny hub: bloom/planar/SSR/fog/DOF/velocity RT + uniformy sprite'ów).
- **Shader Precompilation (nacisk)**: `azPrecompileAll` — `compileAsync(scene,camera)` przy 1. klatce i przy zmianie tematu endless; `azPrecompileObj` per-świeżo wygenerowany chunk w kolejce streamingu. Kompilacja programów poza gorącą ścieżką (koniec hitchów pierwszego użycia). Fallback sync `compile` gdy brak async.
- **Streaming/Async**: `processEndlessQueue` przepisana na budżet czasowy ~4 ms/klatkę (min. 1 chunk gwarantowany, cap 6), nearest-first i promień bez zmian.
- **Object Pooling**: scratch `azScrF/R/W/D` w `movePlayer`/`flyMove` — po kroku X ruch alokował 3–4 `Vector3` przy 120 Hz (~500/s); teraz zero alokacji (test źródłowy: brak `new THREE.Vector3` w obu funkcjach). Pule cząsteczek/pary z W bez zmian; węzły audio one-shot są z natury jednorazowe (cap 14 w `burst`) — pooling węzłów N/A.
- **Quality Presets**: przyciski w menu (NISKA/ŚREDNIA/WYSOKA/ULTRA): capy PR (0,55/0,75/0,9/1,0), cap tieru (0/1/2/2), rozmiary map cieni słońca/latarki/cube (remap z dispose starej mapy + wymuszenie świeżego renderu w menedżerze V), AO on/off. Preset = jawny wybór gracza: capy ustawiane wprost (governor schodzi od sufitu presetu) — semantyka poprawiona po teście (pierwotnie preset nie podnosił capów).
- **Dispose**: `azDisposeFrameAudio()` — stop tram beda, disconnect bussów/konwertera, stop beds, reset governora (DRS=1, tierCap=2, pierścień czyszczony).
- Test Y: **58/58 PASS** (precompile na klatce 1, ring avg/1%low, schodzenie DRS→tier przy 30 ms, powrót przy 60 fps, azReflTier×cap×presety, remap cieni, queue budżet 4 ms + cap 6 + precompile chunka, bussy/reverb/beds na mock-AudioContext, routing burst→Foley, okluzja lp650/pan, doppler ±, strefy beds, foley metal-vs-carpet, dispose). Regresje: testX 63/63, testV 45/45, testU 68/68, testT 61/61, testS 55/55, testR 56/56, testP 23/23, testN 27/27, testO 33/33; harness2 identyczny z finałami T–X (4535 klatek, AABB 640, granice kanoniczne). Incydent testowy (nie produkcyjny): flake testW „emitter spawns once chunk loaded" — test wymuszał `next=1e9` i polegał na resztkowych cząstkach; naprawione deterministycznym resetem timera w teście (3×52/52).
- Wpływ `renderer.info`: 0 nowych draw calls; governor/precompile to CPU/telemetria (`scene.userData.azFrameStats`: avgMs, low1Fps, drsScale, tierCap, preset, compiles, chunksCompiled, dopplerRate, tramOn, zoneWet, bedWind/Water/Engine).

## Dziennik kroków — Krok Z (multiplayer / sieć / synchronizacja stanu)

Decyzje bramki: pełny pakiet sieciowy; pełne lobby (pokoje po kodzie + matchmaking auto-join) i sieciowy spectator. Model: **serwer autorytatywny + synchronizacja stanu** (snapshoty 20 Hz). Lockstep odrzucony świadomie: 57 użyć `Math.random` w symulacjach wyklucza determinizm między maszynami, natomiast świat endless jest seedowany (`WORLD_SEED=1311`, RNG per-chunk), więc geometria jest wspólna dla wszystkich klientów.

- **Transport (WebSocket)**: klient w `index.html` (blok KROK Z) + serwer `server/netServer.mjs` (zależność `ws` ładowana dynamicznie — czysta logika testowalna bez niej; `server/package.json`; uruchomienie: `cd server && npm install && node netServer.mjs`, PORT env). Adres domyślny: w podglądzie sandbox `wss://8765-<sandbox>` (wyliczany z hosta strony), lokalnie `ws://127.0.0.1:8765`; kod pokoju przez `#room=XXXX`. Przyciski w menu: SESJA SIECIOWA / OBSERWUJ SESJĘ; status w HUD (`#netStatus`). Solo bez serwera: `azNetTick` w stanie off = no-op, zero zmian zachowania.
- **Authoritative Server + bezpieczna walidacja wejść (nacisk)**: serwer przyjmuje deklarowane pozycje tylko po `validateInput` — liczby skończone (NaN/null = strajk), limit prędkości per tryb (walk 3,2 / sprint 5,6 / spectator 22 m/s × slack 1,45), teleport = odrzucenie + korekta pozycji; przekroczenie w marginesie = clamp bez strajka; pola stanu sanitowane (`sanitizeState`: yaw znormalizowany, eye/pitch/level clampy, whitelist tematów). 3 strajki = `kicked` + close 4001. Klient dodatkowo nigdy nie wysyła NaN/Infinity (guard w ticku wejścia).
- **Lag Compensation**: serwer trzyma historię pozycji każdego gracza (okno 400 ms); claimy interakcji (`exit` przy wyjściu, `use`) walidowane rewindem — ważny, gdy dowolna próbka historii jest w promieniu 2,1 m od punktu claimu; zwalidowane claimy rozsyłane do pokoju. Przykład w grze: wejście w portal wyjścia przy ruchu sprintem nie jest karane za opóźnienie.
- **Client-Side Prediction + korekty**: lokalny ruch (fizyka 120 Hz z kroku X) bez oczekiwania na serwer; korekty serwera domykane płynnym blendem pozycji (bez teleport-popu), licznik `corrections` w telemetrii.
- **Interpolation**: zdalni gracze odtwarzani z historii snapshotów czasem serwera, render z buforowania 120 ms wstecz; yaw najkrótszym łukiem; bob od prędkości próbki; duchy chowane przy innym temacie/poziomie (osobne światy endless). Duch = grupa chamfer (ciało+głowa+lampka latarki), materiały per-duch kasowane przy usunięciu, geometria współdzielona nietknięta.
- **Clock Synchronization**: ping/pong co 2 s; RTT + offset serwera (EMA) w `azNetStats`; interpolacja liczona w czasie serwera.
- **Deterministyczne rozłączenia (nacisk)**: klient — timeout snapshotów 8 s → reconnect; backoff wykładniczy 0,5/1/2/4/8 s; wznowienie tokenem sesji. Serwer — heartbeat ws ping 5 s (martwy socket terminowany), timeout wejścia 10 s (wypadanie ze snapshotów), slot trzymany 30 s pod resume (ten sam id gracza), czyszczenie tokenów/pustych pokoi wg zegara serwera. Solo po rozłączeniu gra toczy się dalej (duchy znikają).
- **Matchmaking + Spectator Mode**: pokoje 4-znakowe; bez kodu auto-join do pierwszego pokoju z wolnymi slotami graczy (<8), inaczej nowy pokój; jawny kod = dołącz/utwórz. Spectator sieciowy: rola tylko-odczytowa — dostaje snapshoty, jego „wejścia" ignorowane bez kary, w snapshotach oznaczony rolą (inny kolor ducha). Lokalny spectator z V (krok X) bez zmian.
- **Kontrakt**: klient `azNetInit({url,room,role})` / `azNetTick(dt)` (w animate za governor'em) / `azNetInteract(co,pos)` / `azNetDispose()` / `azNetSetFactory` (test); telemetria `scene.userData.azNetStats` (state, rttMs, offsetMs, remotes, corrections, sent/recv). Serwer eksportuje `validateInput/sanitizeState/validateInteract/RoomStore/startServer` + `NET_CFG`.
- Testy: logika serwera **25/25** (walidacja: spawn/walk/sprint/clamp/teleport/NaN/yaw/spectator-limit; sanitize; rewind interact ok/far/stale/empty; RoomStore matchmake/kod/resume/expiry/full/spectator/prune). Integracja na żywo (prawdziwy serwer + 2 klienty WS): **12/12** (wspólny pokój, snapshot ruchu, korekta teleportu, kick po 3 strajkach + kod 4001, interact zwalidowany broadcastem, daleki interact odrzucony, spectator bez kicka, resume tym samym id, jawny kod). Klient (fake socket): **33/33** (hello/welcome, offset zegara, interpolacja x≈0,81 przy buforze 120 ms, filtr tematów, input 20 Hz, guard NaN, ping/RTT, blend korekty bez skoku, backoff 0,5→1 s, spectator bez inputów, timeout 8 s → reconnect, dispose). Regresje: W 52/52, X 63/63, Y 58/58, V 45/45, U 68/68, T 61/61, S 55/55, R 56/56, P 23/23; harness2 identyczny z finałami T–Y (4535 klatek, AABB 640, granice kanoniczne — sieć domyślnie wyłączona nie dotyka intro).
- Wpływ `renderer.info`: solo 0; w sesji +1 mały mesh ×zdalni gracze (3 części ducha, współdzielona geometria chamfer) + snapshoty 20 Hz (CPU/JSON pomijalne).

## Dziennik kroków — wpisy retrospektywne A–P (dopisane przy audycie końcowym)

Kroki A–P implementowano przed przyjęciem protokołu v2.9 jako formatu dziennika per-krok (dziennik szczegółowy prowadzony od kroku Q). Poniższe wpisy domykają lukę dokumentacyjną audytu końcowego; zakresy i wyniki testów zgodne ze stanem kodu na dysku.

- **Krok A (adaptacja + stałe ziarno)**: `WORLD_SEED=1311`, deterministyczne `wRng` per-chunk, fbm, `AZGround`/`AZZones` (wysokości per-temat, niecka pool), strażnicy spawnu. Test A: 15/15.
- **Krok B (adaptacja + łuki pool)**: WFC + Poisson/greedy dla parkingu i backrooms, strefy parkingu, współdzielone koła aut, kałuże Poissona, `poolArchGeo` (3,23 m prześwitu), palmy. Test B: 12/12.
- **Krok C (adaptacja, bez fauny)**: roślinność regułowa (`AZVeg.canPlant` — tylko chodniki pool/plantery/trotuary; backrooms/parking/pipes gołe), instancjonowana trawa, 3 wiśnie intro. Test C: 10/10.
- **Krok D (pełne PBR proceduralne + env dla metali/lakierów)**: `pbrSetTex`/`pbrApply` (Sobel, try/catch→null bez canvas), PMREM tylko metale/lakiery, 12 powierzchni. Test D: 7/7.
- **Krok E (POM+displacement podłogi parkingu + animowane normalne wody)**: `addPom`, anizotropia, alpha-to-coverage, wypierana podłoga, animowane normalne. Test E: 5/5 (+11/11 rozszerzony).
- **Krok F (adaptacja + clearcoat metali malowanych)**: farby aut z płatkami metalicznymi, 6 kolorów clearcoat, farba kotła. Test F: 9/9 (+7/7 rozszerzony).
- **Krok G (HDR selektywny bloom + mapowanie wnętrz za fasadą intro)**: core HDR bloom HalfFloat (próg 1,0, anti-pumping dopracowane w R), kompozyt ACES, interior mapping (ziarna 2024–27). Test G: 17/17 (+10/10 rozszerzony).
- **Krok H (warstwowe oczy/włosy + tkanina Verlet + mięśnie)**: oczy warstwowe, włosy 90×5, tkanina Verlet (krawat/panel marynarki, `MAN.clothSims` — krokowana w fizyce X od kroku X), 8 mięśni proceduralnych. Test H: 20/20.
- **Krok I (chód proceduralny + pełny foot-lock + IK 2-kości)**: `azTwoBoneIK`, plant-lock bez dryfu, bieg — krok 1,34 m. Test I: 14/14.
- **Krok J (PMREM nastroju + SSAO-lite + cavity AO + fresnel + shaft'y)**: `azSyncEnv`, AO pół-resol buffer, stożki światła. Test J: 12/12 (+8/8 rozszerzony).
- **Krok K (PCFSoft + kalibracja, słońce intro, cube endless)**: słońce świtu 2048 ±55 m (tylko intro), latarka 2048, `endlessLight` cube 512 śledzący gracza. Test K: 11/11.
- **Krok L (pełny pakiet niebo/chmury/neony)**: kopuła nieba shader + `azSyncSky`, chmury fbm, 3 neony HDR. Test L: 11/11 (+8/8 rozszerzony).
- **Krok M (refrakcja depth-fake, deszcz intro zewnątrz)**: `azFlowTexture`, aDepth wody, kałuże z ripple, deszcz 700 (w kroku W przeniesiony do GPU shader-time), segmentowe lustro pool 26×26. Test M: 13/13.
- **Krok N (woda planar + kałuże, budżetowane SSR, CubeCamera za graczem)**: planar pół-res, SSR 26+3 tapy budżetu, sonda 128 (snap 2 m/20 klatek), dispose `azDisposeReflections`. Test N: 27/27.
- **Krok O (mgła pół-res + pełne cząsteczki + curl/wiatr + heat haze)**: wiatr/gusty, steam/dust/mist/petal (para w kroku W przeniesiona do globalnego poolu GPU), fog march ≤34/26 m z clampem 0,62 (po incydencie czarnych plam od przesterowania ×2,4), `azDisposeAtmosphere`. Test O: 33/33.
- **Krok P (pełne źródła termiczne, odbicia/tory iskier, quench, płomienie shaderowe)**: blackbody JS+GLSL, płomienie + żar, pula iskier 300/tory 500 z odbiciami (kolizje i sufity domknięte w W/X), quench z kompensacją ekspozycji, `azDisposeThermal`. Test P: 23/23.

## Audyt końcowy A–Z (po kroku Z)

- **Bloki kodu**: obecne dla każdego kroku A–P i R–Z (G i J mają po dwa miejsca — bloom+interior / SSAO+env); Q celowo bez kodu (N/A).
- **Kontrakty dispose**: `azDisposeReflections` (N), `azDisposeAtmosphere` (O), `azDisposeThermal` (P), `azDisposeColor` (R), `azDisposeMotion` (S), `azDisposeGeometryKit` (T), `azDisposeInstancing` (U), `azDisposeShadowCtl` (V), `azDisposeParticles` (W), `azDisposePhysics` (X), `azDisposeFrameAudio` (Y), `azNetDispose` (Z) — komplet dla systemów alokujących zasoby dynamiczne.
- **Telemetria `scene.userData`**: `azPartStats` (W), `azPhysStats` (X), `azFrameStats` (Y), `azNetStats` (Z).
- **Łańcuch pętli w animate**: `azTimeTick` (S) → fizyka stałego kroku `azPhysTick` (X) → governor/strefy `azFrameTick`+`azAudioTick` (Y) → sieć `azNetTick` (Z); kolory R/S, LOD U, cienie/portal V bez zmian kolejności kontraktowej.
- **Testy**: pełny przebieg A–Z przy audycie: testA–testP, testR–testZ, testZsrv (logika serwera), testZnet (integracja WS) — **767 asercji, 0 porażek**.
- **Harness kanoniczny (intro)**: niezmiennie AABB 640 meshy, 4535 klatek, granice cięć `0,420,901,1441,1802,2283,3513,3814,4534` (ostatni pełny przebieg po kroku Z; od tego czasu wyłącznie dokumentacja).
- **Niezmienniki projektu**: hint wyjścia 16 m / aktywacja 1,15 m, seed 1311, portal głębokość 13, fizyka 1/120 s, budżet pary 2640 — obecne i spójne.
- **Werdykt**: alfabet A–Z domknięty; jedyna luka (brak wpisów dziennika A–P) domknięta sekcją retrospektywną powyżej.

## Audyt wizualny po audycie A–Z (przegląd klatka po klatce w Chromium/SwiftShader)

Procedura: realne przechwytywanie renderu (menu → całe intro → gameplay: spawn/drag/chód/sprint) z inspekcją każdej klatki; testy stubowe nie widziały pikseli, więc błędy kompilacji shaderów przechodziły niezauważone.

- **Czarny ekran (krytyczne)**: komentarz `//` wstawiony w linii stringa GLSL kompozytu Motion Blur zjadał resztę linii shadera → kompozyt się nie kompilował. Usunięty; clamp prędkości MB (≤0,06 UV) zostaje.
- **POM (krok E)**: chunk dopisywał varyingi `vMapUv/vNormalUv/vRoughnessMapUv` (nielegalne) i wołał nieistniejący `decodeTexelToLinear` w r160. Teraz POM sam próbkuję mapę przesuniętym UV; dekodowanie wideo inline 1:1 z chunka `map_fragment` r160.
- **Mgła wolumetryczna (krok O)**: `vec4(vec3,float,float)` = 5 komponentów → błąd `'constructor': too many arguments`. Poprawnie `vec4(vec3,float)` — alfa niesie heat, dokładnie tak czyta to kompozyt.
- **Bloom adaptation (krok R)**: `readRenderTargetPixels` do `Float32Array` na RT HalfFloat (GL odrzuca). Gałąź HalfFloat: `Uint16Array` + ręczna konwersja half→float; ścieżka Float32 bez zmian dla stubów.
- **Pointer lock**: fallback po odrzuceniu z `unadjustedMovement` zwracał nieobsłużoną obietnicę (`NotAllowedError` w konsoli). Utwardzony (catch na obu wywołaniach).
- **Menu 854×480 / niskie ekrany**: karta przewijalna (`max-height` + `overflow-y:auto`) i kompresja `@media (max-height:560px)` — przycisk startu widoczny bez przewijania.
- **Intro, kadr**: ujęcie 1 — głowa uniesiona ku pokojowi (0,62→0,38), mgła 0,05→0,012, ambient 0,52→0,58; ujęcie 2 — drzwi otwierają się przed przejściem kamery (okno 0,64–0,76), mgła 0,045→0,028; schody — mgła 0,075→0,045, ambient 0,16→0,22.
- **Gameplay, sterowanie**: anomalia pitcha przy dragu w harnessie okazała się artefaktem CDP+pointer-lock (Chrome headless podstawia absolutne współrzędne jako `movementY`); przy wyłączonym locku ścieżka drag-fallback zachowuje się poprawnie (dy>0 = wzrok w dół). Kod produkcyjny bez zmian w tym obszarze.
- **Wynik końcowy (look7)**: intro przeszło naturalnie od menu do spawnu; konsola **0 błędów** (1 ostrzeżenie środowiskowe SwiftShader `KHR_parallel_shader_compile`); regresje: testE 5/5, testO 33/33, testR 56/56, testS 55/55, testX 63/63; harness kanoniczny bez zmian (AABB 640, 4535 klatek, granice cięć identyczne). Dowody: `visual-audit/`.
- **Resztki znane**: początek ujęcia 1 (sufit o świcie) i segment glitcha/upadku pozostają celowo mroczne/szarpane; w capture SwiftShader 480p preset NISKA wyglądają płasko — na realnym GPU mają intencję kinową.

## GPU GATE (krok N+1 po audycie wizualnym)

- **Narzędzie**: `tools/gpu-smoke.mjs` (`cd tools && npm install && npm run smoke`) — headless Chromium/SwiftShader: kompilacja shaderów (asercja 0 błędów), statystyki klatek menu/intro/gameplay (luminancja, odchylenie, udział czerni), test drag-look (MAD między klatkami), kontrola `pageerror` przy odrzucanym pointer-locku, raport JSON + PNG do `tools/smoke-out/` (ignorowane przez gita; kopie dowodowe w `visual-audit/smoke/`).
- **Telemetria produkcyjna**: `scene.userData.azShaderStats` {programs, calls, triangles, at} — odczyt `renderer.info` tuż po starcie i po 4 s (kontrakt jak pozostałe `az*Stats`).
- **Pierwszy przebieg bramki: PASS 8/8** — boot 17,9 s (SwiftShader, środowisko), menu mean 0,111/sd 0,129, intro 0,309/0,174, gameplay 0,260/0,105 (blackFrac 0), drag MAD 0,0475, próby pointer-locka 4 obsłużone, 0 błędów shaderów/konsoli/pageerror (jedynie warn `KHR_parallel_shader_compile` ze SwiftSadera).
- **Regresje po telemetrii**: składnia OK, testY 58/58. Harness kanoniczny i testy E/O/R/S/X bez zmian względem audytu wizualnego.
- **Linia bazowa**: commit + tag `v2.9-visual` domykają stan A–Z + naprawy wizualne + GPU GATE w repozytorium.

## GPU GATE 2.0 (skok N+1)

- **Forma**: `tools/gpu-smoke.mjs` v2 — segment LOW (menu/intro/gameplay/drag) + segment ULTRA (menu→parking→reload→pipes) wymuszający kompilację ścieżek tier≥2; pasma ekspozycji per klatka (poza progami czerni), detekcja skoku luminancji przy dragu (MAD<0,35), manifest programów `tools/shader-manifest.json` z podłogami per lokacja odczytywanymi z `window.__azShaderStats()` (= `scene.userData.azShaderStats`, produkcyjny hook telemetrii).
- **Kalibracja (SwiftShader, 480×270)**: programy — lowGameplay 145–146, ultraMenu 80, parking 729–804 (rozrzut zależny od tempa streamingu chunków przy pollingu stabilności), pipes 433. Podłogi manifestu ~80% pomiaru (120/64/640+delta550/345+delta280).
- **Wykryty i naprawiony defekt spawnu pipes**: stojak rur bloku środkowego chunku (0,0) stawał 2,1 m przed kamerą spawnu na wysokości 1,55 m (kocioł miał wartownika `AZZones.inSpawn`, stojak nie). Dodany ten sam wartownik dla stojaka; kadr spawnu pipes to teraz otwarta aleja maszyn.
- **Obserwacja paranoiczna**: 729–804 programy w parkingu to ekstremalna liczba wariantów — kandydat na hitchy kompilacji przy streamingu na realnym GPU; do analizy w następnym kroku (unikalne `customProgramCacheKey`/warianty instancjonowane), bramka pełni rolę strażnika podłogi, nie sufitu.
- **Wynik**: przebieg finalny PASS (wszystkie segmenty, 0 błędów shaderów/konsoli/pageerror na obu tierach); regresje: testA 15/15, testY 58/58, składnia OK. Dowody: `visual-audit/smoke/` (parking/pipes/report).

## GPU GATE 2.1 (skok N+1 po raporcie użytkownika: glitche/lagi/prześwitujące ściany)

Diagnoza (sonda Chromium/SwiftShader, marsz+sprint po parkingu ULTRA, `/tmp/cinecheck/look8.js`):

- **Eksplozja programów shaderów (udowodniona i naprawiona).** `customProgramCacheKey` zwracał
  `AZRIM`+`++seq`, `AZPOM`+`++seq`, `AZPLANAR1_`+`++seq` przy KAŻDYM wywołaniu — Three r160
  przelicza klucz przy zmianach `lightsHash`, więc te same materiały dostawały nowy klucz
  i kompilację od nowa. Parking rósł bez końca: 472→607→749→904→960→1016→1086 programów
  podczas marszu (każda kompilacja = hitch; na prawdziwym sterowniku jeszcze gorzej).
  L0 miał tę samą klasę błędu w mniejszej skali. Naprawa: `AZRIM1`/`AZPOM1`/`AZINT1` stałe
  (shader identyczny, wartości w uniformach), planar: klucz przechwycony raz per materiał.
  Po naprawie: parking plateau 136→142, L0 stabilne 78. Regresje E/G/J/N: 5/17/12/27 PASS.
- **Manifest v2**: podłogi ~80% nowych pomiarów (parking 136, pipes 118, low 78, ultra-menu 55)
  + SUFITY (~210%): parkingMax 300, pipesMax 250, lowGameplayMax 160, ultraMenuMax 110 —
  bramka teraz łapie eksplozję wariantów w drugą stronę. Finalny przebieg: PASS (wszystkie klatki,
  drag MAD 0.0460, 0 błędów shader/console/pageerror).
- **„Widać przez ściany” — nie zreprodukowane w przechwyconych klatkach.** Portal BFS
  (`azPortalTick`) symetryczny z definicji (`boundaryOpen` zależy tylko od współrzędnych granicy,
  `carveV/carveH` spójne lokalnie), reset „wszystko widoczne” przy nie-backrooms/tytuł/`cam.y>4`.
  Streaming najkrótszą drogą z budżetem 4 ms. Kadry L0 (obrót+marsz) i parkingu (marsz+sprint)
  geometrycznie spójne. Główny podejrzany pozostaje: hitchy kompilacji sprawiające wrażenie
  „psychodelicznego psucia” + rozmyte kadry marszowe SwiftShadera (efekty temporalne przy
  1–3 fps). Do weryfikacji na prawdziwym GPU; jeśli prześwit występuje tam — następny trop:
  `azInstCollector` bounding-sphere frustum culling i merged-cell buckets (`azMergePortalCells`).

## GPU GATE 2.2 (skok N+1: sonda marszowa + audyt chunków + ubezpieczenie merge)

Kontynuacja raportu użytkownika (glitche/lagi/prześwitujące ściany) — trop portal/instancing
rozstrzygnięty audytem kodu vendored Three r160 i sondą runtime (`look9.js`):

- `InstancedMesh.computeBoundingSphere()` w r160 iteruje instancje (getMatrixAt+union) —
  wszystkie ręczne InstancedMesh gry (collector + pool/palms/grass/wheels) liczą sferę PO
  wypełnieniu macierzy. Frustum culling instancji poprawny.
- `azMergePortalCells`: oryginalne meshe kasowane dopiero po udanym concat materiału
  (wcześniej porażka concat = geometria znikąd = dziura w ścianie). `azMergeStaticChunk`
  poprawnie blokuje grupy `azCell`. `chunk.group.updateMatrixWorld(true)` przed merge —
  macierze świeże. Grupy chunków w tożsamości, geometria w world-space — brak podwójnej
  transformacji sfer cullingu.
- Hook `window.__azChunkAudit()`: runtime'owy audyt (NaN sfery merged/instanced, puste
  komórki portalu). Sonda look9: L0 25 chunków/574 grupy komórek/704 merged/25 instanced —
  wszędzie nan=0, instBad=0, empty=0; parking 216–251 instanced czystych. Programy plateau:
  L0 78 przez 40 s marszu, parking 136 przy streamingu 22→29 chunków. Kadry: geometria spójna,
  brak dziur (rozmycie kadrów marszowych = artefakt efektów temporalnych SwiftShader 1–3 fps).
- Bramka: nowy segment marszowy (25 s W po parkingu, delta programów ≤ `walkDeltaMax`=30;
  pomiar delta=6) + check audytu chunków. Finalny przebieg PASS, 0 błędów. Regresje V 45/45, Y 58/58.

Wniosek: klasa objawów „psucie/widać przez ściany” w przechwyconych warunkach sprowadza się do
eksplozji kompilacji 2.1 (hitchy + wizualny chaos przy recompilacji). Jeśli objaw wróci na
prawdziwym GPU — następny trop: sterownikowe różnice kompilacji (ANGLE/D3D) i telemetria sesji.

## GPU GATE 2.3 (skok N+1: telemetria sesji opt-in + kontrakt kluczy cache + settleMs)

- **Telemetria sesji (opt-in, domyślnie WYŁ):** przycisk w menu głównym + `window.__azSessionSnapshot()`
  (programy, nazwa GPU przez `WEBGL_debug_renderer_info`, statystyki klatek, podsumowanie audytu chunków,
  tryb, UA). Wysyłka wyłącznie po kliknięciu i zapisanej zgodzie (`localStorage.azTelemetryOptIn`);
  odbiornik Supabase REST (`AZ_TELEMETRY_CFG.url/key/table`) — pusta konfiguracja = tryb lokalny
  (snapshot do schowka/konsoli). Bramka weryfikuje kształt snapshotu (SwiftShader: renderer ANGLE/Vulkan).
- **Kontrakt kluczy cache w bramce:** skan statyczny `index.html` — każdy `customProgramCacheKey`
  bez `++` w ciele przypisania (8 kluczy dziś). Regresja klasy 2.1 łapana przed uruchomieniem przeglądarki.
- **`settleMs` w raporcie bramki:** czas od wejścia na parking do stabilizacji liczby programów
  (trend kompilacji per lokacja; twardy strażnik pozostaje delta marszowa ≤30 — pomiar 4).
- Finalny przebieg: PASS (kontrakt + snapshot + marsz + audyt), 0 błędów; regresje A 15/15, V 45/45.

## FEEL+WYGLĄD 1 (iteracja gameplay/wygląd po odłożeniu multiplayera)

Diagnoza sondami look10/look11 (kadry 640×360, LOW):

- **Latarka bez widocznego efektu (naprawione — to był bug wejścia, nie mocy).** Bufor akcji
  konsumowany tylko w kroku fizyki 120 Hz z oknem 120 ms (`performance.now`): przy hitchach
  i <8 fps press KeyF/E przepadał przed konsumpcją. Fix: konsumpcja co klatkę renderu w
  `animate()` + okno 300 ms + moc 42→150. Weryfikacja look11: A(off) vs B(on) diff z fuzz 12%
  = 9596 px przy szumie bazowym 7029 px; wizualnie jaśniejszy pool na prawej ścianie/filarem.
- **Tapeta L0 (wygląd):** pasy co 32 px przy repeat 3 dawały efekt falistej tektury i moiré.
  Nowa tekstura: pasy co 64 px, romby motywu, smugi brudu od sufitu, ciemniejszy cokół (22%),
  repeat (2,1). Dywan: repeat 14→8, jaśniejsza baza, większe plamy — mniej szumu z dala.
- **Czytelność celu (gameplay):** bursztynowa listwa + PointLight nad drzwiami wyjścia
  (`addEndlessExitDoor`, wszystkie lokacje); HUD po usłyszeniu brzęku (<16 m) pokazuje
  `WYJŚCIE ~N M` zamiast ogólnego „GDZIEŚ DALEJ” (`_exitDist`).
- Bramka PASS (marsz delta=0, audyt czysty), regresje S 55/55, X 63/63. Dowód: `visual-audit/feel-l0-flash.png`.

## FEEL+WYGLĄD 2 (żywa lokacja: parking/pipes + orientacja L0)

- **Tekstury podłóg:** parking i pipes współdzieliły czystą kratę pool. Nowe generatory
  (`concreteSlabTex`): parking — płyty z fugami, plamy oleju, łuki opon, rysy; pipes —
  naloty rdzy, zacieki. Słupy parkingu: beton z ciemnym brudem u podstawy (`parkingPillarTex`).
- **Landmark orientacyjny L0:** ~32% chunków (deterministycznie z współrzędnych) dostaje skrzynkę
  z czerwoną diodą standby (`azLedMat` HDR → bloom) poza strefami spawn/wyjścia — punkt pamięciowy.
- **Audio orientacyjne:** panele migoczące zapisują pozycję (`wx/wz` we wszystkich 4 generatorach);
  brzęk świetlówek w L0 rośnie wykładniczo przy zbliżaniu do najbliższego migotka
  (`.015 + .055·exp(-d/7)`). Odległe, ciche zdarzenia otoczenia co 16–36 s (L0: stłumione uderzenie;
  parking: daleki metaliczny dźwięk) — pipes miało już swoje.
- Weryfikacja look12: parking/pipes geometrycznie i teksturalnie spójne, 0 błędów; bramka PASS
  (marsz delta=10), regresje E 5/5, O 33/33. Dowód: `visual-audit/feel2-parking-pipes.png`.

## BODYCAM 1 (kierunek realizmu: obiektyw + ziarno + grade + tekstury 1024)

Cel użytkownika: wygląd porównywalny do najbardziej realistycznych gier (Bodycam) — w warunkach
Three.js/web realizowane jako estetyka bodycam zamiast fotorealizmu UE:
- **Kompozytor:** dystorsja beczkowa (k=0.26, bodycam lens) w `huv` + aberracja chromatyczna
  radialna (0.014·r²) na próbce sceny; bloom/streak/DOF podążają za `huv`.
- **Ziarno filmu:** hash z `gl_FragCoord` + czas ścienny (`uHzT` odświeżany co klatkę renderu),
  siła 0.032 liniowo (silniejsza w cieniach po sRGB) — pierwsza kalibracja 0.06 była za mocna
  (śnieg analogowy), zweryfikowane kadrami look13 A/B.
- **Grade:** sat 1.07→0.94, kontrast 1.045→1.13, lift 0.009→0.004 (twardszy, ciemniejszy obraz;
  mean gate: gameplay .2606→.2383, parking .3174→.2916, pipes .2311→.1883 — w pasmach).
- **Tekstury 1024:** tapeta L0 (motyw skalowany ×2 = ta sama skala świata), dywan, podłogi
  parking/pipes (`concreteSlabTex` parametryzuje fugi od `w/2`), słupy 512.
- Bramka PASS (marsz delta=0), regresja R 56/56. Dowód: `visual-audit/bodycam-l0-parking.png`.

## AUDYT KLATKA PO KLATCE (reakcja na raport użytkownika: zniekształcenia / czarny ekran)

Pełny naturalny przebieg intro (24 kadry co ~10 s czasu ściennego, LOW 480×270) + spawny lokacji,
dwa pełne przebiegi + sonda segmentowa look16. Znalezione i naprawione defekty:

- **Ziarno na czerni** (śnieg analogowy w ciemnych kadrach): bramkowanie luminancją
  `0.12+0.88·smoothstep(0,.22,lum)` — czerń zostaje czysta.
- **Ujęcie 1 (mieszkanie): kamera przyklejona do poduszki patrzyła w gołą ścianę/sufit**, kołdra
  4 cm pod obiektywem zalewała kadr. Nowa reżyseria: otwarcie z boku łóżka (plan ogólny: okno
  z żaluzjami, szafka z zegarem 6:47, łóżko), blend .3–.7 do wzroku=głowa przy siadaniu,
  kołdra ku stopom + jaśniejsza, ekspozycja ujęcia 1.22, ambient .82.
- **Ujęcie 4 (szklane drzwi): kamera 6 m przed bohaterem wchodziła w zamkniętą szybę** (solidna
  zielona klatka) → 1.8 m przed bohaterem, drzwi otwierają się przed przejściem.
- **Ujęcie 2 początek:** kamera 3 m/.38 w dół → 2.2 m/−.15 (ciemny kadr przy łóżku).
- **Szyb/schody:** ambient rośnie w fazie upadku, podłoga intensywności świateł (pl1/pl2/pl3),
  mniejszy roll kamery (.5→.3), ujęcie 7: ambient .3 + mgła .055 (koniec „czarnego ekranu”;
  segment upadku celowo ciemny ~2–3 s, ale czytelny).
- **Lobby:** mgła .05→.032 (koniec „mleka”). Dywan mieszkania mniej czerwony po grade.
- Beczka 0.26→0.20 (mniej psychedeliczna na zbliżeniach intra).
- Kanoniczność harness2 bez zmian (640 meshy, 4535 klatek, te same granice — zmiany tylko
  w kamerach/światłach ujęć). Bramka PASS. Dowody: `visual-audit/audit-intro-{A,B,C}.png`.
- Znany artefakt środowiska: kadry marszowe parkingu w SwiftShaderze (~3 fps) smużą przez
  efekty temporalne — na prawdziwym GPU sprzętowym nie występuje (statyczne kadry bramki ostre).

## FULLSCREEN (przycisk ⛶ w prawym górnym rogu)

Stały przycisk `#fsBtn` (z-index 60, nad winietą/overlayami): klik = `document.documentElement.requestFullscreen()`
z `.catch` (gdy iframe/podgląd blokuje — etykieta informuje), ponowny klik lub ESC = wyjście; etykieta
synchronizowana przez `fullscreenchange`. Weryfikacja look17 w Chromium: enter/exit + zmiana etykiety, 0 błędów.

## BUGHUNT look18 (sweep runtime + suwak rozdzielczosci renderu)

Sweep Chromium po wszystkich trybach (L0 marsz/sprint/latarka/pauza/resize, spectator 7/8/9/0 + lot,
parking, pipes) znalazł 2 klasy błędów — naprawione:

- **Woda pool: błąd kompilacji fragmentu.** `addWaterShader` mutowała `vNormalUv` (nazwa sprzed
  r151; w r160 varying to `vNormalMapUv`, a WebGL2 i tak zabrania zapisu varyingów fragmentu).
  Naprawa: lokalna kopia chunka `normal_fragment_maps` r160 z perturbowanym `azNUv`.
  Objaw wcześniej: pool endless (spectator 8) z martwym shaderem wody.
- **`compileAsync` race (pageerror `isReady`)**: poller r160 wybuchał, gdy program znikał z cache
  (dispose chunków przy przełączaniu spectator) przed zakończeniem kompilacji. Naprawa: sync
  `renderer.compile` w `azPrecompileAll`/`azPrecompileObj` (hitch na generowaniu chunku zamiast
  crasha; fade maskuje przełączenia scen).
- Pełny sweep po naprawach: **0 błędów** we wszystkich segmentach; audyty chunków czyste.
- **Suwak rozdzielczości renderu** (menu, 50/75/100%): mnożnik `azResScale` na DRS w `azApplyDRS`,
  zapis localStorage, startowa aktywacja przycisku ze stanu. Bramka PASS.

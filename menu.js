// ============================================================
//  KATALOG DAŃ + MENU NA DZIŚ  (jedyny plik, który zmieniamy)
//
//  on: true   -> dziś jest, pokazujemy na stronie
//  catalogOnly: true -> dopisane z kasy, czekamy na potwierdzenie właścicielki (ma być na www / jaki opis); skill menu o to pyta, kasy nie rrusza
//  on: false  -> dania nie ma dziś; zostaje w katalogu (pamięć), ale NA STRONIE GO NIE MA
//  Nowe danie dopisujemy do odpowiedniej listy z on:true. Wróciło danie -> on:true.
//  Podgląd z wykreślonymi (jak w Canvie):  index.html?edit=1
//
//  Stan wyjściowy = kopia "strona www obiad i specjały" (Canva DAHFFcFii4M) z 01.12.2026.
// ============================================================
window.MENU = {
  date: { day: "Środa", date: "30.12.26" },

  // świąteczna ozdoba na obrazkach i EKRANIE - tylko gdy deco.date == date.date
  deco: { date: "23.12.26", text: "Wesołych Świąt!" },

  // ---------- TRYB 2: BRAK SKŁADNIKA DZIŚ ("nie ma kurczaka z grilla") ----------
  //  items = klucze z `skladniki` (na dole pliku). Działa TYLKO gdy date == date.date (jutro samo wraca).
  brakSkladnika: { date: "30.12.26", items: ["bitka", "makaron", "schabowy", "panierowany"] },

  // ---------- SPECJAŁY DNIA ----------  (noSides: true = "bez dodatków" w aplikacji Obiad do biura, np. naleśniki)
  specials: {
    // TYLKO CZWARTEK: temat dnia (czwartkowa podróż kulinarna) - widać tylko, gdy theme.date == date.date.
    // country + flag => zielona plakietka z flagą na obrazku specjałów i menu dla firm (flag: gb, it, fr, de, at, es, gr, in, cn, jp, pl, hu, mx).
    // Bez country: tylko żółty napis `text`. W inne dni ustaw inną datę (albo zostaw starą) - plakietka znika sama.
    theme: { date: "10.12.26", text: "czwartkowa podróż kulinarna: Śląsk", country: "Śląsk", flag: "sl" },
    // soupSeasonTop = data, w której zupa sezonowa idzie na samą górę listy zup
    soupSeasonTop: "15.12.26",
    soupsMeat: [
      { name: "zupa gulaszowa", price: "16,00", on: true },   // 30.12
      { name: "zupa ogórkowa", price: "16,00", on: true },   // 30.12
      { name: "barszcz ukraiński na wywarze drobiowym", price: "16,00", on: false },
      { name: "zupa cieciorkowa z białą kiełbasą", price: "16,00", on: false }
    ],
    soupsVeg: [
      { name: "krem z selera i sera", price: "16,00", on: true },   // 30.12
      { name: "krem cukiniowy", price: "16,00", on: false },   // 29.12, skończył się tego dnia
      { name: "krem paprykowy", price: "16,00", on: false },   // 28.12
      { name: "zupa grzybowa", price: "16,00", on: false },
      { name: "krem dyniowy z mlekiem kokosowym i nutą imbiru", price: "16,00", on: false },
      { name: "krem pomidorowy z mozzarellą i świeżą bazylią", price: "16,00", on: false }
    ],
    soupSeason: [
      { name: "rosół drobiowo-wołowy z lanymi kluseczkami i drobiowymi pulpecikami", price: "16,00", on: true }
    ],
    mainNote: "dodatki w cenie dania - wybierasz dowolnie",
    mainMeat: [
      { name: "pulpeciki wołowe w sosie własnym", price: "38,00 *", on: true },   // 30.12
      { name: "rolada schabowa z ogórkiem kiszonym i papryką", price: "37,00 *", on: true },   // 29.12
      { name: "stripsy z kurczaka", price: "37,00 *", on: true, note: "wersja dla dzieci - pół porcji 26,00" },   // 28.12
      { name: "pieczony schab w sosie pieczeniowym", price: "35,00", on: false },   // 28.12
      { name: "grillowany filet z kurczaka w sosie czosnkowo-serowym", price: "37,00 *", on: false },   // nowy 22.12.26
      { name: "spaghetti bolognese", price: "30,00", on: false, noSides: true, kasaBezWyboru: true },   // dodane 21.12 jako specjał (do wypełnienia menu)   // nowy 21.12.26
      { name: "nuggetsy z kurczaka z sosem jogurtowym", price: "37,00 *", on: false, note: "wersja dla dzieci - pół porcji 26,00" },
      { name: "chili con carne z jagnięciny", price: "34,00", on: false },
      { name: "shoarma drobiowa z ryżem i sałatką ze świeżych warzyw i sosem jogurtowym", price: "38,00", on: false, noSides: true, kasaBezWyboru: true },   // 21.12: shoarmy nie ma
      { name: "kotlety mielone z fileta z kurczaka", price: "37,00 *", on: false },
      { name: "żołądki z kurczaka w sosie koperkowym", price: "35,00", on: false },
      { name: "żołądki z kaczki", price: "35,00", on: false },
      { name: "potrawka z filetem z kurczaka z zieloną fasolą i marchewką", price: "35,00", on: false },
      { name: "schab pieczony z sosem grzybowym", price: "38,00 *", on: false },
      { name: "wątróbka z cebulką", price: "34,00", on: false }
    ],
    mainVeg: [
      { name: "steki z selera w chrupiącej panierce", price: "34,00", on: true },   // 30.12
      { name: "wegetariańskie kotlety ziemniaczane", price: "28,00", on: true },   // 29.12
      { name: "naleśniki ze szpinakiem i serem feta", price: "34,00", on: false, noSides: true, kasaBezWyboru: true },   // 29.12: nie w specjałach, są w stałym menu (ZIELONe)
      { name: "naleśniki ze szpinakiem, pieczarkami i serem feta", price: "34,00", on: false, noSides: true, kasaBezWyboru: true },   // 28.12
      { name: "krokiety z pieczarkami i kapustą", price: "34,00", on: false },   // 22.12
      { name: "krokiety ze szpinakiem i fetą", price: "34,00", on: false },   // 23.12: nie ma szpinaku
      { name: "placki z cukinii i ziemniaków", price: "34,00", on: false },
      { name: "makaron strozzapreti z wegetariańską kiełbaską i sosem serowym", price: "34,00", on: false, noSides: true, kasaBezWyboru: true }
    ],
    fish: [
      { name: "miruna parowana w sosie porowym", price: "42,00 **", on: false }
    ],
    // słodki specjał dnia (osobny nagłówek). short = krótka nazwa do kasy i Pyszne
    sweetTitle: "na słodko",
    sweet: [
      { name: "naleśniki z czekoladą", short: "naleśniki z czekoladą", price: "22,00", on: true, noSides: true, kasaBezWyboru: true },   // 21.12: trzy osobne naleśniki
      { name: "naleśniki z twarogiem", short: "naleśniki z twarogiem", price: "22,00", on: true, noSides: true, kasaBezWyboru: true },
      { name: "naleśniki z prażonym jabłkiem i masłem orzechowym", short: "naleśniki z prażonym jabłkiem", price: "24,00", on: true, noSides: true, kasaBezWyboru: true }
    ],
    footNote: "dania z gwiazdką – przy abonamencie dopłata 5 zł\ndania z dwiema gwiazdkami – przy abonamencie dopłata 10 zł"
  },

  halfPortion: "Możliwość zamawiania połowy porcji dania - 30% zniżki od ceny podstawowej",

  // ---------- POZOSTAŁE DANIA OBIADOWE (stałe) ----------
  lunch: {
    dictate: true,   // rano właścicielka wymienia dania obiadowe, które SĄ; czego nie powiedziała -> on:false (potwierdzamy w pytaniach)
    intro: "każde danie serwujemy z wybranymi dodatkami i surówkami - w cenie dania",
    items: [
      { name: "bitka w sosie",               price: "34,-", desc: "Bitki wieprzowe w sosie pieczeniowym", on: false },
      { name: "kotlety mielone z kurczaka",  price: "34,-", desc: "Soczyste kotlety mielone z fileta z kurczaka (2szt)", on: false, tylkoEkran: "21.12.26" },   // 21.12: mielone będą później, pytać po 13:00
      { name: "filet drobiowy grill",        price: "36,-", desc: "Filet drobiowy grillowany z sosem grzybowym lub szpinakiem", on: true },
      { name: "panierowany *",               price: "38,-", desc: "Pierś z kurczaka panierowana w bułce tartej", on: true },
      { name: "klopsiki drobiowo-cukiniowe", price: "36,-", desc: "Ze świeżo zmielonego fileta z kurczaka z dodatkiem tartej cukinii, polane delikatnym sosem koperkowym", on: true },
      { name: "gołąbki z sosem pomidorowym", price: "36,-", desc: "Farsz z mięsa z karkówki z ryżem (2szt) zawinięte w liście młodej kapusty", on: true },   // 21.12: będą później, pytać po 13:00
      { name: "schabowy *",                  price: "38,-", desc: "Schab wieprzowy panierowany, smażony na smalcu", on: true },
      { name: "wątróbka drobiowa",           price: "34,-", desc: "Z kurczaka, soczysta, smażona z cebulką i pieczarkami", on: false },
      // --- z kasy Dotykačka, nie ma na www (opis i cenę do potwierdzenia) ---
      { name: "lasagne",                     price: "32,-", desc: "", on: false, catalogOnly: true },
      { name: "gulasz węgierski",            price: "34,-", desc: "Z karkówki wieprzowej w sosie paprykowym", on: false },
      { name: "roladka z karkówki",          price: "35,-", desc: "Soczysta karkówka wieprzowa zwinięta w roladkę, w aromatycznym sosie pieczeniowym", on: false },
      { name: "BIG MIX",                     price: "50,-", desc: "Skomponuj swojego BIG MIXA z 3 mięs: 240 g mięsa, 240 g dodatków, 240 g surówki", on: false,   // JEST zawsze, do odwołania (02.12.26) - nie pytać
        ekran: "Skomponuj swojego BIG MIXA z 3 mięs: 240 g mięsa, 240 g dodatków, 240 g surówki",   // opis na www i EKRANIE (od 03.12.26)
        ekranDopisek: "Danie dla 2 osób" }   // za ceną, tylko EKRAN (11.12.26)
    ]
  },

  // ---------- DODATKI I SURÓWKI ----------
  extras: {
    banner: "dodatki do dań obiadowych już w cenie, wybierz takie jakie lubisz!",
    ekranExtra: { name: "grillowane warzywa", price: "5 zł", on: false },   // płatny dodatek, tylko EKRAN (02.12.2026)
    // STANDARD (decyzja 08.12.2026): std:true = włączone domyślnie. Każdego ranka on = std,
    // potem zmiany z dyktowania (tylko na ten dzień). pyszne = nazwa opcji na Pyszne, gdy jest inna.
    sides: [
      { name: "ziemniaki tłuczone", on: false, pyszne: "puree" },
      { name: "ziemniaczki z koperkiem", on: true, std: true },
      { name: "kopytka", on: false },                            // dodane 03.12.2026
      { name: "ryż biały", on: true, std: true },
      { name: "kasza bulgur", on: true, std: true },
      { name: "kasza gryczana niepalona", on: true, std: true, pyszne: "kasza gryczana nieprażona" },
      { name: "kasza kus kus", on: false, pyszne: "kasza kuskus" },
      { name: "kasza perłowa", on: false }
    ],
    salads: [
      { name: "buraczki z cebulką", on: true, std: true },
      { name: "mizeria", on: false, std: true },   // bezEkranu = dziś ukryte tylko na TV
      { name: "marchewka z jabłkiem i selerem", on: false, std: false },
      { name: "kapusta kiszona", on: true, std: true },          // w "surówka 2" opcja nazywa się "kapusta kiszone"
      { name: "ogórki kiszone", on: true, std: true },
      { name: "sałatka ze świeżych warzyw i winegret", on: false, std: true, pyszne: "sałatka z pekińskiej, lodowej i świeżymi warzywami z winegret" },
      { name: "biała kapusta z marchewką", on: true, std: true },
      { name: "surówka z czerwonej kapusty", on: false, std: false, pyszne: "czerwona kapusta" }
    ]
  },

  // ---------- SEKCJE (kolumna L = lewa, R = prawa) ----------
  sections: [
    { id: "salads", col: "L", title: "sałatki", items: [
      { name: "kurczak klasyk", price: "34,-", on: true,
        desc: "Delikatny grillowany kurczak na miksie świeżych sałat z chrupiącymi warzywami, podawany z sosem ziołowym i jogurtowo-ziołowym." },
      { name: "Fit Gyros", price: "34,-", on: true,
        desc: "Lekka i sycąca sałatka z grillowanym kurczakiem, do tego mix sałat, świeże warzywa, gorący ryż, lekki sos gyrosowy i winegret." },
      { name: "Hallo halloumi", price: "34,-", on: true,
        desc: "Wytrawno-słodka sałatka z serem halloumi w wersji sezonowej z owocami i warzywami. Do tego miksy sałat i dressing na bazie sosu z żurawiny." },
      { name: "Warzywa na gorąco", price: "34,-", on: true,
        desc: "W roli głównej pieczone warzywa: cukinia, papryka, marchewka, pieczarki skropione oliwą ziołową. Z kurczakiem 38,- *" }
    ]},
    { id: "wraps", col: "L", title: "wrapy", items: [   // dodane 07.12.2026
      { name: "grill kurczak", price: "32,-", on: true, desc: "Grillowany filet z kurczaka z warzywami z sosem ziołowo-jogurtowym." },
      { name: "słodkie halloumi", price: "32,-", on: true, desc: "Podsmażone halloumi, z warzywami, sosem żurawinowym i owocami granatu." },
      { name: "orientalny", price: "34,-", on: false, desc: "Chrupiący kurczak w panierce sezamowej z sosem mango-chilli z warzywami." },
      // 08.12.2026: szarpane domyślnie NIE MA (częściej go brak niż jest). on:true tylko, gdy ktoś napisze, że jest; następnego dnia znów on:false. Nie pytać.
      { name: "szarpane z pieca", price: "34,-", on: false, desc: "Pieczone aromatyczne mięso z karkówki z warzywami i sosem gyrosowym. Łagodny lub na ostro." }
    ]},
    { id: "sweet", col: "L", title: "na słodko", items: [
      { name: "naleśniki", price: "22,-", on: true,
        desc: "2 szt. naleśników zielonych z owocami i polewą do wyboru:",
        bullets: ["twarogiem", "czekoladą", "prażonym jabłkiem"] }
      // 01.12.2026: naleśników orzechowych i truskawkowych NIE MA i nie będzie (usunięte na stałe)
    ]},
    { id: "cakes", col: "L", title: "ciasta", ask: true, items: [   // ask: desery ZAWSZE pytamy rano
      { name: "mus chałwowy", price: "16,-", on: false },
      { name: "sernik z musem piernikowym", price: "18,-", on: false },
      { name: "sernik bezglutenowy", price: "18,-", on: false,
        desc: "Bez glutenu, bez cukru i pszenicy. Twaróg, jajka, mąka bezglutenowa, erytrytol, liofilizowane maliny" },
      { name: "mus truskawkowy z panna cottą", price: "12,-", on: false, desc: "Mus truskawkowy (90% truskawek) z panna cottą" },
      { name: "owsiane ciasteczko z suszonymi owocami", price: "10,-", on: false },
      { name: "CIASTko", price: "7,-", on: false, desc: "Kruche maślane ciastko z dodatkami" },
      { name: "makowiec japoński", price: "14,-", on: false },
      { name: "sernik z polewą czekoladową", price: "16,-", on: false },
      // --- z kasy (Na słodko), opisy do potwierdzenia ---
      { name: "ciasto marchewkowe", price: "20,-", on: false, catalogOnly: true, desc: "" },
      { name: "tiramisu", price: "10,-", on: false, catalogOnly: true, desc: "" },
      { name: "deser chia", price: "15,-", on: false, catalogOnly: true, desc: "" },
      { name: "TruskRozkosz", price: "15,-", on: false, catalogOnly: true, desc: "" },
      { name: "cynamonka", price: "10,-", on: false, catalogOnly: true, desc: "" }
    ]},

    { id: "pasta", col: "R", title: "makarony", mark: "**",
      foot: "** sałatka ze świeżych warzyw z sosem winegret + 5,00", items: [
      { name: "ZIELONY", price: "32,-", on: true, desc: "Makaron z sosem szpinakowym i grillowanym kurczakiem lub fetą." },
      { name: "beżowy", price: "32,-/ *36,00", on: true, desc: "Makaron z sosem śmietanowo-grzybowym, * opcja z grillowanym kurczakiem" },
      { name: "Spaghetti bolognese", price: "30,-", on: true,desc: "Z aromatycznym sosem pomidorowym i mielonym mięsem z karkówki, opruszony parmezanem" }
    ]},
    { id: "pierogi", col: "R", title: "pierogowo", ask: true, items: [   // ask: pierogi pytamy, jeśli nie podyktowane
      { name: "ruskie", price: "32,-", on: true,
        desc: "7 szt. pierogów naszego wyrobu z farszem ziemniaczano-serowym pół/pół, z okrasą z cebulki i łyżką kwaśnej śmietany." },
      { name: "z kapustą i pieczarkami", price: "32,-", on: true,
        desc: "7 szt. pierogów naszego wyrobu z kapustą i pieczarkami, z okrasą z cebulki." },
      { name: "Z mięsem", price: "34,-", on: false,
        desc: "7 szt. pierogów naszego wyrobu z farszem mięsnym (zapytaj obsługę), z okrasą z cebulki i łyżką kwaśnej śmietany." },
      { name: "SPECJALNE", price: "34,-/36,-", on: false, desc: "Zapytaj obsługę o specjalną ofertę dnia." },
      // --- z kasy (★ pierogi specjalne), opis do potwierdzenia ---
      { name: "★ z wołowiną", price: "37,-", on: false, catalogOnly: true, desc: "" },
      { name: "★ z kaczki",   price: "37,-", on: false, catalogOnly: true, desc: "" }
    ]},
    { id: "crepes", col: "R", title: "naleśniki wytrawne", items: [
      { name: "ZIELONe", price: "32,-", on: true,
        desc: "2 szt. naleśników zielonych ze szpinakiem smażonym, z grillowanym kurczakiem lub fetą, do tego sałatka ze świeżych warzyw z sosem winegret oraz jogurtowo-ziołowym" }
      // 01.12.2026: naleśniki "kolorowe" (z warzywami) usunięte na stałe - nie istnieją
    ]}
  ],

  // ---------- EKRAN: pasek po prawej (przesuwa się z dołu do góry) ----------
  //  Kolejność = kolejność na pasku. on:false -> karta znika. img z folderu img/.
  //  big: duży napis zamiast zdjęcia (np. -30%).  sałatki biorą się same z sekcji "sałatki".
  ekran: {
    head: "warto wiedzieć",
    ticker: [
      { id: "salads", tag: "sałatki", title: "Szukasz sałatki? Mamy!", img: "img/salatka.jpg", on: true },
      { tag: "dla dzieci", big: "-30%", title: "Dania dla dzieci 30% taniej", text: "Mały gość, pełny talerz, mniejsza cena.", color: "yellow", on: true },
      { tag: "abonament obiadowy", big: "10 = 300 zł", title: "10 obiadów za 300 zł", text: "Tylko 30 zł za obiad. Zapytaj przy kasie.", img: "img/bitka.jpg", on: true },
      { tag: "mniejszy głód?", big: "½", title: "Połowa porcji 30% taniej", text: "Każde danie obiadowe także w połowie porcji.", color: "green", on: true },
      { tag: "słoiki", title: "Obiad w słoiku na wynos", text: "Domowe dania bez konserwantów. Podgrzej i gotowe.", img: "img/sloiki.jpg", on: true },
      { tag: "na słodko", title: "Naleśniki na słodko", text: "Deser do obiadu albo do kawy.", img: "img/nalesniki.jpg", on: true }
    ]
  },

  // ---------- SKŁADNIKI: co znika, gdy czegoś zabraknie (tryb 2) ----------
  //  off    = dania z menu.js, które znikają całe (www, EKRAN, kasa na czarno, Brak, Pyszne)
  //  note   = dania, które zostają w innej wersji (dopisek w opisie na www/EKRAN)
  //  kasa   = dodatkowe pozycje w kasie na czarno (warianty, Dodatki do BIG MIXA)
  //  pyszne = pozycje na Pyszne do wyłączenia "Wróć jutro"
  //  obiad  = id dań w aplikacji Obiad do biura do Brak
  //  szukaj = słowa: specjały z tym w nazwie -> pytamy
  //  Panierowany i schabowy to OSOBNE mięso - nie należą do "kurczak grillowany".
  skladniki: {
    "makaron": {   // 30.12: cała sekcja makarony; naleśniki, pierogi, konjac i słoik "Makaron" nie ruszamy
      off:  ["ZIELONY", "beżowy", "Spaghetti bolognese", "spaghetti bolognese", "makaron strozzapreti z wegetariańską kiełbaską i sosem serowym"],
      kasa: ["Makaron Zielony", "Makaron w sosie grzybowym z Kurczakiem", "Makaron w sosie grzybowym Vege", "Spaghetti Bolognese"],
      pyszne: ["Makaron ze szpinakiem i kurczakiem", "Makaron ze szpinakiem i fetą", "Makaron w sosie grzybowym i grillowanym kurczakiem", "Makaron w sosie grzybowym wege", "Spaghetti bolognese"],
      obiad: ["zielony", "bezowy", "bolognese", "fx-bolognese", "fx-zielony-kurczak", "fx-zielony-feta", "fx-bezowy", "fx-bezowy-kurczak", "gym-makaron-szpinak"],
      szukaj: "makaron"
    },
    "kurczak grillowany": {
      off:  ["filet drobiowy grill", "kurczak klasyk", "Fit Gyros", "grill kurczak"],
      note: { "ZIELONY": "Dziś tylko z fetą.", "beżowy": "Dziś bez kurczaka.", "ZIELONe": "Dziś tylko z fetą.", "Warzywa na gorąco": "Dziś bez wersji z kurczakiem." },
      kasa: ["Filet drobiowy grill", "Sałatka kurczak", "Fit gyros", "Makaron w sosie grzybowym z Kurczakiem", "Warzywa na gorąco z kurczakiem *",
             "Filet grill z sosem grzybowym", "Filet grill ze szpinakiem", "Wrap grill kurczak"],
      pyszne: ["Filet drobiowy grillowany z sosem grzybowym", "Filet drobiowy grillowany ze szpinakiem", "Sałatka z kurczakiem", "Fit gyros z kurczakiem",
               "Makaron ze szpinakiem i kurczakiem", "Makaron w sosie grzybowym i grillowanym kurczakiem", "Naleśniki ze szpinakiem i kurczakiem",
               "Warzywa na gorąco z kurczakiem", "Wrap grill kurczak"],
      obiad: ["filet-grill", "kurczak-klasyk", "fit-gyros", "fx-klasyk", "fx-gyros", "fx-nal-kurczak", "fx-zielony-kurczak", "fx-bezowy-kurczak", "fx-wrap-kurczak", "fx-ciepla-kurczak"],
      szukaj: "grill"
    },
    "sałatka winegret": {
      off:  ["kurczak klasyk", "Fit Gyros", "Hallo halloumi", "ZIELONe"],
      kasa: ["Sałatka kurczak", "Fit gyros", "Sałatka Hallo halloumi", "Naleśniki ze szpinakiem (2szt.) (+sałatka)"],
      pyszne: ["Sałatka z kurczakiem", "Fit gyros z kurczakiem", "Hallo halloumi", "Naleśniki ze szpinakiem i kurczakiem", "Naleśniki ze szpinakiem i Fetą"],
      obiad: ["kurczak-klasyk", "fit-gyros", "halloumi", "nal-zielone", "fx-klasyk", "fx-halloumi", "fx-gyros", "fx-nal-kurczak", "fx-nal-feta"],
      szukaj: "winegret"
    },
    "bitka": {
      off:  ["bitka w sosie"],
      kasa: ["Bitka w sosie", "Bitka z karkówki"],   // "Bitka z karkówki" = Dodatki do BIG MIXA; słoik "Bitka" nie ruszamy
      pyszne: ["Bitka z karkówki w sosie pieczeniowym"],
      obiad: ["bitka"],
      szukaj: "bitk"
    },
    "panierowany": {
      off:  ["panierowany *"],
      kasa: ["Panierowany filet z kurczaka *"],
      pyszne: ["Filet drobiowy panierowany"],
      obiad: ["panierowany"],
      szukaj: "panierow"
    },
    "schabowy": {
      off:  ["schabowy *"],
      kasa: ["Schabowy *"],
      pyszne: ["Schabowy panierowany"],
      obiad: ["schabowy"],
      szukaj: "schab"
    },
    "szpinak": {
      off:  ["ZIELONY", "ZIELONe"],
      zamien: { "filet drobiowy grill": [" lub szpinakiem", ""] },
      kasa: ["Filet grill ze szpinakiem", "Naleśniki ze szpinakiem (2szt.) (+sałatka)", "Szpinak"],
      pyszne: ["Filet drobiowy grillowany ze szpinakiem", "Makaron ze szpinakiem i kurczakiem", "Makaron ze szpinakiem i fetą",
               "Naleśniki ze szpinakiem i kurczakiem", "Naleśniki ze szpinakiem i Fetą"],
      obiad: ["zielony", "nal-zielone", "fx-zielony-kurczak", "fx-zielony-feta", "fx-nal-kurczak", "fx-nal-feta", "gym-makaron-szpinak"],
      szukaj: "szpinak"
    },
    "wątróbka": {
      off:  ["wątróbka drobiowa"],
      kasa: ["Wątróbka", "Wątróbka z jabłkiem"],   // "Wątróbka" = Dodatki do BIG MIXA
      pyszne: ["Wątróbka z cebulką", "Wątróbka drobiowa z jabłkiem"],
      szukaj: "wątrób"
    }
  },

  // ---------- SŁOIKI (tekst) ----------
  jars: {
    title: "słoiki",
    sub: "nasze dania zapasteryzowane",
    html: "Domowy smak zamknięty w słoiku.<br>Naturalne składniki, bez konserwantów, zapasteryzowane tuż po przygotowaniu, aby zachować świeżość i aromat.<br>To właśnie takie dania serwujemy na co dzień w naszym <b>Bistro Talerzyki i Słoiki.</b><br>Podgrzej i podaj z ulubionymi dodatkami.<br>Szybki i wartościowy posiłek, kiedy tylko masz ochotę."
  }
};

// Tryb 2: zastosuj brak składnika na dziś (nie ruszaj - dane wyżej).
(function (M) {
  const b = M.brakSkladnika;
  if (!b || !b.items || !b.items.length || b.date !== M.date.date) return;
  const all = [...M.lunch.items, ...M.sections.flatMap(s => s.items), ...Object.values(M.specials).filter(Array.isArray).flat()];
  for (const k of b.items) {
    const s = (M.skladniki || {})[k]; if (!s) continue;
    for (const d of all) {
      if ((s.off || []).includes(d.name) && d.on !== false) { d.on = false; d.outBy = k; }
      const z = (s.zamien || {})[d.name];   // [co, na co] w opisie
      if (z && d.on !== false) { d.desc = (d.desc || '').replace(z[0], z[1]); if (d.ekran) d.ekran = d.ekran.replace(z[0], z[1]); }
      const n = (s.note || {})[d.name];
      if (n && d.on !== false) { d.desc = (d.desc ? d.desc + ' ' : '') + n; if (d.ekran) d.ekran += ' ' + n; }
    }
  }
})(window.MENU);

// Bez surówki "sałatka ze świeżych warzyw" znika też dopisek "** sałatka + 5,00" przy makaronach (29.12.2026). Wraca sam, gdy on:true.
(function (M) {
  const s = M.extras.salads.find(x => x.name === "sałatka ze świeżych warzyw i winegret"), p = M.sections.find(x => x.id === "pasta");
  if (s && s.on === false && p) { p.foot = ""; p.mark = ""; }
  // brak wszystkich sałatek = chowamy też kartę "Szukasz sałatki? Mamy!" na EKRANIE
  const l = M.sections.find(x => x.id === "salads"), t = M.ekran.ticker.find(x => x.id === "salads");
  if (l && t && !l.items.some(x => x.on !== false)) t.on = false;
})(window.MENU);

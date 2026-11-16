import type { Faq } from "@/components/sections/FaqList";

export type CityPage = {
  service: string;
  city: string;
  title: string;
  description: string;
  lead: string;
  local: string[];
  faq: Faq[];
};

export const cityPages: Record<string, CityPage> = {
  "klimatyzacja-swidnica": {
    service: "klimatyzacja",
    city: "Świdnica",
    title: "Klimatyzacja Świdnica – montaż i serwis | Klimax",
    description:
      "Montaż i przeglądy klimatyzacji w Świdnicy: domy, mieszkania w blokach i kamienice. Certyfikat F-Gaz, 25 lat doświadczenia. Dojazd ze Świebodzic, do 10 km.",
    lead: "Montujemy klimatyzację i robimy jej przeglądy w Świdnicy. To nasza najbliższa strefa dojazdu: do 10 km od siedziby w Świebodzicach.",
    local: [
      "W blokach, na przykład na Osiedlu Młodych i Zawiszowie, jednostka zewnętrzna trafia zwykle na balkon albo elewację. To część wspólna budynku, więc przed montażem potrzebna jest zgoda spółdzielni lub wspólnoty.",
      "W kamienicach w zabytkowym centrum Świdnicy trzeba sprawdzić jeszcze jedno: czy budynek jest objęty ochroną konserwatorską. Jeśli tak, urządzenie na elewacji może wymagać także zgody konserwatora zabytków.",
      "Wiele bloków w Świdnicy ogrzewa miejska sieć ciepłownicza, więc klimatyzator służy tu głównie do chłodzenia. Najmocniej nagrzewają się mieszkania na ostatnich piętrach oraz te z oknami na południe i zachód.",
      "W domach jednorodzinnych, na przykład w Kraszowicach, sprawdza się multisplit: jedna jednostka zewnętrzna obsługuje kilka pokoi, więc na elewacji jest mniej urządzeń.",
      "Poza Świdnicą dojeżdżamy do okolicznych wsi: Witoszowa, Pszenna, Słotwiny, Komorowa, Bystrzycy Górnej i Burkatowa.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Świdnicy?",
        answer:
          "Tak. Świdnica leży w naszej najbliższej strefie dojazdu, do 10 km od siedziby w Świebodzicach. Dojeżdżamy też do okolicznych miejscowości, między innymi do Jaworzyny Śląskiej, Żarowa i Marcinowic.",
      },
      {
        question: "Kamienica w centrum Świdnicy: jakie zgody są potrzebne?",
        answer:
          "Zawsze zgoda wspólnoty, bo elewacja to część wspólna. Jeśli budynek jest wpisany do rejestru zabytków, umieszczenie na nim urządzenia technicznego, czyli także jednostki zewnętrznej klimatyzatora, wymaga dodatkowo pozwolenia wojewódzkiego konserwatora zabytków. Zgody warto załatwić przed zakupem urządzenia.",
      },
      {
        question: "Blok w Świdnicy: gdzie zamontować jednostkę zewnętrzną?",
        answer:
          "Najczęściej na balkonie albo na elewacji przy balkonie, zgodnie z tym, na co pozwala spółdzielnia lub wspólnota. Trzeba też zaplanować odprowadzenie skroplin, żeby woda nie kapała na balkon sąsiada.",
      },
      {
        question: "Mieszkanie na ostatnim piętrze bloku: jaka moc klimatyzatora?",
        answer:
          "Pod dachem przelicznik 0,1 kW na 1 m² zwykle nie wystarcza, bo strop nagrzewa się od słońca. Moc dobiera się z zapasem, zależnie od ocieplenia stropodachu i strony świata, na którą wychodzą okna.",
      },
      {
        question: "Dom w Świdnicy: jeden klimatyzator czy kilka?",
        answer:
          "Jeden klimatyzator dobrze chłodzi pomieszczenie, w którym wisi, a sąsiednie tylko częściowo i przy otwartych drzwiach. Jeśli chłodzony ma być salon na parterze i sypialnie na piętrze, potrzebne są osobne jednostki wewnętrzne: kilka splitów albo multisplit z jedną jednostką zewnętrzną.",
      },
    ],
  },
  "klimatyzacja-walbrzych": {
    service: "klimatyzacja",
    city: "Wałbrzych",
    title: "Klimatyzacja Wałbrzych – montaż i serwis | Klimax",
    description:
      "Montaż i przeglądy klimatyzacji w Wałbrzychu: Podzamcze, Piaskowa Góra, Szczawienko, Śródmieście i pozostałe dzielnice. Certyfikat F-Gaz, dojazd ze Świebodzic.",
    lead: "Montujemy klimatyzację i robimy jej przeglądy w Wałbrzychu. Miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach, a najbliżej mamy do Szczawienka, Podzamcza i Piaskowej Góry.",
    local: [
      "Na Podzamczu i Piaskowej Górze dominują bloki. Jednostka zewnętrzna trafia tam zwykle na balkon lub loggię, a przed montażem potrzebna jest zgoda spółdzielni albo wspólnoty.",
      "W kamienicach w Śródmieściu, na Białym Kamieniu i Nowym Mieście mieszkania są wysokie, często ponad 3 m. Powietrza do schłodzenia jest więcej, więc moc dobieramy do kubatury, a nie tylko do metrażu.",
      "W Lubiechowie, Kozicach, Konradowie i Poniatowie przeważają domy jednorodzinne. Jednostkę zewnętrzną zwykle da się tam postawić na gruncie albo zawiesić na ścianie od ogrodu, a trasę instalacji poprowadzić krótko.",
      "W wielu wałbrzyskich kamienicach mieszkania nadal ogrzewa się piecami. Klimatyzator z funkcją grzania pozwala rzadziej w nich palić wiosną i jesienią.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Wałbrzycha?",
        answer:
          "Tak, do wszystkich dzielnic. Wałbrzych leży w strefie 10–20 km od siedziby w Świebodzicach. Dojeżdżamy też do Szczawna-Zdroju, Boguszowa-Gorc i Jedliny-Zdroju.",
      },
      {
        question: "Mieszkanie w kamienicy ma ponad 3 m wysokości. Jaka moc?",
        answer:
          "Przelicznik 0,1 kW na 1 m² dotyczy pomieszczeń o wysokości 2,5–2,7 m. W wyższym mieszkaniu moc trzeba zwiększyć mniej więcej proporcjonalnie do wysokości: pokój 25 m² o wysokości 3,3 m potrzebuje około 3,2 kW zamiast 2,5 kW.",
      },
      {
        question: "Czy klimatyzator dogrzeje mieszkanie w kamienicy?",
        answer:
          "Wiosną i jesienią tak. W nieocieplonej kamienicy zimą sam klimatyzator zwykle nie wystarczy jako jedyne źródło ciepła, ale dobrze sprawdza się jako dogrzewanie.",
      },
      {
        question: "Blok na Podzamczu lub Piaskowej Górze: kto wydaje zgodę na montaż?",
        answer:
          "Zarządca budynku, czyli spółdzielnia mieszkaniowa albo wspólnota. Zwykle składa się pisemny wniosek z opisem miejsca montażu i sposobu odprowadzenia skroplin. Każdy zarządca ma własne zasady, więc warto o nie zapytać przed zakupem urządzenia.",
      },
      {
        question: "Czy klimatyzację da się zamontować w mieszkaniu bez balkonu?",
        answer:
          "Tak. Jednostkę zewnętrzną mocuje się wtedy na wspornikach na elewacji, o ile zgodzi się na to zarządca budynku. W kamienicach lepszym miejscem jest zwykle ściana od podwórza niż od ulicy.",
      },
    ],
  },
  "klimatyzacja-szczawno-zdroj": {
    service: "klimatyzacja",
    city: "Szczawno-Zdrój",
    title: "Klimatyzacja Szczawno-Zdrój – montaż i serwis | Klimax",
    description:
      "Montaż i przeglądy klimatyzacji w Szczawnie-Zdroju: domy, mieszkania i apartamenty. Certyfikat F-Gaz, 25 lat doświadczenia. Dojazd ze Świebodzic, do 10 km.",
    lead: "Montujemy klimatyzację i robimy jej przeglądy w Szczawnie-Zdroju. Uzdrowisko leży w naszej najbliższej strefie dojazdu, do 10 km od siedziby w Świebodzicach.",
    local: [
      "Szczawno-Zdrój to uzdrowisko z zabytkową zabudową: wille, pensjonaty i kamienice. Jeśli budynek jest wpisany do rejestru zabytków albo stoi na obszarze objętym ochroną konserwatorską, jednostka zewnętrzna na elewacji może wymagać zgody konserwatora zabytków.",
      "W takich budynkach jednostkę zewnętrzną najlepiej umieścić w mało widocznym miejscu: od podwórza, na gruncie albo na dachu. W uzdrowisku liczy się też cisza, dlatego zwracamy uwagę na głośność urządzenia i jego odległość od okien sąsiadów.",
      "Szczawno-Zdrój od 1815 roku był organizowanym uzdrowiskiem, a promenada z lipami i park zdrojowy na brzegach Szczawnika powstały od razu. Wille i pensjonaty z czasów rozkwitu uzdrowiska, czyli z końca XIX i początku XX wieku, mają wysokie sufity i duże przeszklenia.",
      "Przy ulicy Kasztanowej stoi osiedle, które materiały konserwatorskie opisują jako część architektonicznego obrazu Szczawna-Zdroju. Jeśli budynek z tej okolicy jest w ewidencji zabytków, jednostkę zewnętrzną uzgadniamy z konserwatorem, zanim zamówimy urządzenie.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Szczawna-Zdroju?",
        answer:
          "Tak. Szczawno-Zdrój leży w naszej najbliższej strefie dojazdu, do 10 km od siedziby w Świebodzicach. W sąsiedztwie leżą wałbrzyskie dzielnice Szczawienko, Piaskowa Góra i Biały Kamień, do których także dojeżdżamy.",
      },
      {
        question: "Apartament na wynajem lub kilka pokoi: jaka klimatyzacja?",
        answer:
          "Przy kilku pokojach wygodny jest multisplit: do jednej jednostki zewnętrznej podłącza się kilka wewnętrznych. Każdy pokój ma własny pilot i własną temperaturę, a na budynku wisi tylko jedno urządzenie.",
      },
      {
        question: "Budynek przy ulicy Kasztanowej w Szczawnie-Zdroju: czy klimatyzacja wymaga zgody?",
        answer:
          "Ta zabudowa jest opisywana w materiałach konserwatorskich, więc zanim zamówisz urządzenie, sprawdź w urzędzie miasta, czy budynek jest w rejestrze lub ewidencji zabytków. Jeśli tak, jednostkę zewnętrzną trzeba uzgodnić z konserwatorem, a najmniej problemów sprawia montaż od podwórza.",
      },
      {
        question: "Willa z końca XIX wieku w Szczawnie-Zdroju: jak dobrać moc klimatyzatora?",
        answer:
          "Grube mury i wysokie sufity sprawiają, że pomieszczenia są większe, niż wskazuje metraż. Moc liczymy z kubatury i strony świata, na którą wychodzą okna. Przy przeszkleniu na południe lub zachód dokładamy zapas mocy.",
      },
    ],
  },
  "klimatyzacja-jaworzyna-slaska": {
    service: "klimatyzacja",
    city: "Jaworzyna Śląska",
    title: "Klimatyzacja Jaworzyna Śląska – montaż i serwis | Klimax",
    description:
      "Montaż i przeglądy klimatyzacji w Jaworzynie Śląskiej i okolicznych wsiach. Certyfikat F-Gaz, 25 lat doświadczenia. Dojazd ze Świebodzic, 10–20 km.",
    lead: "Montujemy klimatyzację i robimy jej przeglądy w Jaworzynie Śląskiej i okolicznych wsiach. Miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach.",
    local: [
      "W Jaworzynie Śląskiej są zarówno domy jednorodzinne, jak i starsze budynki wielorodzinne oraz bloki. W domu miejsce na jednostkę zewnętrzną wybiera właściciel. W budynku wielorodzinnym potrzebna jest zgoda wspólnoty lub zarządcy.",
      "Dojeżdżamy też do wsi gminy: Bolesławice, Milikowice, Nowice, Pastuchów, Piotrowice Świdnickie, Stary Jaworów i Czechy.",
      "W gminie Jaworzyna Śląska mieszka około 10 tysięcy osób, a prawie połowa z nich na wsi. Klimatyzację montujemy zarówno w mieście, jak i w domach jednorodzinnych na wsi.",
      "Na osiedlu Oliwka stoją domy szeregowe z garażami, więc przy każdej jednostce zewnętrznej ustalamy miejsce z sąsiadem. Hałas i odpływ skroplin dotyczą także jego okna i działki.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Jaworzyny Śląskiej?",
        answer:
          "Tak. Jaworzyna Śląska leży w strefie 10–20 km od siedziby w Świebodzicach, po drodze do Żarowa i niedaleko Świdnicy.",
      },
      {
        question: "Klimatyzacja w domu: czy potrzebne jest pozwolenie?",
        answer:
          "Zwykły klimatyzator split na domu jednorodzinnym zwykle nie wymaga pozwolenia na budowę ani zgłoszenia. Wyjątkiem są budynki wpisane do rejestru zabytków i położone na obszarze objętym ochroną konserwatorską.",
      },
      {
        question: "Dom szeregowy na osiedlu Oliwka: gdzie postawić jednostkę zewnętrzną?",
        answer:
          "Przy domach szeregowych jednostka zewnętrzna często wypada blisko granicy działki, bo obok jest drugi dom. Ustawienie ustalamy przed montażem tak, żeby hałas i skropliny nie szły w stronę sąsiada. Jeśli osiedle ma regulamin elewacji, trzeba też sprawdzić, czy wymaga uzgodnienia ze wspólnotą.",
      },
    ],
  },
  "klimatyzacja-strzegom": {
    service: "klimatyzacja",
    city: "Strzegom",
    title: "Klimatyzacja Strzegom – montaż i serwis | Klimax",
    description:
      "Montaż i przeglądy klimatyzacji w Strzegomiu i okolicy: domy, bloki i kamienice. Certyfikat F-Gaz, 25 lat doświadczenia. Dojazd ze Świebodzic, 10–20 km.",
    lead: "Montujemy klimatyzację i robimy jej przeglądy w Strzegomiu. Miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach.",
    local: [
      "W blokach w Strzegomiu jednostka zewnętrzna trafia zwykle na balkon, a zgodę wydaje spółdzielnia albo wspólnota. W kamienicach w centrum, w pobliżu Rynku, warto dodatkowo sprawdzić, czy budynek jest objęty ochroną konserwatorską.",
      "Dojeżdżamy też do wsi gminy Strzegom: Goczałków, Jaroszów, Kostrza, Morawa, Olszany, Stanowice i Żółkiewka.",
      "W centrum Strzegomia, przy Rynku, stoją bloki z wielkiej płyty, a w starszej zabudowie kamienice czynszowe z XIX wieku. W blokach jednostkę zewnętrzną uzgadniamy ze spółdzielnią albo wspólnotą, a w kamienicach dodatkowo sprawdzamy wpis do rejestru zabytków.",
      "W Strzegomiu średniowieczne mury obronne są zabytkiem, a przy Starym Mieście i w Grabinie przeprowadzono zagospodarowanie przestrzeni publicznej z funduszy unijnych. Jeśli budynek stoi w tej części miasta, pytamy w urzędzie, czy obowiązuje go ochrona konserwatorska.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Strzegomia?",
        answer:
          "Tak. Strzegom leży w strefie 10–20 km od siedziby w Świebodzicach. Po drodze mamy też Dobromierz i okoliczne wsie.",
      },
      {
        question: "Czy klimatyzator osusza powietrze?",
        answer:
          "Tak. Podczas chłodzenia para wodna skrapla się na zimnym wymienniku i spływa jako skropliny. Większość klimatyzatorów ma też osobny tryb osuszania, przydatny w parne dni.",
      },
      {
        question: "Kamienica czynszowa w centrum Strzegomia: gdzie postawić jednostkę zewnętrzną?",
        answer:
          "Najmniej problemów sprawia montaż od podwórza, z dala od elewacji frontowej. Zanim zamówisz urządzenie, sprawdź w urzędzie miasta, czy budynek jest w rejestrze zabytków, bo wtedy każda zmiana elewacji wymaga zgody konserwatora.",
      },
      {
        question: "Blok z wielkiej płyty przy Rynku w Strzegomiu: kto decyduje o miejscu jednostki?",
        answer:
          "Zgodę wydaje spółdzielnia albo wspólnota i to ona ustala miejsce na elewacji. Zapytaj o to przed zakupem, bo elewacja bloku jest częścią wspólną budynku.",
      },
    ],
  },
  "klimatyzacja-zarow": {
    service: "klimatyzacja",
    city: "Żarów",
    title: "Klimatyzacja Żarów – montaż i serwis | Klimax",
    description:
      "Montaż i przeglądy klimatyzacji w Żarowie i okolicznych wsiach: domy i mieszkania. Certyfikat F-Gaz, 25 lat doświadczenia. Dojazd ze Świebodzic, 10–20 km.",
    lead: "Montujemy klimatyzację i robimy jej przeglądy w Żarowie. Miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach.",
    local: [
      "W Żarowie montujemy klimatyzację w domach jednorodzinnych i w mieszkaniach. W budynku wielorodzinnym przed montażem potrzebna jest zgoda wspólnoty lub spółdzielni. W domu wystarczy wybrać miejsce na jednostkę zewnętrzną: najlepiej zacienione i z dala od okien sypialni.",
      "Dojeżdżamy też do wsi gminy Żarów: Bożanów, Imbramowice, Kalno, Łażany, Mrowiny, Pyszczyn i Wierzbna.",
      "Gmina Żarów ma około 12 tysięcy mieszkańców na 88 km² i 17 wsi. W samym Żarowie działają zakłady Electrolux i Bridgestone.",
      "W Mrowinach i Pyszczynie, wsiach gminy Żarów, sprawdzamy przed montażem, czy działka ma miejsce na jednostkę zewnętrzną od strony ogrodu.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Żarowa?",
        answer:
          "Tak. Żarów leży w strefie 10–20 km od siedziby w Świebodzicach. Jedziemy przez Jaworzynę Śląską, do której także dojeżdżamy.",
      },
      {
        question: "Kiedy najlepiej zamówić montaż klimatyzacji?",
        answer:
          "Wiosną albo jesienią. W czasie upałów chętnych jest najwięcej i na termin czeka się dłużej.",
      },
      {
        question: "Czy dojeżdżacie do Mrowin lub Pyszczyna?",
        answer:
          "Tak, do wszystkich wsi gminy Żarów: Bożanów, Imbramowice, Kalno, Łażany, Mrowiny, Pyszczyn i Wierzbna. W domu z działką jednostka zewnętrzna może stać na gruncie, na wsporniku przy ścianie od ogrodu.",
      },
      {
        question: "Żarów: czy jednostkę zewnętrzną można postawić przy granicy działki?",
        answer:
          "Tak, ale przepisy o hałasie odnoszą się do granicy działki, więc ustawienie planujemy tak, żeby dźwięk nie szedł w stronę okien sąsiada. Warto uzgodnić to z sąsiadem przed montażem.",
      },
    ],
  },
  "pompy-ciepla-swidnica": {
    service: "pompy-ciepla",
    city: "Świdnica",
    title: "Pompy ciepła Świdnica – montaż i serwis | Klimax",
    description:
      "Dobór, montaż i serwis pomp ciepła w Świdnicy i okolicy. Certyfikowany instalator, uprawnienia F-Gaz i SEP, 25 lat doświadczenia. Dojazd ze Świebodzic, do 10 km.",
    lead: "Dobieramy, montujemy i serwisujemy pompy ciepła w Świdnicy i okolicznych miejscowościach. To nasza najbliższa strefa dojazdu: do 10 km od siedziby w Świebodzicach.",
    local: [
      "Świdnica leży na Równinie Świdnickiej, niżej niż Wałbrzych, i zimy są tu łagodniejsze. To dobre warunki dla powietrznej pompy ciepła: im cieplej na zewnątrz, tym mniej prądu zużywa.",
      "Pompę montujemy w nowych domach i przy wymianie starego kotła. W całym województwie dolnośląskim obowiązuje uchwała antysmogowa, która etapami wycofuje najstarsze kotły na węgiel i drewno.",
      "Dojeżdżamy do domów w samej Świdnicy, między innymi w Kraszowicach, oraz w okolicznych wsiach: Witoszowie, Pszennie, Słotwinie, Komorowie, Bystrzycy Górnej i Burkatowie.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Świdnicy z montażem i serwisem?",
        answer:
          "Tak. Świdnica leży w naszej najbliższej strefie dojazdu, do 10 km od siedziby w Świebodzicach. Montujemy i serwisujemy pompy także w okolicznych miejscowościach, między innymi w Jaworzynie Śląskiej, Żarowie i Marcinowicach.",
      },
      {
        question: "Starszy dom z grzejnikami: czy pompa ciepła ma sens?",
        answer:
          "Ma, ale trzeba to policzyć. Grzejniki potrzebują wody o temperaturze 45–55°C, a im wyższa temperatura zasilania, tym więcej prądu zużywa pompa. Pomaga ocieplenie domu i większe grzejniki, które oddają tyle samo ciepła przy niższej temperaturze wody.",
      },
      {
        question: "Do kiedy trzeba wymienić stary kocioł w Świdnicy?",
        answer:
          "Uchwała antysmogowa dla województwa dolnośląskiego od 1 lipca 2024 r. zakazuje używania kotłów pozaklasowych, czyli tak zwanych kopciuchów. Od 1 lipca 2028 r. zakaz obejmie także kotły klasy 3 i 4. Klasę kotła podaje tabliczka znamionowa i dokumentacja urządzenia.",
      },
      {
        question: "Nowy dom pod Świdnicą: kiedy zaplanować pompę ciepła?",
        answer:
          "Najlepiej na etapie projektu albo stanu surowego. Wtedy można od razu przewidzieć ogrzewanie podłogowe, miejsce na zasobnik ciepłej wody i jednostkę zewnętrzną oraz zasilanie elektryczne.",
      },
    ],
  },
  "pompy-ciepla-walbrzych": {
    service: "pompy-ciepla",
    city: "Wałbrzych",
    title: "Pompy ciepła Wałbrzych – montaż i serwis | Klimax",
    description:
      "Dobór, montaż i serwis pomp ciepła w Wałbrzychu. Moc dobierana do budynku i górskiego klimatu. Uprawnienia F-Gaz i SEP, 25 lat doświadczenia. Dojazd ze Świebodzic.",
    lead: "Dobieramy, montujemy i serwisujemy pompy ciepła w Wałbrzychu. Miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach.",
    local: [
      "Wałbrzych leży w Górach Wałbrzyskich, wyżej niż Świebodzice i Świdnica, więc zimy są tu chłodniejsze. Dlatego moc pompy dobieramy do konkretnego budynku i jego położenia.",
      "W starszych domach z grzejnikami pompa pracuje na wyższej temperaturze wody i zużywa więcej prądu, dlatego przed doborem sprawdzamy ocieplenie i instalację grzewczą.",
      "Domy jednorodzinne w Wałbrzychu stoją między innymi w Lubiechowie, Kozicach, Konradowie, Poniatowie i na Szczawienku. Dojeżdżamy do wszystkich dzielnic, także tych położonych wyżej: Podgórza, Sobięcina, Rusinowej i Glinika.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Wałbrzycha z montażem i serwisem?",
        answer:
          "Tak, do wszystkich dzielnic. Wałbrzych leży w strefie 10–20 km od siedziby w Świebodzicach. Dojeżdżamy też do Szczawna-Zdroju, Boguszowa-Gorc i Jedliny-Zdroju.",
      },
      {
        question: "Czy pompa ciepła poradzi sobie z wałbrzyską zimą?",
        answer:
          "Tak. Powietrzne pompy ciepła grzeją także przy kilkunastu stopniach mrozu, ale im zimniej na zewnątrz, tym niższa sprawność. W wyżej położonych dzielnicach ma to większe znaczenie, dlatego liczy się dobór mocy do budynku, a nie sam metraż.",
      },
      {
        question: "Czy na mrozy potrzebna jest grzałka?",
        answer:
          "Większość powietrznych pomp ciepła ma wbudowaną grzałkę elektryczną, która włącza się w największe mrozy jako wsparcie. Przy dobrze dobranej mocy pracuje tylko przez niewielką część sezonu.",
      },
      {
        question: "Stary kocioł na węgiel w Wałbrzychu: jak długo można go używać?",
        answer:
          "Kotłów pozaklasowych, czyli bez klasy według normy PN-EN 303-5, nie wolno na Dolnym Śląsku używać od 1 lipca 2024 r. Kotły klasy 3 i 4 można eksploatować do 30 czerwca 2028 r. Tak stanowi uchwała antysmogowa sejmiku województwa.",
      },
    ],
  },
  "pompy-ciepla-szczawno-zdroj": {
    service: "pompy-ciepla",
    city: "Szczawno-Zdrój",
    title: "Pompy ciepła Szczawno-Zdrój – montaż i serwis | Klimax",
    description:
      "Dobór, montaż i serwis pomp ciepła w Szczawnie-Zdroju. Uprawnienia F-Gaz i SEP, 25 lat doświadczenia. Dojazd ze Świebodzic, do 10 km.",
    lead: "Dobieramy, montujemy i serwisujemy pompy ciepła w Szczawnie-Zdroju. Uzdrowisko leży w naszej najbliższej strefie dojazdu, do 10 km od Świebodzic.",
    local: [
      "Dla dolnośląskich uzdrowisk, w tym Szczawna-Zdroju, sejmik województwa przyjął osobną uchwałę antysmogową. Przed wyborem ogrzewania warto sprawdzić jej aktualne wymagania. Pompa ciepła nie spala paliwa na miejscu, więc nie emituje dymu ani pyłu.",
      "W Szczawnie-Zdroju sporo jest starszych willi i domów z grzejnikami. Od ocieplenia budynku i instalacji grzewczej zależy temperatura wody, a od niej zużycie prądu, dlatego sprawdzamy je przed doborem pompy.",
      "Zabudowa Szczawna-Zdroju z końca XIX i początku XX wieku, z czasów rozkwitu uzdrowiska, to w większości budynki z grubymi murami i wysokimi pomieszczeniami. Przy pompie ciepła liczymy ich rzeczywiste straty ciepła przez ściany, dach i okna, a nie metraż.",
      "Przy zabytkowym budynku w Szczawnie-Zdroju jednostkę zewnętrzną ustawiamy od strony ogrodu, z dala od ulicy. Jeśli budynek jest w ewidencji zabytków, miejsce uzgadniamy z konserwatorem, zanim zamówimy pompę.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Szczawna-Zdroju z montażem i serwisem?",
        answer:
          "Tak. Szczawno-Zdrój leży w naszej najbliższej strefie dojazdu, do 10 km od siedziby w Świebodzicach.",
      },
      {
        question: "Zabytkowa willa: gdzie postawić jednostkę zewnętrzną?",
        answer:
          "Najlepiej na gruncie, z dala od frontowej elewacji i okien sypialni. Jeśli budynek jest objęty ochroną konserwatorską, miejsce warto uzgodnić z konserwatorem zabytków przed montażem. Liczy się też hałas na granicy działki.",
      },
      {
        question: "Ile trwa wymiana pieca węglowego na pompę ciepła w starej willi?",
        answer:
          "Sam montaż pompy zwykle zajmuje kilka dni. Przy starym budynku dochodzi usunięcie kotła i rozprowadzenie instalacji, a jeśli trzeba wymienić grzejniki, to kilka tygodni. Zaczynamy od pomiaru strat ciepła, bo od niego zależy zakres prac.",
      },
      {
        question: "Czy pompa ciepła w zabytkowym budynku w Szczawnie-Zdroju wymaga zgody konserwatora?",
        answer:
          "Jednostka zewnętrzna, jeśli stoi na elewacji lub na dachu budynku wpisanego do rejestru zabytków, wymaga uzgodnienia z konserwatorem. Dlatego proponujemy ustawienie na gruncie za budynkiem.",
      },
    ],
  },
  "pompy-ciepla-jaworzyna-slaska": {
    service: "pompy-ciepla",
    city: "Jaworzyna Śląska",
    title: "Pompy ciepła Jaworzyna Śląska – montaż i serwis | Klimax",
    description:
      "Dobór, montaż i serwis pomp ciepła w Jaworzynie Śląskiej i całej gminie. Uprawnienia F-Gaz i SEP, 25 lat doświadczenia. Dojazd ze Świebodzic, 10–20 km.",
    lead: "Dobieramy, montujemy i serwisujemy pompy ciepła w Jaworzynie Śląskiej i okolicznych wsiach. Miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach.",
    local: [
      "W wielu domach w Jaworzynie Śląskiej i okolicznych wsiach pracują jeszcze kotły na węgiel lub drewno. Uchwała antysmogowa dla Dolnego Śląska od 1 lipca 2028 r. zakaże używania kotłów klasy 3 i 4, więc wymianę warto zaplanować wcześniej.",
      "Teren jest tu równinny, a zimy łagodniejsze niż w pobliskich Górach Wałbrzyskich. To sprzyja powietrznym pompom ciepła.",
      "Dojeżdżamy do całej gminy: Bagieniec, Bolesławice, Czechy, Milikowice, Nowice, Nowy Jaworów, Pasieczna, Pastuchów, Piotrowice Świdnickie, Stary Jaworów, Tomkowa i Witków.",
      "Około połowy z 10 tysięcy mieszkańców gminy mieszka na wsi. Dla wielu takich domów pompa ciepła zastępuje węgiel lub drewno bez dowozu opału i składowania go na działce.",
      "Na osiedlu Oliwka, gdzie stoją domy szeregowe z garażami, jednostkę zewnętrzną planujemy przy garażu albo od strony ogrodu, żeby nie ustawiać jej przy oknie sąsiada.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Jaworzyny Śląskiej z montażem i serwisem?",
        answer:
          "Tak. Jaworzyna Śląska leży w strefie 10–20 km od siedziby w Świebodzicach. Montujemy i serwisujemy pompy także w sąsiednim Żarowie i Świdnicy.",
      },
      {
        question: "Dom na wsi bez gazu: czy pompa ciepła wystarczy jako jedyne ogrzewanie?",
        answer:
          "Tak, jeśli moc jest dobrana do zapotrzebowania budynku na ciepło. Pompa ogrzewa dom i przygotowuje ciepłą wodę przez cały rok. Gaz ani komin nie są potrzebne.",
      },
      {
        question: "Dom na wsi w gminie Jaworzyna Śląska, ogrzewany węglem: co sprawdzić przed pompą ciepła?",
        answer:
          "Najpierw moc przyłączeniową i osobny obwód elektryczny, bo pompa ich potrzebuje. Potem ocieplenie i grzejniki, a na końcu miejsce na zasobnik ciepłej wody. Te trzy sprawy decydują o tym, czy pompa wystarczy bez większych przeróbek.",
      },
      {
        question: "Osiedle Oliwka w Jaworzynie Śląskiej: czy pompa ciepła jest możliwa w domu szeregowym?",
        answer:
          "Tak. W domu szeregowym jednostkę zewnętrzną ustawiamy przy garażu albo od ogrodu, a moc dobieramy do budynku. Warto zapytać wspólnotę albo zarządcę osiedla o regulamin elewacji, zanim zamówisz urządzenie.",
      },
    ],
  },
  "pompy-ciepla-strzegom": {
    service: "pompy-ciepla",
    city: "Strzegom",
    title: "Pompy ciepła Strzegom – montaż i serwis | Klimax",
    description:
      "Dobór, montaż i serwis pomp ciepła w Strzegomiu i okolicznych wsiach. Uprawnienia F-Gaz i SEP, 25 lat doświadczenia. Dojazd ze Świebodzic, 10–20 km.",
    lead: "Dobieramy, montujemy i serwisujemy pompy ciepła w Strzegomiu i okolicy. Miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach.",
    local: [
      "Strzegom leży na Przedgórzu Sudeckim, wyraźnie niżej niż Wałbrzych. Zimy są tu łagodniejsze, więc powietrzna pompa ciepła pracuje z wyższą sprawnością.",
      "Pompy montujemy w nowych domach oraz przy wymianie starych kotłów, w Strzegomiu i okolicznych wsiach: Jaroszowie, Goczałkowie, Stanowicach, Olszanach i Kostrzy.",
      "Kamienice czynszowe z XIX wieku w centrum Strzegomia mają wysokie sufity i grube mury. Przy pompie ciepła w takim budynku najpierw ustalamy, kto wyraża zgodę na jednostkę zewnętrzną, bo na elewacji decyduje wspólnota, a nie właściciel mieszkania.",
      "W wsiach gminy Strzegom, takich jak Goczałków, Jaroszów, Stanowice, Olszany czy Kostrza, sprawdzamy przed montażem, czy przy działce biegnie sieć gazowa. Od tego zależy, czy pompa ciepła jest tańsza od obecnego ogrzewania.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Strzegomia z montażem i serwisem?",
        answer:
          "Tak. Strzegom leży w strefie 10–20 km od siedziby w Świebodzicach. Dojeżdżamy też do Dobromierza i Jaworzyny Śląskiej.",
      },
      {
        question: "Mam fotowoltaikę. Czy warto połączyć ją z pompą ciepła?",
        answer:
          "Tak, bo pompa ciepła zużywa prąd, który częściowo można wyprodukować samemu. Trzeba jednak pamiętać, że panele dają najwięcej energii latem, a pompa pobiera najwięcej zimą, więc fotowoltaika pokrywa tylko część rocznego zużycia.",
      },
      {
        question: "Kamienica czynszowa w centrum Strzegomia: czy pompa ciepła ma sens?",
        answer:
          "Tak, ale w budynku wielolokalowym zmiana ogrzewania dotyczy całego pionu i wspólnej instalacji. Dlatego planujemy ją z zarządcą budynku, a jednostkę zewnętrzną ustawiamy w uzgodnionym miejscu.",
      },
      {
        question: "Wsie gminy Strzegom: czy trzeba sprawdzić gaz przed wyborem pompy ciepła?",
        answer:
          "Tak. Jeśli przy działce jest sieć gazowa, porównujemy koszt ogrzewania gazem z pompą ciepła dla konkretnego domu. Jeśli gazu nie ma, porównujemy pompę z dotychczasowym paliwem, na przykład węglem, olejem lub gazem butlowym.",
      },
    ],
  },
  "pompy-ciepla-zarow": {
    service: "pompy-ciepla",
    city: "Żarów",
    title: "Pompy ciepła Żarów – montaż i serwis | Klimax",
    description:
      "Dobór, montaż i serwis pomp ciepła w Żarowie i okolicznych wsiach. Uprawnienia F-Gaz i SEP, 25 lat doświadczenia. Dojazd ze Świebodzic, 10–20 km.",
    lead: "Dobieramy, montujemy i serwisujemy pompy ciepła w Żarowie i okolicy. Miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach.",
    local: [
      "Żarów i okoliczne wsie leżą na równinie, z dala od gór, więc zimy są tu łagodniejsze niż w Wałbrzychu.",
      "W nowym domu pompę ciepła najlepiej połączyć z ogrzewaniem podłogowym. Wykonujemy jedno i drugie, razem z zasilaniem elektrycznym, więc całość robi jedna firma.",
      "Dojeżdżamy do Żarowa oraz do wsi gminy: Bożanów, Imbramowice, Kalno, Łażany, Mrowiny, Pyszczyn i Wierzbna.",
      "Żarów leży 11 km na północny wschód od Świdnicy, a gmina ma około 12 tysięcy mieszkańców i 17 wsi. Od tego, czy działka jest w mieście, czy we wsi, zależy, czy pompa zastąpi gaz sieciowy, czy raczej węgiel, olej lub gaz butlowy.",
      "W Mrowinach, Pyszczynie czy Łażanach przed doborem pompy sprawdzamy, czy przy działce biegnie sieć gazowa. Jeśli nie biegnie, porównujemy pompę z dotychczasowym paliwem, a nie z gazem sieciowym.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Żarowa z montażem i serwisem?",
        answer:
          "Tak. Żarów leży w strefie 10–20 km od siedziby w Świebodzicach. Dojeżdżamy też do Jaworzyny Śląskiej i Świdnicy.",
      },
      {
        question: "Ile miejsca potrzeba na pompę ciepła w domu?",
        answer:
          "W środku potrzebne jest miejsce na jednostkę wewnętrzną i zasobnik ciepłej wody, czasem także bufor. Zwykle wystarcza kotłownia lub pomieszczenie gospodarcze o powierzchni kilku metrów kwadratowych. Jednostka zewnętrzna stoi przy domu, z wolną przestrzenią wokół dla przepływu powietrza.",
      },
      {
        question: "Dom w Mrowinach lub Pyszczynie: pompa ciepła czy gaz?",
        answer:
          "To zależy od tego, czy przy działce biegnie sieć gazowa. Jeśli tak, liczymy koszt ogrzewania gazem i pompą dla konkretnego domu. Jeśli nie, porównujemy pompę z węglem, olejem lub gazem butlowym, czyli paliwem, którym dom jest ogrzewany teraz.",
      },
      {
        question: "Dom na wsi w gminie Żarów: gdzie postawić jednostkę zewnętrzną?",
        answer:
          "Najlepiej na fundamencie lub wspornikach przy ścianie od ogrodu, z dala od okien sypialni i od drogi. Lokalizację ustalamy na miejscu, bo od niej zależy poziom hałasu na granicy działki.",
      },
    ],
  },
  "rekuperacja-swidnica": {
    service: "rekuperacja",
    city: "Świdnica",
    title: "Rekuperacja Świdnica – montaż | Klimax",
    description:
      "Montaż rekuperacji w Świdnicy i okolicy: wentylacja z odzyskiem ciepła i filtrowaniem powietrza w nowych i remontowanych domach. Dojazd ze Świebodzic, do 10 km.",
    lead: "Montujemy rekuperację, czyli wentylację mechaniczną z odzyskiem ciepła, w Świdnicy i okolicznych miejscowościach. To nasza najbliższa strefa dojazdu: do 10 km od Świebodzic.",
    local: [
      "Rekuperację najłatwiej zrobić w nowym domu, przed tynkami i wylewkami. Dojeżdżamy na budowy w Świdnicy i okolicznych wsiach: Witoszowie, Pszennie, Słotwinie, Komorowie i Bystrzycy Górnej.",
      "W sezonie grzewczym powietrze w Świdnicy bywa zanieczyszczone dymem z domowych pieców. Rekuperator filtruje powietrze nawiewane do domu, więc okna mogą zostać zamknięte.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Świdnicy z montażem rekuperacji?",
        answer:
          "Tak. Świdnica leży w naszej najbliższej strefie dojazdu, do 10 km od siedziby w Świebodzicach. Dojeżdżamy też do Jaworzyny Śląskiej, Żarowa i Marcinowic.",
      },
      {
        question: "Czy przy rekuperacji można otwierać okna?",
        answer:
          "Można, ale nie trzeba. Przy otwartych oknach powietrze omija wymiennik, więc zimą ucieka ciepło, a do domu wpada powietrze bez filtrowania.",
      },
    ],
  },
  "rekuperacja-walbrzych": {
    service: "rekuperacja",
    city: "Wałbrzych",
    title: "Rekuperacja Wałbrzych – montaż | Klimax",
    description:
      "Montaż rekuperacji w Wałbrzychu i okolicy: wentylacja z odzyskiem ciepła, filtrowane powietrze także w sezonie grzewczym. Dojazd ze Świebodzic, 10–20 km.",
    lead: "Montujemy rekuperację, czyli wentylację mechaniczną z odzyskiem ciepła, w Wałbrzychu. Miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach.",
    local: [
      "Wałbrzych leży w kotlinie otoczonej górami i w sezonie grzewczym dym z pieców długo utrzymuje się nad miastem. Rekuperator nawiewa do domu powietrze przefiltrowane, bez otwierania okien.",
      "W górskim klimacie sezon grzewczy trwa dłużej, więc odzysk ciepła z wentylacji daje więcej niż na nizinach. Dojeżdżamy do wszystkich dzielnic oraz do Szczawna-Zdroju, Jedliny-Zdroju i Boguszowa-Gorc.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Wałbrzycha z montażem rekuperacji?",
        answer:
          "Tak, do wszystkich dzielnic. Wałbrzych leży w strefie 10–20 km od siedziby w Świebodzicach.",
      },
      {
        question: "Czy rekuperacja jest głośna?",
        answer:
          "Dobrze zaprojektowana instalacja jest w pokojach prawie niesłyszalna. O hałasie decydują średnice kanałów, tłumiki i prędkość powietrza, a także miejsce, w którym stoi centrala: najlepiej w kotłowni, pomieszczeniu gospodarczym albo na poddaszu.",
      },
    ],
  },
  "instalacje-elektryczne-swidnica": {
    service: "instalacje-elektryczne",
    city: "Świdnica",
    title: "Instalacje elektryczne Świdnica – elektryk z SEP | Klimax",
    description:
      "Nowe instalacje elektryczne i wymiana starych w Świdnicy: domy, mieszkania w blokach i kamienicach. Uprawnienia SEP 1, 2 i 3. Dojazd ze Świebodzic, do 10 km.",
    lead: "Wykonujemy i modernizujemy instalacje elektryczne w Świdnicy i okolicy. Mamy uprawnienia SEP w grupach 1, 2 i 3, a do Świdnicy mamy do 10 km.",
    local: [
      "W kamienicach w centrum Świdnicy i w starszych blokach często pracują jeszcze instalacje aluminiowe, bez przewodu ochronnego. Przy remoncie mieszkania warto wymienić je w całości, razem z rozdzielnicą.",
      "W domach jednorodzinnych przygotowujemy też zasilanie pod pompę ciepła, klimatyzację, rekuperację i płytę indukcyjną.",
    ],
    faq: [
      {
        question: "Czy elektryk z Klimaxu dojeżdża do Świdnicy?",
        answer:
          "Tak. Świdnica leży w naszej najbliższej strefie dojazdu, do 10 km od siedziby w Świebodzicach.",
      },
      {
        question: "Remont mieszkania w bloku: czy wymieniać całą instalację?",
        answer:
          "Jeśli przewody są aluminiowe, a gniazda nie mają bolca ochronnego, najlepiej wymienić całość przy okazji remontu, zanim pojawią się nowe tynki i podłogi. Nowa instalacja ma osobne obwody dla kuchni i łazienki oraz wyłącznik różnicowoprądowy.",
      },
    ],
  },
  "instalacje-elektryczne-walbrzych": {
    service: "instalacje-elektryczne",
    city: "Wałbrzych",
    title: "Instalacje elektryczne Wałbrzych – elektryk z SEP | Klimax",
    description:
      "Nowe instalacje elektryczne i wymiana starych w Wałbrzychu: kamienice, bloki i domy. Uprawnienia SEP 1, 2 i 3. Dojazd ze Świebodzic, 10–20 km.",
    lead: "Wykonujemy i modernizujemy instalacje elektryczne w Wałbrzychu. Mamy uprawnienia SEP w grupach 1, 2 i 3, a miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach.",
    local: [
      "W wałbrzyskich kamienicach, na przykład w Śródmieściu, na Nowym Mieście, Białym Kamieniu i Sobięcinie, instalacje mają często kilkadziesiąt lat: aluminiowe przewody, bezpieczniki topikowe i za mało obwodów.",
      "Kto przechodzi z pieca na ogrzewanie elektryczne, klimatyzator albo pompę ciepła, często musi zwiększyć moc przyłączeniową i przejść z jednej fazy na trzy. Sprawdzamy to przed montażem.",
    ],
    faq: [
      {
        question: "Czy elektryk z Klimaxu dojeżdża do Wałbrzycha?",
        answer:
          "Tak, do wszystkich dzielnic. Wałbrzych leży w strefie 10–20 km od siedziby w Świebodzicach.",
      },
      {
        question: "Mieszkanie w kamienicy ma jedną fazę. Czy to wystarczy?",
        answer:
          "Do oświetlenia i zwykłych gniazd tak. Płyta indukcyjna, przepływowy podgrzewacz wody czy ogrzewanie elektryczne zwykle wymagają zasilania trójfazowego i większej mocy przyłączeniowej. Wniosek o jej zwiększenie składa się do operatora sieci, w Wałbrzychu to Tauron Dystrybucja.",
      },
    ],
  },
  "instalacje-wod-kan-swidnica": {
    service: "instalacje-wod-kan",
    city: "Świdnica",
    title: "Instalacje wod-kan Świdnica – montaż i wymiana rur | Klimax",
    description:
      "Instalacje wodne i kanalizacyjne w Świdnicy: nowe domy oraz wymiana starych rur w mieszkaniach i kamienicach. Dojazd ze Świebodzic, do 10 km.",
    lead: "Robimy instalacje wodne i kanalizacyjne w Świdnicy i okolicy: rozprowadzenie w nowych domach i wymiany starych rur. Do Świdnicy mamy do 10 km.",
    local: [
      "W kamienicach i starszych blokach w Świdnicy wciąż spotyka się stalowe rury wodne i żeliwną kanalizację. Przy remoncie łazienki lub kuchni wymieniamy je na nowe, zanim znikną pod płytkami.",
      "W nowych domach w Świdnicy i okolicznych wsiach rozprowadzamy wodę i kanalizację razem z ogrzewaniem podłogowym i podłączeniem pompy ciepła.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Świdnicy z instalacjami wod-kan?",
        answer:
          "Tak. Świdnica leży w naszej najbliższej strefie dojazdu, do 10 km od siedziby w Świebodzicach.",
      },
      {
        question: "Remont łazienki w bloku: co z pionami?",
        answer:
          "Rury w mieszkaniu, za zaworami i wodomierzami, należą do właściciela i można je wymienić we własnym zakresie. Piony wodne i kanalizacyjne to część wspólna budynku: ich wymianę trzeba uzgodnić z zarządcą, czyli spółdzielnią lub wspólnotą.",
      },
    ],
  },
  "instalacje-wod-kan-walbrzych": {
    service: "instalacje-wod-kan",
    city: "Wałbrzych",
    title: "Instalacje wod-kan Wałbrzych – montaż i wymiana rur | Klimax",
    description:
      "Instalacje wodne i kanalizacyjne w Wałbrzychu: wymiana starych rur w kamienicach i blokach, nowe instalacje w domach. Dojazd ze Świebodzic, 10–20 km.",
    lead: "Robimy instalacje wodne i kanalizacyjne w Wałbrzychu: wymiany starych rur i rozprowadzenie w nowych domach. Miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach.",
    local: [
      "W przedwojennych kamienicach Wałbrzycha stalowe rury są często zarośnięte kamieniem i rdzą, przez co spada ciśnienie wody. Wymieniamy je na rury, które nie rdzewieją.",
      "Wałbrzych leży na wzgórzach i ciśnienie wody w sieci różni się między dzielnicami. Gdy jest za wysokie, za wodomierzem montuje się reduktor, który chroni armaturę, pralkę i zmywarkę.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Wałbrzycha z instalacjami wod-kan?",
        answer:
          "Tak, do wszystkich dzielnic. Wałbrzych leży w strefie 10–20 km od siedziby w Świebodzicach.",
      },
      {
        question: "Słabe ciśnienie wody w starym mieszkaniu: co jest przyczyną?",
        answer:
          "Najczęściej zarośnięte stalowe rury w mieszkaniu albo w pionie. Jeśli po wymianie instalacji w mieszkaniu ciśnienie dalej jest słabe, problem leży w pionie lub przyłączu, czyli po stronie zarządcy budynku.",
      },
    ],
  },
  "ogrzewanie-podlogowe-swidnica": {
    service: "ogrzewanie-podlogowe",
    city: "Świdnica",
    title: "Ogrzewanie podłogowe Świdnica – montaż | Klimax",
    description:
      "Wodne ogrzewanie podłogowe w Świdnicy i okolicy: pętle, rozdzielacz i podłączenie do pompy ciepła lub kotła. Dojazd ze Świebodzic, do 10 km.",
    lead: "Wykonujemy wodne ogrzewanie podłogowe w Świdnicy i okolicznych miejscowościach: układamy pętle i montujemy rozdzielacz. Do Świdnicy mamy do 10 km.",
    local: [
      "W nowych domach w Świdnicy i okolicznych wsiach podłogówka zwykle pracuje z pompą ciepła. Wykonujemy jedno i drugie, więc instalacja jest od początku liczona jako całość.",
      "W starszych domach podłogówkę robi się przy generalnym remoncie, często tylko na parterze albo w łazienkach i kuchni, a na piętrze zostają grzejniki.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Świdnicy z ogrzewaniem podłogowym?",
        answer:
          "Tak. Świdnica leży w naszej najbliższej strefie dojazdu, do 10 km od siedziby w Świebodzicach.",
      },
      {
        question: "Czy podłogówkę i grzejniki można połączyć w jednym domu?",
        answer:
          "Tak. Podłogówka pracuje na niższej temperaturze wody niż grzejniki, więc potrzebny jest osobny obieg z zaworem mieszającym albo grzejniki dobrane do niskiej temperatury.",
      },
    ],
  },
  "ogrzewanie-podlogowe-walbrzych": {
    service: "ogrzewanie-podlogowe",
    city: "Wałbrzych",
    title: "Ogrzewanie podłogowe Wałbrzych – montaż | Klimax",
    description:
      "Wodne ogrzewanie podłogowe w Wałbrzychu: nowe domy i remonty, pętle, rozdzielacz i podłączenie do pompy ciepła lub kotła. Dojazd ze Świebodzic, 10–20 km.",
    lead: "Wykonujemy wodne ogrzewanie podłogowe w Wałbrzychu: układamy pętle i montujemy rozdzielacz. Miasto leży w strefie 10–20 km od naszej siedziby w Świebodzicach.",
    local: [
      "W Wałbrzychu sezon grzewczy jest dłuższy niż na nizinach, więc tym bardziej liczy się niska temperatura zasilania podłogówki, zwłaszcza przy pompie ciepła.",
      "W remontowanych kamienicach i starszych domach trzeba sprawdzić dwie rzeczy: nośność stropu i wysokość, jaką zabierze nowa podłoga. Na stropach drewnianych stosuje się lekkie systemy suche zamiast tradycyjnej wylewki.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Wałbrzycha z ogrzewaniem podłogowym?",
        answer:
          "Tak, do wszystkich dzielnic. Wałbrzych leży w strefie 10–20 km od siedziby w Świebodzicach.",
      },
      {
        question: "Ile wysokości zabiera ogrzewanie podłogowe?",
        answer:
          "Tradycyjny układ z izolacją i wylewką to zwykle kilkanaście centymetrów. Systemy suche i cienkowarstwowe mieszczą się w kilku centymetrach, dlatego stosuje się je przy remontach.",
      },
    ],
  },
};

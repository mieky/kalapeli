import type { StaticQuestion } from '../types';

export const questions: StaticQuestion[] = [
  // --- Multiple choice ---
  {
    id: 'evo-001', topic: 'evoluutio', page: 40, type: 'mc',
    prompt: 'Mitä muuntelu tarkoittaa?',
    choices: [
      'Saman lajin yksilöiden erilaisuutta',
      'Lajin muuttumista toiseksi lajiksi',
      'Eliön kuolemista sukupuuttoon',
      'Ihmisen ohjaamaa lisääntymistä',
    ],
    explain: 'Saman lajin yksilöt eivät ole täysin samanlaisia: niiden ulkonäkö, rakenne, elintoiminnot ja käyttäytyminen vaihtelevat. Tätä erilaisuutta kutsutaan muunteluksi.',
  },
  {
    id: 'evo-002', topic: 'evoluutio', page: 41, type: 'mc',
    prompt: 'Nelisormimangustit näyttävät ensi silmäyksellä samanlaisilta. Mitä tarkempi katsominen osoittaa?',
    choices: [
      'Yksilöt eroavat toisistaan esimerkiksi turkin värin ja jalkojen pituuden suhteen',
      'Kaikki yksilöt ovat täsmälleen samanlaisia',
      'Yksilöt kuuluvat eri lajeihin',
      'Erot johtuvat vain siitä, että yksilöt ovat eri-ikäisiä',
    ],
    explain: 'Mangusteilla on muuntelua väreissä, muodossa ja jalkojen pituudessa, ja ne eroavat toisistaan myös käytökseltään.',
  },
  {
    id: 'evo-003', topic: 'evoluutio', page: 41, type: 'mc',
    prompt: 'Mistä suurin osa yksilöiden välisistä eroista johtuu?',
    choices: [
      'Eroista niiden geeneissä',
      'Ravinnosta',
      'Siitä, missä yksilö asuu',
      'Siitä, minkä ikäinen yksilö on',
    ],
    explain: 'Suurin osa eroista johtuu geeneistä. Myös ympäristö vaikuttaa, mutta vähemmän.',
  },
  {
    id: 'evo-004', topic: 'evoluutio', page: 41, type: 'mc',
    prompt: 'Kumpi muuntelu periytyy jälkeläisille?',
    choices: [
      'Geenien aiheuttama muuntelu',
      'Ympäristön aiheuttama muuntelu',
      'Kumpikin periytyy',
      'Kumpikaan ei periydy',
    ],
    explain: 'Geenit periytyvät vanhemmilta jälkeläisille. Ympäristön aiheuttama muuntelu ei periydy.',
  },
  {
    id: 'evo-005', topic: 'evoluutio', page: 41, type: 'mc',
    prompt: 'Mikä on esimerkki ympäristön aiheuttamasta muuntelusta?',
    choices: [
      'Kuivassa maassa kasvavan voikukan lehdet ovat pienemmät kuin ravinteikkaassa maassa kasvavan',
      'Sukusolut ovat geeneiltään erilaisia',
      'Hedelmöityksessä kohtaavat sattumalta tietyt sukusolut',
      'Jälkeläinen perii geenit vanhemmiltaan',
    ],
    explain: 'Kasvupaikan valoisuus ja kosteus vaikuttavat kasvin kasvuun. Tämä muuntelu ei kuitenkaan periydy jälkeläisille.',
  },
  {
    id: 'evo-006', topic: 'evoluutio', page: 42, type: 'mc',
    prompt: 'Mitä sopeutuma on?',
    choices: [
      'Eliön ominaisuus, joka auttaa sitä selviytymään omassa elinympäristössään ja lisääntymään',
      'Eliön kyky oppia uusia taitoja',
      'Eliön sairaus',
      'Lajin kuoleminen sukupuuttoon',
    ],
    explain: 'Sopeutumat ovat ominaisuuksia, joiden avulla eliö selviää elinympäristössään ja pystyy lisääntymään. Esimerkiksi jäniksen talviturkki on sopeutuma.',
  },
  {
    id: 'evo-007', topic: 'evoluutio', page: 42, type: 'mc',
    prompt: 'Mitä evoluutio tarkoittaa?',
    choices: [
      'Lajien ja populaatioiden muuttumista',
      'Yhden yksilön muuttumista elämän aikana',
      'Eliön lisääntymistä suvuttomasti',
      'Lajin kuolemista sukupuuttoon',
    ],
    explain: 'Ympäristöön parhaiten sopeutuneiden yksilöiden geenit yleistyvät populaatiossa usean sukupolven aikana. Tämä on evoluutiota.',
  },
  {
    id: 'evo-008', topic: 'evoluutio', page: 42, type: 'mc',
    prompt: 'Mitkä yksilöt säilyvät parhaiten hengissä ja lisääntyvät?',
    choices: [
      'Ne, joilla on ympäristöön parhaiten sopivat ominaisuudet',
      'Ne, jotka ovat isoimpia',
      'Ne, jotka syntyvät ensimmäisinä',
      'Ne, joilla on eniten sisaruksia',
    ],
    explain: 'Parhaiten ympäristöön sopeutuneet säilyvät hengissä ja lisääntyvät, ja niiden geenit yleistyvät.',
  },
  {
    id: 'evo-009', topic: 'evoluutio', page: 43, type: 'mc',
    prompt: 'Miten yhdestä populaatiosta voi syntyä kaksi eri lajia?',
    choices: [
      'Populaatio jakautuu osiin, jotka eristyvät toisistaan ja sopeutuvat erilaisiin oloihin',
      'Kaikki yksilöt opettelevat uusia taitoja',
      'Populaation yksilöt lisääntyvät suvuttomasti',
      'Populaation jälkeläiset syntyvät kloonattuina',
    ],
    explain: 'Kun osapopulaatiot elävät erillään erilaisissa oloissa, niistä kehittyy vähitellen omat lajinsa.',
  },
  {
    id: 'evo-010', topic: 'evoluutio', page: 43, type: 'mc',
    prompt: 'Miten Saimaa syntyi?',
    choices: [
      'Maa kohosi jääkauden jälkeen, ja osa merenlahdesta kuroutui irti järveksi',
      'Se kaivettiin ihmisten työnä',
      'Meri nousi ja peitti Suomen',
      'Jäätikkö sulatti sen heti jääkauden aikana',
    ],
    explain: 'Jääkauden jälkeen maanpinta kohosi, ja Itämeren lahdesta kuroutui irti järvi eli nykyinen Saimaa.',
  },
  {
    id: 'evo-011', topic: 'evoluutio', page: 43, type: 'mc',
    prompt: 'Miten saimaannorppa eroaa itämerennorpasta?',
    choices: [
      'Se on tummempi ja pienempi, ja sillä on suuremmat silmät',
      'Se on vaaleampi ja suurempi',
      'Sillä on pienemmät silmät ja se on isompi',
      'Se on samanlainen, mutta elää makeassa vedessä',
    ],
    explain: 'Saimaannorppa sopeutui Saimaan oloihin: sillä on suuremmat silmät, ja se on tummempi ja pienempi kuin itämerennorppa.',
  },
  {
    id: 'evo-012', topic: 'evoluutio', page: 43, type: 'mc',
    prompt: 'Mitä monimuotoisuus tarkoittaa?',
    choices: [
      'Elinympäristöjen, lajien ja lajin yksilöiden erilaisuutta',
      'Yhden lajin kaikkien yksilöiden samanlaisuutta',
      'Eliöiden lisääntymistä monella tavalla',
      'Lajien sukupuuttoa',
    ],
    explain: 'Monimuotoisuutta on luonnon elinympäristöjen, lajien ja lajien sisäisen erilaisuuden kirjo. Se on evoluution tulosta.',
  },
  {
    id: 'evo-013', topic: 'evoluutio', page: 44, type: 'mc',
    prompt: 'Mitä fossiilit ovat?',
    choices: [
      'Sukupuuttoon kuolleiden eliöiden jäänteitä',
      'Elävien eliöiden sukusoluja',
      'Eliöiden geenejä',
      'Ihmisten jalostamia kasveja',
    ],
    explain: 'Fossiilit ovat muinaisten, sukupuuttoon kuolleiden eliöiden jäännöksiä. Niiden avulla tutkitaan evoluutiota.',
  },
  {
    id: 'evo-014', topic: 'evoluutio', page: 44, type: 'mc',
    prompt: 'Mitä sukupuutto tarkoittaa?',
    choices: [
      'Lajin kaikki yksilöt ovat kuolleet',
      'Yksi yksilö kuolee vanhuuteen',
      'Laji muuttuu toiseksi lajiksi',
      'Laji muuttaa toiselle alueelle',
    ],
    explain: 'Sukupuutossa lajin kaikki yksilöt kuolevat.',
  },
  {
    id: 'evo-015', topic: 'evoluutio', page: 44, type: 'mc',
    prompt: 'Mitä jalostus on?',
    choices: [
      'Ihmisen ohjaamaa evoluutiota',
      'Luonnon omaa evoluutiota',
      'Fossiilien tutkimista',
      'Lajin kuolemista sukupuuttoon',
    ],
    explain: 'Jalostuksessa ihminen valitsee jatkamaan sukua eläimiä tai kasveja, joilla on toivottuja ominaisuuksia.',
  },
  {
    id: 'evo-016', topic: 'evoluutio', page: 44, type: 'mc',
    prompt: 'Mikä on jalostuksen haitta?',
    choices: [
      'Geenit yksipuolistuvat ja eliöillä voi olla sairauksia, esimerkiksi shar pein iho tulehtuu helposti',
      'Eliöt eivät enää lisäänny lainkaan',
      'Eliöiden geenit muuttuvat jokaisella sukupolvella enemmän',
      'Eliöt muuttuvat eri lajeiksi',
    ],
    explain: 'Jalostuksen seurauksena geenit yksipuolistuvat. Jalostetuilla koirilla voi olla monia sairauksia, ja esimerkiksi shar pein ryppyinen iho tulehtuu helposti.',
  },
  {
    id: 'evo-017', topic: 'evoluutio', page: 46, type: 'mc',
    prompt: 'Miksi lyhytsiipiset pääskyt ovat yleistyneet moottoriteiden varsilla?',
    choices: [
      'Ne väistävät autoja paremmin ja jäävät harvemmin auton alle',
      'Ne lentävät kauemmas kuin pitkäsiipiset',
      'Ne löytävät enemmän ravintoa tien varrelta',
      'Ne pelkäävät autoja vähemmän',
    ],
    explain: 'Pitkäsiipiset pääskyt jäivät herkemmin autojen alle. Lyhytsiipisten geenit pääsivät eteenpäin, ja siivet lyhenivät.',
  },
  {
    id: 'evo-018', topic: 'evoluutio', page: 47, type: 'mc',
    prompt: 'Mikä havainto auttoi Charles Darwinia kehittämään evoluutioteoriansa?',
    choices: [
      'Eri saarten jättiläiskilpikonnat olivat hieman erilaisia',
      'Kaikki saarten eläimet olivat täsmälleen samanlaisia',
      'Saarten kasvit lisääntyivät vain suvuttomasti',
      'Merileguaanit eivät pelänneet ihmisiä',
    ],
    explain: 'Darwin päätteli, että eri saarten kilpikonnat polveutuvat samasta lajista ja ovat sopeutuneet erilaisiin oloihin. Hän kirjoitti teoksen Lajien synty.',
  },

  // --- True/false ---
  {
    id: 'evo-019', topic: 'evoluutio', page: 40, type: 'tf',
    statement: 'Luonnossa saman lajin yksilöt ovat täsmälleen samanlaisia.',
    answer: false,
    explain: 'Yksilöt eivät ole koskaan täysin samanlaisia. Niiden erilaisuutta kutsutaan muunteluksi.',
  },
  {
    id: 'evo-020', topic: 'evoluutio', page: 40, type: 'tf',
    statement: 'Jääkarhujen pääravintoa ovat hylkeet.',
    answer: true,
    explain: 'Jääkarhut saalistavat hylkeitä merijäällä.',
  },
  {
    id: 'evo-021', topic: 'evoluutio', page: 41, type: 'tf',
    statement: 'Ympäristön aiheuttama muuntelu periytyy jälkeläisille.',
    answer: false,
    explain: 'Vain geenit periytyvät. Esimerkiksi koulutuksessa opitut taidot eivät periydy jälkeläisille.',
  },
  {
    id: 'evo-022', topic: 'evoluutio', page: 41, type: 'tf',
    statement: 'Suurin osa yksilöiden välisistä eroista johtuu geeneistä.',
    answer: true,
    explain: 'Yksilöiden väliset erot johtuvat pääosin geeneistä, jotka periytyvät vanhemmilta jälkeläisille.',
  },
  {
    id: 'evo-023', topic: 'evoluutio', page: 42, type: 'tf',
    statement: 'Jos talvella ei ole lunta, valkoiset metsäjänikset joutuvat helpommin petojen saaliiksi kuin ruskeat.',
    answer: true,
    explain: 'Valkoinen turkki erottuu lumettomassa maastossa, joten ruskeat jänikset selviävät ja lisääntyvät paremmin.',
  },
  {
    id: 'evo-024', topic: 'evoluutio', page: 43, type: 'tf',
    statement: 'Saimaannorppa on isompi kuin itämerennorppa.',
    answer: false,
    explain: 'Saimaannorppa on pienempi ja tummempi kuin itämerennorppa. Sillä on kuitenkin suuremmat silmät.',
  },
  {
    id: 'evo-025', topic: 'evoluutio', page: 44, type: 'tf',
    statement: 'Ihmisen ja simpanssin geenit ovat noin 98-prosenttisesti samanlaisia.',
    answer: true,
    explain: 'Mitä läheisempää sukua lajit ovat, sitä enemmän niiden geenit muistuttavat toisiaan.',
  },
  {
    id: 'evo-026', topic: 'evoluutio', page: 44, type: 'tf',
    statement: 'Jalostuksessa luonto valitsee, millaiset eliöt jatkavat sukua.',
    answer: false,
    explain: 'Jalostuksessa ihminen valitsee jatkamaan sukua eliöt, joilla on toivottuja ominaisuuksia.',
  },
  {
    id: 'evo-027', topic: 'evoluutio', page: 44, type: 'tf',
    statement: 'Fossiilit ovat elävien eliöiden jäänteitä.',
    answer: false,
    explain: 'Fossiilit ovat sukupuuttoon kuolleiden eliöiden jäänteitä.',
  },
  {
    id: 'evo-028', topic: 'evoluutio', page: 47, type: 'tf',
    statement: 'Galápagossaarten merileguaanit syövät merilevää.',
    answer: true,
    explain: 'Merileguaanit syövät pääasiassa merilevää ja karsivat ylimääräisen suolan nenistään.',
  },

  // --- Match pairs ---
  {
    id: 'evo-029', topic: 'evoluutio', page: 45, type: 'match',
    prompt: 'Yhdistä käsite ja selitys',
    pairs: [
      ['evoluutio', 'lajin tai populaation muuttuminen usean sukupolven aikana'],
      ['muuntelu', 'saman lajin yksilöiden erilaisuus'],
      ['sopeutuma', 'ominaisuus, joka auttaa selviämään omassa ympäristössä'],
      ['monimuotoisuus', 'elinympäristöjen, lajien ja yksilöiden kirjo'],
    ],
    explain: 'Nämä ovat luvun 5 keskeisiä käsitteitä.',
  },
  {
    id: 'evo-030', topic: 'evoluutio', page: 44, type: 'match',
    prompt: 'Yhdistä käsite ja selitys',
    pairs: [
      ['fossiili', 'muinaisen eliön jäänne'],
      ['sukupuutto', 'lajin kaikki yksilöt ovat kuolleet'],
      ['jalostus', 'ihmisen ohjaamaa evoluutiota'],
      ['ihminen ja simpanssi', 'geenit noin 98-prosenttisesti samanlaiset'],
    ],
    explain: 'Fossiilit ja geenit kertovat evoluutiosta. Jalostus on ihmisen ohjaamaa evoluutiota.',
  },
  {
    id: 'evo-031', topic: 'evoluutio', page: 43, type: 'match',
    prompt: 'Yhdistä käsite ja selitys',
    pairs: [
      ['saimaannorppa', 'pienempi, tummempi ja suuremmat silmät'],
      ['itämerennorppa', 'elää Itämerellä, isompi kuin saimaannorppa'],
      ['Saimaa', 'kuroutui irti Itämerestä maan kohotessa'],
      ['alalaji', 'samasta lajista eriytynyt, hieman erilainen norppa'],
    ],
    explain: 'Saimaan norpat eristyivät Itämeren norpista ja sopeutuivat Saimaan oloihin, ja syntyi kaksi alalajia.',
  },
  {
    id: 'evo-032', topic: 'evoluutio', page: 47, type: 'match',
    prompt: 'Yhdistä käsite ja selitys',
    pairs: [
      ['Charles Darwin', 'kehitti evoluutioteorian'],
      ['Galápagossaaret', 'saaria päiväntasaajalla Ecuadorin edustalla'],
      ['jättiläiskilpikonna', 'eri saarten yksilöt ovat hieman erilaisia'],
      ['merileguaani', 'syö merilevää ja karsii suolan nenänsä kautta'],
    ],
    explain: 'Galápagossaarilla elää ainutlaatuisia lajeja, jotka auttoivat Darwinia kehittämään evoluutioteorian.',
  },

  // --- Ordering ---
  {
    id: 'evo-033', topic: 'evoluutio', page: 42, type: 'order',
    prompt: 'Järjestä metsäjänisten suojavärin muuttuminen sukupolvien aikana',
    steps: [
      'Ilmasto lämpenee, eikä talvella ole enää lunta',
      'Valkoiset jänikset erottuvat maastossa ja joutuvat helposti petojen saaliiksi',
      'Ruskeaturkkiset jänikset selviävät ja lisääntyvät paremmin',
      'Ruskeaturkkisten geenit yleistyvät populaatiossa usean sukupolven aikana',
    ],
    explain: 'Lumettomassa talvessa ruskea turkki on parempi suojaväri, joten sen geenit yleistyvät.',
  },
  {
    id: 'evo-034', topic: 'evoluutio', page: 43, type: 'order',
    prompt: 'Järjestä saimaannorpan ja itämerennorpan eriytyminen',
    steps: [
      'Norppia elää yhteisessä populaatiossa nykyisen Itämeren alueella',
      'Jääkauden jälkeen maanpinta kohoaa',
      'Saimaa kuroutuu irti Itämerestä, ja norpat jäävät eristyksiin',
      'Saimaan norpat sopeutuvat järven oloihin',
      'Syntyy kaksi alalajia: saimaannorppa ja itämerennorppa',
    ],
    explain: 'Eristyneet populaatiot sopeutuivat erilaisiin oloihin, ja niistä kehittyi kaksi alalajia.',
  },
  {
    id: 'evo-035', topic: 'evoluutio', page: 46, type: 'order',
    prompt: 'Järjestä pääskyjen siipien lyheneminen moottoriteiden varrella',
    steps: [
      'Pääskyt rakentavat pesänsä moottoriteiden ylikulkusiltojen alle',
      'Pitkäsiipiset pääskyt jäävät herkemmin autojen alle',
      'Lyhytsiipisempien pääskyjen geenit pääsevät eteenpäin',
      'Pääskyjen siivet lyhenevät sukupolvien aikana',
    ],
    explain: 'Lyhytsiipiset väistävät autoja paremmin, joten niitä jää eloon enemmän ja siivet lyhenevät.',
  },
];

import type { StaticQuestion } from '../types';

export const questions: StaticQuestion[] = [
  // --- Monivalinta ---
  {
    id: 'lis-001', topic: 'lisaantyminen', page: 32, type: 'mc',
    prompt: 'Mitä perinnöllisyys tarkoittaa?',
    choices: [
      'Geenit ja ominaisuudet siirtyvät vanhemmilta jälkeläisille',
      'Jälkeläinen oppii vanhempiensa taidot',
      'Eliö muuttuu ympäristönsä mukaiseksi elämänsä aikana',
      'Eliö lisääntyy ilman sukusoluja',
    ],
    explain: 'Lisääntyessään eliöt siirtävät geeninsä jälkeläisille, minkä takia jälkeläiset muistuttavat vanhempiaan.',
  },
  {
    id: 'lis-002', topic: 'lisaantyminen', page: 32, type: 'mc',
    prompt: 'Millä tavalla suvullinen lisääntyminen tapahtuu?',
    choices: [
      'Sukusolujen eli siittiöiden ja munasolujen avulla',
      'Jakautumalla kahtia',
      'Juuren tai lehden palasista',
      'Rönsyistä tai mukuloista',
    ],
    explain: 'Suvullisessa lisääntymisessä tarvitaan sukusoluja. Suvuttomassa lisääntymisessä niitä ei tarvita.',
  },
  {
    id: 'lis-003', topic: 'lisaantyminen', page: 33, type: 'mc',
    prompt: 'Miten tohvelieläin lisääntyy?',
    choices: [
      'Jakautumalla kahtia',
      'Lehdenpalasista',
      'Mukuloista',
      'Rönsyistä',
    ],
    explain: 'Tohvelieläin on yksisoluinen, ja se lisääntyy suvuttomasti jakautumalla kahtia.',
  },
  {
    id: 'lis-004', topic: 'lisaantyminen', page: 33, type: 'mc',
    prompt: 'Miten paavalinkukka lisääntyy suvuttomasti?',
    choices: [
      'Lehdenpalasista',
      'Mukuloista',
      'Rönsyistä',
      'Jakautumalla kahtia',
    ],
    explain: 'Paavalinkukan lehdenpalasista voi kasvaa uusia kasveja.',
  },
  {
    id: 'lis-005', topic: 'lisaantyminen', page: 33, type: 'mc',
    prompt: 'Mistä uusi perunakasvi voi suvuttomasti kasvaa?',
    choices: [
      'Mukuloista',
      'Rönsyistä',
      'Lehdenpalasista',
      'Juuren palasista',
    ],
    explain: 'Peruna lisääntyy suvuttomasti mukuloista.',
  },
  {
    id: 'lis-006', topic: 'lisaantyminen', page: 33, type: 'mc',
    prompt: 'Millä tavalla mansikka lisääntyy suvuttomasti?',
    choices: [
      'Rönsyistä',
      'Mukuloista',
      'Lehdenpalasista',
      'Jakautumalla kahtia',
    ],
    explain: 'Mansikan rönsyistä kasvaa uusia mansikkakasveja.',
  },
  {
    id: 'lis-007', topic: 'lisaantyminen', page: 33, type: 'mc',
    prompt: 'Mikä on klooni?',
    choices: [
      'Suvuttomasti syntynyt jälkeläinen, jolla on samat geenit kuin vanhemmallaan',
      'Hedelmöittynyt munasolu',
      'Eläimen sukusolu',
      'Suvullisesti syntynyt jälkeläinen, jolla on kummankin vanhemman geenejä',
    ],
    explain: 'Suvuttomasti syntyneet jälkeläiset ovat vanhempansa kopioita eli klooneja.',
  },
  {
    id: 'lis-008', topic: 'lisaantyminen', page: 33, type: 'mc',
    prompt: 'Mikä on suvuttoman lisääntymisen etu?',
    choices: [
      'Se on nopeaa, eikä lisääntymiskumppania tarvita',
      'Jälkeläiset ovat geeneiltään erilaisia',
      'Jälkeläisiä syntyy vähän ja ne ovat vahvoja',
      'Se sopii vain eläimille',
    ],
    explain: 'Suvuton lisääntyminen ei vaadi kumppanin etsimistä eikä sukusolujen valmistamista, joten jälkeläisiä syntyy paljon lyhyessä ajassa.',
  },
  {
    id: 'lis-009', topic: 'lisaantyminen', page: 33, type: 'mc',
    prompt: 'Mikä on suvuttoman lisääntymisen haitta?',
    choices: [
      'Jos ympäristö muuttuu epäedulliseksi, kaikki saman suvun yksilöt voivat kuolla',
      'Se vie paljon energiaa sukusolujen valmistamiseen',
      'Jälkeläisiä syntyy aina vain yksi',
      'Lisääntymiskumppanin löytäminen on vaikeaa',
    ],
    explain: 'Kloonit ovat geeneiltään samanlaisia, joten sama muutos voi tuhota ne kaikki. Uusia ominaisuuksia ei synny.',
  },
  {
    id: 'lis-010', topic: 'lisaantyminen', page: 34, type: 'mc',
    prompt: 'Missä kalojen ja sammakkoeläinten sukusolut kohtaavat?',
    choices: [
      'Naaraan ulkopuolella vedessä (ulkoinen hedelmöitys)',
      'Naaraan sisällä (sisäinen hedelmöitys)',
      'Kukan sisällä',
      'Koiraan sisällä',
    ],
    explain: 'Kaloilla ja sammakkoeläimillä siittiö ja munasolu kohtaavat naaraan ulkopuolella vedessä.',
  },
  {
    id: 'lis-011', topic: 'lisaantyminen', page: 34, type: 'mc',
    prompt: 'Minkä eläinten hedelmöitys on sisäistä?',
    choices: [
      'Lintujen, nisäkkäiden ja matelijoiden',
      'Kalojen ja sammakkoeläinten',
      'Kalojen ja lintujen',
      'Sammakkoeläinten ja matelijoiden',
    ],
    explain: 'Linnuilla, nisäkkäillä ja matelijoilla siittiö ja munasolu kohtaavat naaraan sisällä.',
  },
  {
    id: 'lis-012', topic: 'lisaantyminen', page: 34, type: 'mc',
    prompt: 'Mitä tarkoittaa hedelmöitys?',
    choices: [
      'Siittiö ja munasolu yhdistyvät',
      'Siitepöly kulkeutuu kukasta toiseen',
      'Eläin etsii lisääntymiskumppanin',
      'Munasolu jakautuu kahtia ilman siittiötä',
    ],
    explain: 'Hedelmöityksessä siittiö ja munasolu yhdistyvät. Syntyvän jälkeläisen geeneistä puolet tulee kummaltakin vanhemmalta.',
  },
  {
    id: 'lis-013', topic: 'lisaantyminen', page: 34, type: 'mc',
    prompt: 'Mikä on alkio?',
    choices: [
      'Uuden yksilön varhainen vaihe',
      'Eläimen sukusolu',
      'Kasvin sukusolu',
      'Siemenen suojaava kuori',
    ],
    explain: 'Hedelmöittynyt munasolu jakautuu useita kertoja ja kehittyy alkioksi, joka on uuden yksilön varhainen vaihe.',
  },
  {
    id: 'lis-014', topic: 'lisaantyminen', page: 35, type: 'mc',
    prompt: 'Mitä pölytys tarkoittaa?',
    choices: [
      'Siitepölyn kulkeutumista kukasta toiseen',
      'Siemenen itämistä maassa',
      'Munasolun ja siittiön yhdistymistä',
      'Kasvin lisääntymistä rönsyillä',
    ],
    explain: 'Siitepöly kulkeutuu yleensä kukasta toiseen hyönteisten tai tuulen mukana. Sitä kutsutaan pölytykseksi.',
  },
  {
    id: 'lis-015', topic: 'lisaantyminen', page: 35, type: 'mc',
    prompt: 'Mitä siemen on?',
    choices: [
      'Kuoren suojaama kasvin alkio',
      'Kasvin sukusolu',
      'Siitepölyhiukkanen',
      'Kukan terälehti',
    ],
    explain: 'Kun siitepöly hedelmöittää munasolun, siitä kehittyy alkio. Sen ympärille muodostuu suojaava kuori, ja kokonaisuutta kutsutaan siemeneksi.',
  },
  {
    id: 'lis-016', topic: 'lisaantyminen', page: 35, type: 'mc',
    prompt: 'Mikä on suvullisen lisääntymisen hyöty suvuttomaan verrattuna?',
    choices: [
      'Jälkeläiset ovat geeneiltään erilaisia, joten jotkut selviävät ympäristön muuttuessa',
      'Se on nopeampaa',
      'Kumppania ei tarvitse etsiä',
      'Jälkeläiset ovat vanhempiensa kopioita',
    ],
    explain: 'Suvullisesti syntyneillä on erilaisia ominaisuuksia, ja jos olot muuttuvat, ainakin osalla jälkeläisistä on sopivat geenit.',
  },
  {
    id: 'lis-017', topic: 'lisaantyminen', page: 36, type: 'mc',
    prompt: 'Miksi norsu saa vähemmän poikasia kuin kala?',
    choices: [
      'Norsu huolehtii poikasestaan pitkään, ja se saa yleensä vain yhden poikasen kerrallaan',
      'Norsu lisääntyy suvuttomasti',
      'Norsu ei huolehdi poikasistaan lainkaan',
      'Norsun poikaset kuolevat melkein kaikki',
    ],
    explain: 'Lajit, jotka hoitavat jälkeläisiään hyvin, saavat vähemmän poikasia. Norsu synnyttää yleensä yhden poikasen ja imettää sitä vähintään kaksi vuotta.',
  },
  {
    id: 'lis-018', topic: 'lisaantyminen', page: 39, type: 'mc',
    prompt: 'Vuokkokalojen poikaset ovat ensin koiraita. Mitä tapahtuu, kun parven johtajanaaras kuolee?',
    choices: [
      'Vahvin koiras vaihtaa sukupuolta ja tulee uudeksi johtajanaaraaksi',
      'Parven kaikki koiraat muuttuvat naaraiksi',
      'Parvi ei enää lisäänny',
      'Parveen tulee uusi naaras toisesta parvesta',
    ],
    explain: 'Vuokkokalojen vahvin koiras muuttuu naaraaksi, ja seuraavaksi vahvin koiras tulee sen kumppaniksi.',
  },
  {
    id: 'lis-019', topic: 'lisaantyminen', page: 39, type: 'mc',
    prompt: 'Kumpi sukupuoli huulikalojen poikasista on ensin?',
    choices: [
      'Naaras (myöhemmin osa vaihtaa koiraaksi)',
      'Koiras (myöhemmin osa vaihtaa naaraaksi)',
      'Poikaset ovat sekä koiraita että naaraita yhtä aikaa',
      'Poikaset eivät ole kumpaakaan',
    ],
    explain: 'Huulikalojen poikaset ovat ensin naaraita. Kun johtajakoiras kuolee, suurin naaras voi muuttua koiraaksi.',
  },

  // --- Tosi/epätosi ---
  {
    id: 'lis-020', topic: 'lisaantyminen', page: 33, type: 'tf',
    statement: 'Suvuttomasti syntyneillä jälkeläisillä on eri geenit kuin vanhemmillaan.',
    answer: false,
    explain: 'Suvuttomasti syntyneillä on samat geenit kuin vanhemmillaan. Ne ovat vanhempiensa kopioita eli klooneja.',
  },
  {
    id: 'lis-021', topic: 'lisaantyminen', page: 32, type: 'tf',
    statement: 'Voikukka voi lisääntyä sekä juuren palasista että siemenistä.',
    answer: true,
    explain: 'Voikukka lisääntyy suvuttomasti juuren palasista ja suvullisesti siemenillä.',
  },
  {
    id: 'lis-022', topic: 'lisaantyminen', page: 34, type: 'tf',
    statement: 'Kalojen hedelmöitys on sisäistä, eli siittiö ja munasolu kohtaavat naaraan sisällä.',
    answer: false,
    explain: 'Kaloilla hedelmöitys on ulkoista: sukusolut kohtaavat vedessä naaraan ulkopuolella.',
  },
  {
    id: 'lis-023', topic: 'lisaantyminen', page: 35, type: 'tf',
    statement: 'Kasvin pölytyksessä siitepöly kulkeutuu esimerkiksi hyönteisten tai tuulen mukana.',
    answer: true,
    explain: 'Pölytys tapahtuu hyönteisten tai tuulen avulla.',
  },
  {
    id: 'lis-024', topic: 'lisaantyminen', page: 35, type: 'tf',
    statement: 'Suvullinen lisääntyminen on suvutonta nopeampaa ja helpompaa.',
    answer: false,
    explain: 'Suvullinen lisääntyminen on hitaampaa ja vaivalloisempaa, koska tarvitaan lisääntymiskumppani sekä aikaa ja energiaa.',
  },
  {
    id: 'lis-025', topic: 'lisaantyminen', page: 36, type: 'tf',
    statement: 'Jättiläiskilpikonna voi elää jopa 200 vuotta.',
    answer: true,
    explain: 'Galápagossaarten jättiläiskilpikonnat elävät jopa 200-vuotiaiksi.',
  },
  {
    id: 'lis-026', topic: 'lisaantyminen', page: 36, type: 'tf',
    statement: 'Norsunaaras on lisääntymiskykyinen vasta noin kymmenen vuoden ikäisenä.',
    answer: true,
    explain: 'Norsunaaras tulee lisääntymiskykyiseksi noin kymmenvuotiaana ja koiras vasta parikymppisenä.',
  },
  {
    id: 'lis-027', topic: 'lisaantyminen', page: 34, type: 'tf',
    statement: 'Hedelmöityksessä syntyvän jälkeläisen kaikki geenit tulevat äidiltä.',
    answer: false,
    explain: 'Jälkeläisen geeneistä puolet tulee munasolusta ja puolet siittiöstä, eli toinen puoli kummaltakin vanhemmalta.',
  },
  {
    id: 'lis-028', topic: 'lisaantyminen', page: 36, type: 'tf',
    statement: 'Luonnossa useimmat eliöt kuolevat vanhuuteen.',
    answer: false,
    explain: 'Vain harva eliö kuolee vanhuuteen. Useimmiten kuolinsyynä ovat ravinnon puute, taudit tai pedot.',
  },
  {
    id: 'lis-029', topic: 'lisaantyminen', page: 39, type: 'tf',
    statement: 'Kun huulikalaparven johtajakoiras kuolee, suurin naaras voi muuttua koiraaksi.',
    answer: true,
    explain: 'Huulikalat voivat vaihtaa sukupuolta: johtajakoiraan kuoltua suurin naaras voi muuttua koiraaksi.',
  },

  // --- Yhdistä parit ---
  {
    id: 'lis-030', topic: 'lisaantyminen', page: 38, type: 'match',
    prompt: 'Yhdistä käsite ja selitys',
    pairs: [
      ['siittiö', 'koiraan sukusolu'],
      ['munasolu', 'naaraan sukusolu'],
      ['siitepölyhiukkanen', 'kasvin sukusolu, joka kulkeutuu tuulen tai hyönteisten avulla'],
      ['pölytys', 'tapahtuu kasveilla ennen hedelmöitystä'],
      ['siemen', 'sisältää kasvin alkion'],
    ],
    explain: 'Nämä käsitteet ovat luvun 4 tehtävän 1 käsitepareja.',
  },
  {
    id: 'lis-031', topic: 'lisaantyminen', page: 34, type: 'match',
    prompt: 'Yhdistä käsite ja selitys',
    pairs: [
      ['hedelmöitys', 'sukusolujen tumien yhdistyminen'],
      ['parittelu', 'edeltää hedelmöitystä monilla eläimillä'],
      ['ulkoinen hedelmöitys', 'kaloilla ja sammakkoeläimillä'],
      ['sisäinen hedelmöitys', 'linnuilla, nisäkkäillä ja matelijoilla'],
      ['alkio', 'uuden yksilön varhainen vaihe'],
    ],
    explain: 'Hedelmöityksessä sukusolut yhdistyvät, ja siitä kehittyy alkio. Hedelmöitys voi olla ulkoista tai sisäistä.',
  },
  {
    id: 'lis-032', topic: 'lisaantyminen', page: 33, type: 'match',
    prompt: 'Yhdistä eliö ja suvuton lisääntymistapa',
    pairs: [
      ['tohvelieläin', 'jakautuu kahtia'],
      ['paavalinkukka', 'lehdenpalasista'],
      ['peruna', 'mukuloista'],
      ['mansikka', 'rönsyistä'],
    ],
    explain: 'Kirjan neljä esimerkkiä suvuttomasta lisääntymisestä: jakautuminen, lehdenpalaset, mukulat ja rönsyt.',
  },
  {
    id: 'lis-033', topic: 'lisaantyminen', page: 32, type: 'match',
    prompt: 'Yhdistä käsite ja selitys',
    pairs: [
      ['perinnöllisyys', 'geenit ja ominaisuudet siirtyvät jälkeläisille'],
      ['klooni', 'vanhempansa kopio, jolla on samat geenit'],
      ['suvuton lisääntyminen', 'tapahtuu ilman sukusoluja'],
      ['suvullinen lisääntyminen', 'tapahtuu siittiöiden ja munasolujen avulla'],
    ],
    explain: 'Perinnöllisyys tarkoittaa ominaisuuksien siirtymistä. Lisääntyminen on joko suvutonta tai suvullista.',
  },

  // --- Järjestä ---
  {
    id: 'lis-034', topic: 'lisaantyminen', page: 34, type: 'order',
    prompt: 'Järjestä eläimen suvullinen lisääntyminen oikeaan järjestykseen',
    steps: [
      'Parittelu',
      'Siittiö ja munasolu yhdistyvät eli tapahtuu hedelmöitys',
      'Hedelmöittynyt munasolu jakautuu ja kehittyy alkioksi',
      'Alkiosta kasvaa uusi yksilö',
    ],
    explain: 'Parittelun jälkeen tapahtuu hedelmöitys, josta kehittyy alkio ja lopulta uusi yksilö.',
  },
  {
    id: 'lis-035', topic: 'lisaantyminen', page: 35, type: 'order',
    prompt: 'Järjestä kasvin suvullinen lisääntyminen oikeaan järjestykseen',
    steps: [
      'Siitepöly kulkeutuu kukasta toiseen (pölytys)',
      'Siitepöly hedelmöittää munasolun',
      'Munasolusta kehittyy alkio',
      'Alkion ympärille muodostuu kuori eli syntyy siemen',
      'Siemen itää maassa ja siitä kasvaa uusi kasvi',
    ],
    explain: 'Pölytyksen ja hedelmöityksen jälkeen alkiosta kehittyy siemen, josta voi itää uusi kasvi.',
  },
  {
    id: 'lis-036', topic: 'lisaantyminen', page: 34, type: 'order',
    prompt: 'Järjestä sammakoiden lisääntyminen oikeaan järjestykseen',
    steps: [
      'Koiraat kurnuttavat ja houkuttelevat naarasta kutupaikalle',
      'Koiras kipuaa naaraan päälle ja puristaa sitä',
      'Naaras laskee munasolunsa eli mädin veteen',
      'Sukusolut kohtaavat vedessä (ulkoinen hedelmöitys)',
    ],
    explain: 'Sammakoiden parittelu eli kuduksi tapahtuu keväällä. Koiras päästää naaraan irti vasta, kun tämä on laskenut mätinsä veteen.',
  },
];

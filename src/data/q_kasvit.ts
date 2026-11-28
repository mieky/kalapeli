import type { StaticQuestion } from '../types';

export const questions: StaticQuestion[] = [
  // --- Monivalinnat ---
  {
    id: 'kas-001', topic: 'kasvit', page: 73, type: 'mc',
    prompt: 'Mihin kolmeen pääryhmään kasvit jaetaan?',
    choices: ['Sammaliin, sanikkaisiin ja siemenkasveihin', 'Sammaliin, leviin ja siemenkasveihin', 'Ruohoihin, pensaisiin ja puihin', 'Sanikkaisiin, sieniin ja siemenkasveihin'],
    explain: 'Kasvit jaetaan rakenteensa mukaan sammaliin, sanikkaisiin ja siemenkasveihin.',
  },
  {
    id: 'kas-002', topic: 'kasvit', page: 73, type: 'mc',
    prompt: 'Mihin ryhmään riidenlieko kuuluu?',
    choices: ['Sanikkaisiin (lieot)', 'Sammaliin', 'Siemenkasveihin', 'Sanikkaisiin (kortteet)'],
    explain: 'Riidenlieko on sanikkainen, ja sanikkaisista se kuuluu lieoihin.',
  },
  {
    id: 'kas-003', topic: 'kasvit', page: 73, type: 'mc',
    prompt: 'Mihin kasviryhmään valkovuokko kuuluu?',
    choices: ['Siemenkasveihin', 'Sammaliin', 'Saniaisiin', 'Kortteisiin'],
    explain: 'Valkovuokolla on kukka ja se tekee siemeniä, joten se on siemenkasvi.',
  },
  {
    id: 'kas-004', topic: 'kasvit', page: 72, type: 'mc',
    prompt: 'Missä kasvin osassa fotosynteesi pääasiassa tapahtuu?',
    choices: ['Lehdissä', 'Juurissa', 'Terälehdissä', 'Siemenissä'],
    explain: 'Lehtien soluissa on viherhiukkasia, joissa fotosynteesi tapahtuu.',
  },
  {
    id: 'kas-005', topic: 'kasvit', page: 75, type: 'mc',
    prompt: 'Mikä on juurien tehtävä?',
    choices: ['Kiinnittää kasvi maahan ja ottaa vettä ja ravinteita', 'Tuottaa siitepölyä', 'Tehdä fotosynteesiä', 'Haihduttaa vettä ilmaan'],
    explain: 'Juuret pitävät kasvin paikallaan ja imevät maasta veden ja ravinteet.',
  },
  {
    id: 'kas-006', topic: 'kasvit', page: 74, type: 'mc',
    prompt: 'Miksi sammalet eivät kasva korkeiksi?',
    choices: ['Niillä ei ole juuria eikä vesijohtoputkia, joten vesi ei kulkeudu korkealle', 'Ne saavat liian vähän auringonvaloa', 'Ne eivät tee fotosynteesiä', 'Niiden itiöt ovat liian painavia'],
    explain: 'Sammalilla ei ole rakenteita, joita pitkin vesi nousisi, joten ne ovat vain senttimetrien korkuisia.',
  },
  {
    id: 'kas-007', topic: 'kasvit', page: 74, type: 'mc',
    prompt: 'Millä sammalet ja sanikkaiset lisääntyvät?',
    choices: ['Itiöillä', 'Siemenillä', 'Kukilla', 'Marjoilla'],
    explain: 'Sammalet ja sanikkaiset lisääntyvät suvuttomasti itiöiden avulla.',
  },
  {
    id: 'kas-008', topic: 'kasvit', page: 75, type: 'mc',
    prompt: 'Missä kohdassa lehteä ilmaraot ovat?',
    choices: ['Lehden alapinnalla', 'Lehden yläpinnalla', 'Lehden varressa', 'Lehden reunoilla'],
    explain: 'Ilmaraot ovat lehtien alapinnalla. Niiden kautta vettä haihtuu ja kaasuja vaihtuu.',
  },
  {
    id: 'kas-009', topic: 'kasvit', page: 75, type: 'mc',
    prompt: 'Mitä emi tuottaa?',
    choices: ['Munasoluja', 'Siitepölyä', 'Mettä', 'Itiöitä'],
    explain: 'Emi on kukan naaraspuolinen osa, ja se tuottaa munasoluja.',
  },
  {
    id: 'kas-010', topic: 'kasvit', page: 75, type: 'mc',
    prompt: 'Mitä hede tuottaa?',
    choices: ['Siitepölyä', 'Munasoluja', 'Siemeniä', 'Hiilidioksidia'],
    explain: 'Hede on kukan koiraspuolinen osa, ja se tuottaa siitepölyä.',
  },
  {
    id: 'kas-011', topic: 'kasvit', page: 76, type: 'mc',
    prompt: 'Mikä houkuttelee hyönteisiä hyönteispölytteisen kasvin kukkaan?',
    choices: ['Värikkäät terälehdet ja mesi', 'Runsas siitepölyn määrä ilmassa', 'Kukan korkea varsi', 'Kukan vihreät verholehdet'],
    explain: 'Kauniit terälehdet ja mesi houkuttelevat hyönteisiä, jotka samalla kuljettavat siitepölyä.',
  },
  {
    id: 'kas-012', topic: 'kasvit', page: 76, type: 'mc',
    prompt: 'Mikä on hedelmöitys kasvilla?',
    choices: ['Siitepölyn tumien ja munasolun yhdistyminen', 'Siitepölyn kulkeutuminen toisen kukan emille', 'Siemenen itäminen maassa', 'Marjan kypsyminen'],
    explain: 'Hedelmöityksessä siitepölyn tumat ja munasolu yhdistyvät, ja munasolusta kehittyy alkio.',
  },
  {
    id: 'kas-013', topic: 'kasvit', page: 76, type: 'mc',
    prompt: 'Miten takiaisen siemenet leviävät?',
    choices: ['Tarttuvat eläinten turkkiin', 'Tuulen mukana', 'Eläimet syövät ne marjoina', 'Putoavat suoraan emokasvin viereen'],
    explain: 'Takiaisen siemenet tarttuvat kiinni eläinten turkkiin ja kulkeutuvat uusille paikoille.',
  },
  {
    id: 'kas-014', topic: 'kasvit', page: 76, type: 'mc',
    prompt: 'Mikä seuraavista leviää siemeninä tuulen mukana?',
    choices: ['Voikukka', 'Takiainen', 'Piharatamo', 'Ruusu'],
    explain: 'Voikukan ja koivun siemenet kulkeutuvat tuulen mukana. Takiainen ja piharatamo leviävät eläinten turkissa.',
  },
  {
    id: 'kas-015', topic: 'kasvit', page: 79, type: 'mc',
    prompt: 'Minkä valon mehiläiset näkevät, vaikka ihminen ei sitä näe?',
    choices: ['Ultraviolettivalon', 'Punaisen valon', 'Infrapunavalon', 'Vihreän valon'],
    explain: 'Mehiläiset näkevät ultraviolettivaloa, joten ne näkevät kukista kuvioita, joita me emme huomaa.',
  },
  {
    id: 'kas-016', topic: 'kasvit', page: 72, type: 'mc',
    prompt: 'Miksi kärpäset hakeutuvat raatokukkaan?',
    choices: ['Kukka haisee mädäntyneeltä lihalta', 'Kukka tuottaa paljon mettä', 'Kukka on kirkkaan keltainen', 'Kukka lämmittää kärpäsiä'],
    explain: 'Raatokukan kärpäset luulevat sen mätänevän lihan paloiksi ja pölyttävät kukan.',
  },
  {
    id: 'kas-017', topic: 'kasvit', page: 73, type: 'mc',
    prompt: 'Miten tupakkakasvi puolustautuu, kun kiitäjäntoukka syö sen lehtiä?',
    choices: ['Se tuottaa yhdisteitä, jotka houkuttelevat paikalle toukkia syöviä luteita', 'Se pudottaa kaikki lehtensä', 'Se tuottaa myrkyllistä siitepölyä', 'Se kääntää lehtensä pois valosta'],
    explain: 'Tupakka kutsuu avuksi luteita, jotka syövät kiitäjäntoukkia.',
  },
  {
    id: 'kas-018', topic: 'kasvit', page: 73, type: 'mc',
    prompt: 'Mitä tapahtuu, kun tomaattikasvia kosketellaan?',
    choices: ['Se kasvaa vähemmän ja tuottaa aineita, jotka haittaavat hyönteisten ruuansulatusta', 'Se sulkee kukkansa kokonaan', 'Se alkaa tuottaa siemeniä nopeammin', 'Se kääntyy kohti valoa'],
    explain: 'Kosketus saa tomaatin valmistautumaan syöviin hyönteisiin, ja se kasvaa vähemmän.',
  },

  // --- Tosi/epätosi ---
  {
    id: 'kas-019', topic: 'kasvit', page: 74, type: 'tf',
    statement: 'Sammalilla ei ole juuria.',
    answer: true,
    explain: 'Sammalet ottavat veden koko pinnallaan, koska niillä ei ole juuria.',
  },
  {
    id: 'kas-020', topic: 'kasvit', page: 72, type: 'tf',
    statement: 'Kasvit ovat monisoluisia eliöitä, joiden soluissa on tuma.',
    answer: true,
    explain: 'Kasvit ovat monisoluisia, ja niiden soluseinä on selluloosaa.',
  },
  {
    id: 'kas-021', topic: 'kasvit', page: 74, type: 'tf',
    statement: 'Sanikkaisilla on juuret, varsi ja lehdet.',
    answer: true,
    explain: 'Sanikkaisilla ja siemenkasveilla on juuret, jotka ottavat vettä, sekä varsi ja lehdet.',
  },
  {
    id: 'kas-022', topic: 'kasvit', page: 73, type: 'tf',
    statement: 'Kasvit eivät reagoi mitenkään ympäristöönsä.',
    answer: false,
    explain: 'Kasvit kääntyvät valon puoleen, ja jotkin avaavat ja sulkevat kukkansa vuorokaudenajan mukaan.',
  },
  {
    id: 'kas-023', topic: 'kasvit', page: 75, type: 'tf',
    statement: 'Ilmarakojen kautta ilmasta siirtyy hiilidioksidia kasviin fotosynteesiä varten.',
    answer: true,
    explain: 'Hiilidioksidi tulee ilmasta ilmarakojen kautta, ja samoista raoista poistuu happea ja vesihöyryä.',
  },
  {
    id: 'kas-024', topic: 'kasvit', page: 76, type: 'tf',
    statement: 'Tuulipölytteiset kasvit tuottavat vain vähän siitepölyä.',
    answer: false,
    explain: 'Tuulipölytteiset kasvit tuottavat runsaasti siitepölyä, koska vain osa siitä osuu emin kohdalle.',
  },
  {
    id: 'kas-025', topic: 'kasvit', page: 76, type: 'tf',
    statement: 'Puilla ja viljoilla on yleensä värikkäät kukat, joita hyönteiset pölyttävät.',
    answer: false,
    explain: 'Puiden ja viljojen kukat eivät ole värikkäitä, koska tuuli kuljettaa niiden siitepölyn.',
  },
  {
    id: 'kas-026', topic: 'kasvit', page: 77, type: 'tf',
    statement: 'Siemenkasvit lisääntyvät itiöillä.',
    answer: false,
    explain: 'Siemenkasvit lisääntyvät kukan avulla ja tekevät siemeniä. Itiöillä lisääntyvät sammalet ja sanikkaiset.',
  },
  {
    id: 'kas-027', topic: 'kasvit', page: 76, type: 'tf',
    statement: 'Siemen itää, kun se saa riittävästi vettä ja lämpöä.',
    answer: true,
    explain: 'Itäessään siemenen alkiosta kasvaa uusi kasvi vararavinnon turvin.',
  },
  {
    id: 'kas-028', topic: 'kasvit', page: 79, type: 'tf',
    statement: 'Mehiläiset löytävät kukat vain hajuaistinsa avulla.',
    answer: false,
    explain: 'Mehiläiset käyttävät sekä näkö- että hajuaistiaan. Niillä on värinäkö ja ne näkevät myös ultraviolettivaloa.',
  },
  {
    id: 'kas-029', topic: 'kasvit', page: 73, type: 'tf',
    statement: 'Suomessa kasvaa noin 4 400 kasvilajia.',
    answer: true,
    explain: 'Maailmasta on tunnistettu noin 300 000 kasvilajia, ja niistä noin 4 400 kasvaa Suomessa.',
  },
  {
    id: 'kas-030', topic: 'kasvit', page: 77, type: 'tf',
    statement: 'Ilman pölyttäjiä esimerkiksi omenat ja appelsiinit puuttuisivat kauppojen hedelmähyllyistä.',
    answer: true,
    explain: 'Monet hedelmäkasvit tarvitsevat hyönteispölytyksen tuottaakseen siemeniä ja hedelmiä.',
  },

  // --- Yhdistä parit ---
  {
    id: 'kas-031', topic: 'kasvit', page: 73, type: 'match',
    prompt: 'Yhdistä kasvi ja ryhmä, johon se kuuluu',
    pairs: [
      ['seinäsammal', 'sammalet'],
      ['kallioimarre', 'saniaiset'],
      ['riidenlieko', 'lieot'],
      ['metsäkorte', 'kortteet'],
      ['valkovuokko', 'siemenkasvit'],
    ],
    explain: 'Sanikkaisten kolme ryhmää ovat saniaiset, lieot ja kortteet. Valkovuokko kuuluu siemenkasveihin.',
  },
  {
    id: 'kas-032', topic: 'kasvit', page: 75, type: 'match',
    prompt: 'Yhdistä kasvin osa ja sen tehtävä',
    pairs: [
      ['juuret', 'ottavat vettä ja ravinteita'],
      ['varsi', 'nostaa lehdet valoon ja kuljettaa aineita'],
      ['lehti', 'fotosynteesi ja veden haihdutus'],
      ['terälehdet', 'houkuttelevat hyönteisiä'],
      ['verholehdet', 'suojaavat kukkaa'],
    ],
    explain: 'Metsätähden kuvassa jokaisella osalla on oma tehtävänsä.',
  },
  {
    id: 'kas-033', topic: 'kasvit', page: 76, type: 'match',
    prompt: 'Yhdistä kasvityyppi ja sen tuntomerkki',
    pairs: [
      ['hyönteispölytteinen kasvi', 'värikkäät terälehdet ja mesi'],
      ['tuulipölytteinen kasvi', 'runsaasti siitepölyä, vaatimattomat kukat'],
      ['itiökasvi', 'leviää tuulen mukana kulkeutuvilla itiöillä'],
      ['siemenkasvi', 'kukka ja siemenet'],
    ],
    explain: 'Pölytystapa näkyy kukan ulkonäössä. Itiökasvit eivät tee kukkia eivätkä siemeniä.',
  },
  {
    id: 'kas-034', topic: 'kasvit', page: 77, type: 'match',
    prompt: 'Yhdistä käsite ja selitys',
    pairs: [
      ['pölytys', 'siitepöly kulkeutuu emin luo'],
      ['hedelmöitys', 'siitepölyn tumat ja munasolu yhdistyvät'],
      ['siemen', 'sisältää alkion ja vararavintoa'],
      ['itiö', 'yhden solun kokoinen leviämisyksikkö'],
    ],
    explain: 'Pölytyksestä seuraa hedelmöitys, ja hedelmöityksestä syntyy siemen.',
  },

  // --- Järjestä ---
  {
    id: 'kas-035', topic: 'kasvit', page: 76, type: 'order',
    prompt: 'Järjestä siemenkasvin lisääntyminen vaiheittain',
    steps: [
      'Hyönteinen hakee kukasta mettä, ja siitepölyä tarttuu sen mukaan',
      'Hyönteinen siirtyy toiseen kukkaan ja siitepölyä varisee emille',
      'Tapahtuu hedelmöitys, ja kehittyy marja, jonka sisällä on siemeniä',
      'Siemenet putoavat maahan, ja niistä kasvaa uusia kasveja',
    ],
    explain: 'Pölytyksestä seuraa hedelmöitys, siemenet ja lopulta uudet kasvit.',
  },
  {
    id: 'kas-036', topic: 'kasvit', page: 75, type: 'order',
    prompt: 'Järjestä veden kulku kasvissa',
    steps: [
      'Juuret ottavat vettä maasta',
      'Vesi kulkee varren vesijohtoputkia pitkin ylöspäin',
      'Lehdet käyttävät vettä fotosynteesiin',
      'Ylimääräinen vesi haihtuu ilmarakojen kautta',
    ],
    explain: 'Vesi kulkee juurista varren kautta lehtiin, ja ylimääräinen osa haihtuu ilmaan.',
  },
  {
    id: 'kas-037', topic: 'kasvit', page: 77, type: 'order',
    prompt: 'Järjestä siemenen synty ja uuden kasvin kasvu',
    steps: [
      'Siitepöly kulkeutuu emille (pölytys)',
      'Siitepölyn tumat ja munasolu yhdistyvät (hedelmöitys)',
      'Alkio kehittyy ja ympärille muodostuu siemen',
      'Siemen pääsee kosteaan maahan, ja alkiosta kasvaa uusi kasvi',
    ],
    explain: 'Siemen syntyy hedelmöityksen jälkeen, ja siitä kasvaa uusi kasvi.',
  },
];

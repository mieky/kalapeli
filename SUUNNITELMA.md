# Biologian kertauspeli – toteutussuunnitelma

Seiskaluokkalaisen biologian kokeeseen kertaava selainpeli, jota pelataan iPhonella ja iPadilla.
Peli julkaistaan **GitHub Pagesissa** (julkinen repo `mieky/kalapeli` → `https://mieky.github.io/kalapeli/`).
Sen voi lisätä kotinäytölle, ja se toimii myös ilman verkkoyhteyttä.

Suunnitelma on jaettu tehtäviin (T0–T7), jotka voi antaa erillisille Sonnet-aliagenteille.
Kunkin tehtävän kohdalla kerrotaan, mitä se tarvitsee, mitä se tuottaa ja miten tulos tarkistetaan.

---

## 1. Lähtötiedot ja päätökset

| Asia | Päätös |
|---|---|
| Koealue | Luvut 4 (lisääntyminen), 5 (evoluutio), 9 (kasvit) ja 12 (kalat) sekä Suomen kalalajit |
| Kalalajien kuvat | Wikimedia Commons, vapaat lisenssit, 2–3 kuvaa lajia kohden |
| Kalan osat ja kasvin osat | **Omat SVG-piirrokset**, jotka tehdään kirjan s. 97 (kala) ja s. 75 (metsätähti) kuvien mallin mukaan ja joissa osilla on kirjan nimet. Kirjan kuvia ei julkaista. |
| Julkaisu | GitHub Pages, julkinen repo, julkaisu GitHub Actionsilla, PWA (kotinäyttö ja offline-tila) |
| Pelillisyys | Kevyt: 12 kysymyksen kierros, pisteet, putki, lopuksi tulos ja virheiden kertaus, Leitner-kertaus, aihekohtaiset osaamispalkit |
| Kysymystyypit | Monivalinta, tosi/epätosi, yhdistä parit, järjestä, kalakuva → nimi, nimi → kalakuva, korostettu osa → nimi, nimi → napauta osaa |
| Palaute | Oikea vastaus, lyhyt selitys ja kirjan sivunumero |
| Kieli | Suomi, yleiskieli, seiskaluokkalaiselle sopiva |

### Tekijänoikeudet – tärkeää

Repo on julkinen. **Kirjan sivujen valokuvat (`lahteet/`) eivät saa koskaan päätyä repoon eivätkä buildiin.**
Siksi `lahteet/` lisätään `.gitignore`en heti T0:ssa. Kysymykset kirjoitetaan omin sanoin. Kirjan tekstiä ei kopioida sanasta sanaan, paitsi yksittäisiä käsitteitä ja lyhyitä määritelmiä.

### Lähdekuvat

Kirjan sivuista on tehty JPG-kuvat (1600 px) hakemistoon
`/private/tmp/claude-501/-Users-mike-dev-kalapeli/77b11004-07f3-4269-880c-14a9aa53e058/scratchpad/kuvat/`.
**T0:n alussa ne kopioidaan projektin hakemistoon `lahteet/`**, jota git ei seuraa.
Alkuperäiset HEIC-kuvat ovat kansiossa `~/Desktop/kalapeli-koealue/`. Jos JPG:t puuttuvat, ne tehdään uudelleen komennolla `sips -s format jpeg -Z 1600`.

| Tiedosto | Sivut | Sisältö |
|---|---|---|
| IMG_8224 | 32–33 | Luku 4 alkaa: suvuton/suvullinen lisääntyminen, perinnöllisyys, kloonit, suvuttoman lisääntymisen tavat (tohvelieläin, paavalinkukka, peruna, mansikka), valkosipuli |
| IMG_8225 | 34–35 | Siittiöt/munasolut, hedelmöitys, parittelu, ulkoinen/sisäinen hedelmöitys, alkio, sammakot, kukka, pölytys, siemen, suvullisen lisääntymisen hyödyt, telkkä |
| IMG_8226 | 36–37 | Jälkeläisistä huolehtiminen, eliniän vaihtelu (jättiläiskilpikonna, meriruoho), LYHYESTI |
| IMG_8227 | 38–39 | Luvun 4 tehtävät (käsiteparit), vuokkokalat ja huulikalat vaihtavat sukupuolta |
| IMG_8228 | 40–41 | Luku 5: jääkarhu, muuntelu, nelisormimangustit, geenien ja ympäristön aiheuttama muuntelu, voikukka |
| IMG_8229 | 42–43 | Sopeutumat, evoluutio, metsäjäniksen suojaväri, uusien lajien synty, saimaannorppa ja itämerennorppa, monimuotoisuus |
| IMG_8230 | 44–45 | Fossiilit, sukupuutto, geenit (ihminen ja simpanssi 98 %), jalostus, shar pei, LYHYESTI, tehtävät (delfiini) |
| IMG_8231 | 46–47 | Pääskyjen siivet ja tieliikenne, Darwin ja Galápagos, merileguaanit |
| IMG_8232 | 72–73 | Luku 9: sammalet, sanikkaiset ja siemenkasvit, fotosynteesi, reagointi ympäristöön, raatokukka, ryhmittelykaavio |
| IMG_8233 | 74–75 | Sammalet, itiöt, sanikkaiset, juuri, varsi ja lehdet, ilmaraot, **metsätähden rakenne (malli SVG:lle)** |
| IMG_8234 | 76–77 | Kukka, emi ja hede, hyönteis- ja tuulipölytys, hedelmöitys, siemen, siementen leviäminen, pölyttäjät, LYHYESTI |
| IMG_8235 | 78–79 | Luvun 9 tehtävät, mehiläiset (UV-näkö, hunaja) |
| IMG_8236 | 96–97 | Luku 12: kalat selkärankaisia, rusto- ja luukalat, vaihtolämpöisyys, suomut, lima, uimarakko, suomun vuosirenkaat, **kalan rakenne (malli SVG:lle)** |
| IMG_8237 | 98–99 | Kidukset, aistit (näkö, kuulo, maku, haju, kylkiviiva, hain sähköaisti), ravinto, planktoninsyöjät ja pedot, **suun muoto: muikku, siika, lahna, made ja hauki** |
| IMG_8238 | 100–101 | Kutu, maiti, mäti, ruskuaispussi, sisäinen hedelmöitys, kalastus, uhanalaisuus, liikakalastus, vesivoimalat, WWF:n kalaopas |
| IMG_8239 | 102–103 | **Suomen kalalajit** (kuva on kiertynyt 90°): ahvenkalat (ahven, kuha, kiiski), särkikalat (särki, lahna, ruutana, salakka), haukikalat (hauki), lohikalat (muikku, siika, kirjolohi, järvitaimen, lohi), turskakalat (made), kampelat (kampela) |
| IMG_8240 | 104–105 | LYHYESTI (kalat), tehtävät, ankeriaat (Sargassomeri, lasiankerias, uhanalaisuus) |

---

## 2. Tekniikka

- **Vite + React 18 + TypeScript.** `vite.config.ts`: `base: '/kalapeli/'`.
- **PWA:** `vite-plugin-pwa` (`registerType: 'autoUpdate'`, `generateSW`). Sen asetukset:
  - `globPatterns` kattaa `**/*.{js,css,html,svg,webp,png}`, jolloin myös kalakuvat ovat käytettävissä ilman verkkoa.
  - Manifestissa `name` on „Biologian kertauspeli", `short_name` „Kalapeli", `display: standalone`, `lang: fi`, ja kuvakkeet ovat 192 px ja 512 px.
  - `index.html`:ään lisätään `apple-touch-icon` (180 px), `apple-mobile-web-app-capable` ja `theme-color`.
  - Kuvake on yksinkertainen SVG-kala, joka rasteroidaan PNG:ksi ImageMagickilla.
- Ei reititintä eikä tilanhallintakirjastoa: `useReducer` ja yksi tilakone `App`-komponentissa.
- Ei ulkoisia ajonaikaisia resursseja (ei CDN:ää eikä verkkofontteja). Fonttina järjestelmäfontti.
- Pysyvä tila tallennetaan `localStorage`en, ja jokainen luku ja kirjoitus on `try/catch`-lohkon sisällä. Peli toimii myös ilman tallennusta.
- SVG-kaaviot ovat erillisiä `.svg`-tiedostoja. Ne tuodaan muodossa `import kalaSvg from './kala.svg?raw'` ja renderöidään inline-elementtinä (`dangerouslySetInnerHTML`). Napautukset käsitellään delegoimalla: lähin `[data-part]`. Koska tiedostot ovat erillisiä, ne voi esikatsella ImageMagickilla.
- Testit: `vitest` puhtaille funktioille ja datan validoinnille.
- **Kehittäjän shell on fish.** Komennoissa ei käytetä heredocceja eikä muotoa `VAR=x cmd`, vaan `env VAR=x cmd`.

### Hakemistorakenne

```
kalapeli/
  SUUNNITELMA.md
  lahteet/                     # kirjan sivukuvat – EI GITIIN (.gitignore)
  .github/workflows/deploy.yml # T7
  package.json, vite.config.ts, tsconfig.json, index.html
  public/
    icons/                     # PWA-kuvakkeet (T0)
    img/fish/<lajiId>-<n>.webp # Wikimedia-kuvat (T3)
  src/
    types.ts                   # SOPIMUS, katso luku 3 (T0)
    data/
      topics.ts                # T0
      q_lisaantyminen.ts       # T1
      q_evoluutio.ts           # T1
      q_kasvit.ts              # T2
      q_kalat.ts               # T2
      fish.ts                  # T3
      credits.ts               # T3
      diagrams.ts              # T4 (osien nimet, selitykset ja ankkuripisteet)
    diagrams/
      kala.svg                 # T4
      metsatahti.svg           # T4
    engine/
      shuffle.ts, leitner.ts, storage.ts, generate.ts, session.ts   # T5
    ui/
      App.tsx, Home.tsx, Round.tsx, Result.tsx, Credits.tsx, DiagramView.tsx
      q/MultipleChoice.tsx, TrueFalse.tsx, MatchPairs.tsx, OrderSteps.tsx,
        ImagePick.tsx, DiagramIdentify.tsx, DiagramTap.tsx, Feedback.tsx   # T6
    styles.css
    main.tsx
  tests/*.test.ts
```

---

## 3. Datasopimus (`src/types.ts`)

T0 kirjoittaa tiedoston täsmälleen tällaisena. Muut tehtävät eivät muuta sitä, vaan noudattavat sitä.

```ts
export type TopicId = 'lisaantyminen' | 'evoluutio' | 'kasvit' | 'kalat' | 'kalalajit' | 'kalan_osat' | 'kasvin_osat';

export interface Topic { id: TopicId; title: string; emoji: string; pages: string; }

interface Base {
  id: string;            // yksilöllinen ja pysyvä, esim. 'lis-012'. Ei saa vaihtua myöhemmin (Leitner-tila riippuu siitä)
  topic: TopicId;
  page: number;          // kirjan sivu, jolta vastaus löytyy
  explain: string;       // 1–2 lausetta, miksi vastaus on oikein
}

export interface MCQuestion extends Base {
  type: 'mc';
  prompt: string;
  choices: string[];     // 3–4 vaihtoehtoa; choices[0] on AINA oikea (UI sekoittaa järjestyksen)
  image?: string;        // valinnainen polku public/-hakemiston alla
}

export interface TFQuestion extends Base {
  type: 'tf';
  statement: string;
  answer: boolean;
}

export interface MatchQuestion extends Base {
  type: 'match';
  prompt: string;                  // esim. 'Yhdistä käsite ja selitys'
  pairs: [string, string][];       // 4–6 paria [vasen, oikea]; UI näyttää enintään 5
}

export interface OrderQuestion extends Base {
  type: 'order';
  prompt: string;
  steps: string[];                 // oikeassa järjestyksessä, 3–6 vaihetta
}

export type StaticQuestion = MCQuestion | TFQuestion | MatchQuestion | OrderQuestion;

// --- Kalalajit (T3) ---
export type FishFamily = 'ahvenkalat' | 'sarkikalat' | 'haukikalat' | 'lohikalat' | 'turskakalat' | 'kampelat' | 'ankeriaat';
export interface FishImage { src: string; credit: string; license: string; sourceUrl: string; }
export interface Fish {
  id: string;            // 'ahven', 'kuha', ... (ASCII, ei ääkkösiä)
  name: string;          // 'ahven'
  family: FishFamily;
  familyName: string;    // 'ahvenkalat'
  traits: string[];      // 2–3 lyhyttä tuntomerkkiä
  images: FishImage[];   // 2–3 kpl
}

// --- SVG-kaaviot (T4) ---
export interface DiagramPart {
  id: string;            // 'kiduskansi'. Täsmälleen sama kuin SVG:n data-part-arvo
  name: string;          // 'kiduskansi'
  explain: string;       // osan tehtävä kirjan mukaan, esim. 'suojaa kiduksia'
  anchor: { x: number; y: number };  // SVG:n viewBox-koordinaateissa: kohta, johon numero tai merkki piirretään
}
export interface Diagram {
  id: 'kala' | 'metsatahti';
  topic: 'kalan_osat' | 'kasvin_osat';
  page: number;          // 97 tai 75
  parts: DiagramPart[];
}

// --- Generoidut kysymykset (T5) ---
export type GeneratedQuestion =
  | { type: 'fishName';  id: string; topic: 'kalalajit'; page: 102; fishId: string; imageIdx: number; choices: string[]; explain: string }  // kuva → nimi
  | { type: 'fishPick';  id: string; topic: 'kalalajit'; page: 102; fishId: string; choices: { fishId: string; imageIdx: number }[]; explain: string } // nimi → kuva
  | { type: 'fishFamily';id: string; topic: 'kalalajit'; page: 102; fishId: string; choices: string[]; explain: string }
  | { type: 'diagramIdentify'; id: string; topic: 'kalan_osat' | 'kasvin_osat'; page: number; diagramId: Diagram['id']; partId: string; choices: string[]; explain: string } // korostettu osa → nimi
  | { type: 'diagramTap';      id: string; topic: 'kalan_osat' | 'kasvin_osat'; page: number; diagramId: Diagram['id']; partId: string; explain: string };                   // nimi → napauta

export type Question = StaticQuestion | GeneratedQuestion;
```

Kaikissa generoiduissa kysymyksissä `choices[0]` on oikea vastaus, aivan kuten monivalinnassakin.

**ID-etuliitteet:** `lis-`, `evo-`, `kas-`, `kal-` (staattiset), `fn-<kala>-<n>`, `fp-<kala>`, `ff-<kala>`, `di-<kaavio>-<osa>`, `dt-<kaavio>-<osa>` (generoidut, deterministiset).

---

## 4. Tehtävät

**Järjestys:** T0 ensin. Sen jälkeen T1–T5 voi ajaa rinnakkain. T6 tarvitsee T5:n ja ottaa T1–T4:n tulokset käyttöön sitä mukaa kuin ne valmistuvat. T7 viimeisenä.

### T0 – Projektin pohja (pääagentti)
1. Kopioi lähdekuvat hakemistoon `lahteet/` (katso luku 1). Kirjoita `.gitignore`: `node_modules`, `dist`, `lahteet/`, `.DS_Store`.
2. Luo Vite-projekti (`react-ts`) ja asenna kehitysriippuvuuksiksi `vite-plugin-pwa` ja `vitest`. Aseta `base: '/kalapeli/'`.
3. Kirjoita `src/types.ts` luvun 3 mukaan ja `src/data/topics.ts`:
   - lisaantyminen „Kaikki eliöt lisääntyvät" 🌱 s. 32–39
   - evoluutio „Eliöt sopeutuvat" 🦎 s. 40–47
   - kasvit „Kasvit" 🌿 s. 72–79
   - kalat „Kalat" 🐟 s. 96–105
   - kalalajit „Suomen kalalajit" 🎣 s. 102–103
   - kalan_osat „Kalan rakenne" 🔬 s. 97
   - kasvin_osat „Metsätähden rakenne" 🌼 s. 75
4. Luo tyhjät data-tiedostot (`export const questions: StaticQuestion[] = []` ja niin edelleen), jotta T1–T4 voivat täyttää niitä rinnakkain.
5. PWA-kuvakkeet hakemistoon `public/icons/` (192, 512 ja apple-touch 180) ja manifest luvun 2 mukaan.
6. Aja `git init`, jos repoa ei vielä ole, ja tee ensimmäinen commit. **Tarkista `git status`:lla, ettei `lahteet/` ole mukana.**

**Valmis, kun** `npm run build` ja `npx tsc --noEmit` menevät läpi ja `git ls-files` ei listaa yhtään `lahteet/`-tiedostoa.

### T1 – Kysymykset luvuista 4 ja 5 (Sonnet)
**Lähteet:** IMG_8224–8227 (luku 4) ja IMG_8228–8231 (luku 5) hakemistossa `lahteet/`. Lue jokainen kuva Read-työkalulla. **Käytä vain kirjan sisältöä, ja kirjoita omin sanoin.**
**Tuotos:** `src/data/q_lisaantyminen.ts` ja `src/data/q_evoluutio.ts`, kumpaankin noin 35 kysymystä:
- Jakauma: noin 18 monivalintaa, 10 tosi/epätosi-väitettä, 4 yhdistä parit -tehtävää ja 3 järjestystehtävää.
- Monivalinnan väärien vaihtoehtojen pitää olla uskottavia, esimerkiksi muita saman luvun käsitteitä. Ei vaihtoehtoja „kaikki yllä olevat" tai „ei mikään".
- Tosi/epätosi-väitteistä noin puolet on epätosia. Epätosi väite syntyy vaihtamalla kirjan väitteestä yksi asia (esim. „suvuttomasti syntyneillä on **eri** geenit kuin vanhemmilla").
- Yhdistä parit: kirjan s. 38 tehtävän 1 käsitteet (hedelmöitys, siemen, siittiö, parittelu, munasolu, siitepölyhiukkanen, pölytys) ja s. 45 tehtävän 1 käsitteet (evoluutio, muuntelu, sopeutuminen).
- Järjestystehtäviä:
  - suvullinen lisääntyminen eläimellä (parittelu → hedelmöitys → alkio → uusi yksilö)
  - jäniksen suojavärin muuttuminen sukupolvien aikana
  - norppien eriytyminen (yhteinen populaatio → maa kohoaa → Saimaa eristyy → sopeutuminen → kaksi alalajia)
- Kata vähintään nämä:
  - perinnöllisyys ja klooni
  - suvuttoman lisääntymisen 4 tapaa (esimerkki → tapa) sekä suvuttoman lisääntymisen hyödyt ja haitat
  - ulkoinen hedelmöitys (kalat, sammakot) ja sisäinen hedelmöitys (linnut, nisäkkäät, matelijat), alkio, pölytys, siemen
  - jälkeläisten määrä ja hoiva, elinikä ja kuolinsyyt
  - vuokkokalat ja huulikalat: kumpi on ensin koiras, kumpi naaras
  - muuntelu: geenien ja ympäristön aiheuttama muuntelu, ja kumpi periytyy
  - sopeutuma, evoluutio, uuden lajin synty
  - saimaannorppa (tummempi, pienempi, isommat silmät), monimuotoisuus
  - fossiili, sukupuutto, ihminen ja simpanssi 98 %
  - jalostus ja sen haitat, Darwin ja Galápagos, pääskyt
- `explain` on 1–2 lyhyttä lausetta, `page` on tarkka sivu.

**Valmis, kun** `npx tsc --noEmit` menee läpi, ID:t ovat yksilöllisiä, jokaisessa monivalinnassa on 3–4 erilaista vaihtoehtoa ja sivunumerot ovat luvun sivuvälillä.

### T2 – Kysymykset luvuista 9 ja 12 (Sonnet)
**Lähteet:** IMG_8232–8235 (luku 9) ja IMG_8236–8240 (luku 12). Säännöt ja jakauma samat kuin T1:ssä.
**Tuotos:** `src/data/q_kasvit.ts` (noin 35 kysymystä) ja `src/data/q_kalat.ts` (noin 40 kysymystä).
- Kasvit, kata vähintään nämä:
  - kolme pääryhmää ja niiden esimerkit (seinäsammal; kallioimarre, riidenlieko ja metsäkorte; valkovuokko)
  - sanikkaisten jako saniaisiin, lieoihin ja kortteisiin
  - fotosynteesi ja missä se tapahtuu
  - sammalilla ei ole juuria; itiöt
  - vesijohtoputket; ruohovartinen ja puuvartinen kasvi
  - ilmaraot ja haihdutus
  - emi ja hede, ja mitä kumpikin tuottaa
  - hyönteis- ja tuulipölytys esimerkkeineen; hedelmöitys → siemen
  - siementen leviäminen: tuuli (koivu, voikukka), eläinten turkki (takiainen, piharatamo), marjat
  - mehiläisten UV-näkö; raatokukka
  - kasvien reagointi ympäristöön: valo, kosketus, kiitäjäntoukka ja tupakka
- Järjestystehtävä: siemenkasvin lisääntyminen s. 76.
- Kalat, kata vähintään nämä:
  - rusto- ja luukalat esimerkkeineen; vaihtolämpöisyys
  - suomut ja lima; uimarakko (täynnä → kala nousee); suomun vuosirenkaat
  - kidukset ja hengitys
  - aistit, erityisesti kylkiviiva ja hain sähköaisti
  - planktoninsyöjät (muikku, siika) ja pedot
  - **suun muoto ja ravinto**: muikun suu ylöspäin (plankton), siian alaspäin (hyönteistoukat), lahnan torvimainen (pohjaeläimet), made ja viiksisäie (pimeässä), hauki ja piikkimäiset hampaat
  - parvessa uiminen
  - kutu, mäti ja maiti; ulkoinen hedelmöitys; ruskuaispussi
  - sisäinen hedelmöitys (hait, miljoonakalat)
  - uhanalaisuus ja sen syyt (liikakalastus, saastuminen, vesivoimalat); WWF:n liikennevalot
  - ankerias (Sargassomeri, lasiankerias, erittäin uhanalainen); merihevonen (uros kantaa munia)
- Osien tunnistamista **ei tehdä tässä** (se generoidaan kaavioista). Osien *tehtävistä* saa tehdä monivalintoja, esim. „Mikä kalan osa säätelee uimasyvyyttä?".

**Valmis, kun** samat ehdot kuin T1:ssä täyttyvät.

### T3 – Kalalajien kuvat Wikimedia Commonsista (Sonnet)
**Lajit (16):** ahven, kuha, kiiski, särki, lahna, ruutana, salakka, hauki, muikku, siika, kirjolohi, järvitaimen, lohi, made, kampela, ankerias.
Tieteelliset nimet: *Perca fluviatilis, Sander lucioperca, Gymnocephalus cernua, Rutilus rutilus, Abramis brama, Carassius carassius, Alburnus alburnus, Esox lucius, Coregonus albula, Coregonus lavaretus, Oncorhynchus mykiss, Salmo trutta, Salmo salar, Lota lota, Platichthys flesus, Anguilla anguilla.*

1. Hae kuvat Commonsin API:sta `curl`illa:
   `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=<tieteellinen nimi>&gsrlimit=20&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=800&format=json`
   Käytä geneeristä User-Agentia (`-A "kalapeli-school-quiz/1.0"`). **Älä laita siihen nimiä äläkä sähköpostiosoitteita.**
2. Valitse jokaiselle lajille 2–3 kuvaa näillä ehdoilla:
   - kala näkyy **sivulta kokonaan**, ja kuvassa on yksi kala
   - tunnistettava aikuinen yksilö
   - ei piirroksia eikä museon täytettyjä kaloja (kuollut kala neutraalilla taustalla kelpaa)
   - lisenssi on CC0, CC BY, CC BY-SA tai Public Domain

   **Katso jokainen valittu kuva Read-työkalulla ennen kuin hyväksyt sen.** Väärä laji kuvassa pilaa koko harjoituksen.
3. Lataa kuvat scratchpad-kansion latauskansioon (ei projektiin) ja muunna:
   `magick in.jpg -resize 800x500\> -quality 72 public/img/fish/<id>-<n>.webp`. Yksi kuva saa olla enintään noin 120 kt.
4. Kirjoita `src/data/fish.ts` (`Fish[]`, jossa `traits` sisältää 2–3 lyhyttä tuntomerkkiä, esim. ahven: „tummat poikkiraidat", „punaiset vatsa- ja peräevät", „piikikäs selkäevä") ja `src/data/credits.ts` (`{src, credit, license, sourceUrl}[]`). Poista credit-kentästä HTML-tagit.

**Valmis, kun** jokaisella 16 lajilla on vähintään 2 kuvaa, kaikki tiedostot löytyvät, kuvien yhteiskoko on alle 4 Mt ja jokaisella kuvalla on credit-rivi.

### T4 – SVG-kaaviot: kala ja metsätähti (Sonnet, tarkistus pääagentilla)
Mallikuvat ovat `lahteet/IMG_8236.jpg` (kalan rakenne, oikean sivun alaosa) ja `lahteet/IMG_8233.jpg` (metsätähti, oikea sivu). **Piirrä omat kuvat. Älä jäljitä kirjan kuvaa pikselintarkasti.** Tyyli on selkeä ja tasavärinen oppikirjakaavio, jossa on ohuet ääriviivat. Kuvissa ei ole tekstiä.

**`src/diagrams/kala.svg`**: `viewBox="0 0 1000 480"`. Lohikalan muotoinen kala katsoo oikealle, ja sen kylki on avattu kirjan tapaan niin, että sisäelimet näkyvät.
- 17 osaa, ja jokainen osa on oma `<g data-part="…">`-ryhmänsä:
  `pyrstoeva, rasvaeva, selkaeva, peraeva, vatsaeva, rintaeva, kiduskansi, kidukset, kylkiviiva, selkaranka, munuainen, uimarakko, aivot, sydan, maksa, mahalaukku, sukurauhanen`
  (näytettävät nimet: pyrstöevä, rasvaevä (vain lohikaloilla), selkäevä, peräevä, vatsaevä, rintaevä, kiduskansi, kidukset, kylkiviiva, selkäranka, munuainen, uimarakko, aivot, sydän, maksa, mahalaukku, sukurauhanen (mäti)).
- Osien paikat noudattavat kirjan kuvaa: aivot pään yläosassa, kidukset kiduskannen alla (kiduskansi on piirretty puoliksi läpinäkyväksi tai raollaan), sydän kidusten takana alhaalla, maksa sydämen takana, mahalaukku keskellä alhaalla, sukurauhanen mahalaukun takana, uimarakko suuri ja vaalea selkärangan alla, munuainen tumma kaistale selkärangan ja uimarakon välissä, selkäranka nikamarivinä, kylkiviiva katkoviivana kyljessä pyrstöosassa.
- Ruumis, silmä ja suu piirretään ryhmään, jolla **ei** ole `data-part`-attribuuttia, joten niitä ei voi napauttaa.

**`src/diagrams/metsatahti.svg`**: `viewBox="0 0 600 900"`. Metsätähti juurineen.
- 9 osaa (`data-part`-arvot ASCII-muodossa): `kukka, verholehdet, teralehdet, emi, hede, lehti, varsi, juuret, ilmarako`
  (näytettävät nimet: kukka, verholehdet, terälehdet, emi, hede, lehti, varsi, juuret, ilmarako).
- Pääkuvassa kasvi kokonaisena: kukka ylhäällä, lehtikiehkura, varsi ja juuret. Lisäksi kirjan tapaan **kaksi suurennosta ympyrän sisällä**:
  - suurennettu kukka, jossa verholehdet, terälehdet, emi ja heteet erottuvat (`kukka` on pääkuvan kukka kokonaisuutena)
  - ilmarako lehden pinnalla (suuaukon muotoinen rako kahden huulisolun välissä)
- `lehti` on yksi koko lehti (ei kaikki lehdet), jotta kosketusalue on selvä.

**Yhteiset säännöt:**
- Värit tulevat CSS-muuttujista, joille annetaan varavärit, esim. `fill="var(--fish-body, #b9c4c9)"`, jotta kuva näyttää oikealta sekä esikatselussa että tummassa teemassa.
- Pienille osille (aivot, sydän, emi, hede, ilmarako) lisätään ryhmän sisään näkymätön kosketusympyrä: `<circle r="22" fill="transparent" class="hit"/>`. Läpinäkyvä täyttö ottaa napautukset vastaan, `fill="none"` ei ota.
- Mikään kahden osan keskipisteiden väli ei saa olla alle 30 viewBox-yksikköä.
- Kirjoita `src/data/diagrams.ts` (`Diagram[]`). `anchor` on osan sisällä oleva piste, johon merkki tai korostus piirretään. `explain` on osan tehtävä kirjan mukaan, esimerkiksi:
  - kidukset: „hengityselin: happi siirtyy vedestä vereen"
  - uimarakko: „ilmapallo, jolla kala säätelee uimasyvyyttä"
  - kylkiviiva: „aistii veden paineaallot"
  - rasvaevä: „vain lohikaloilla"
  - verholehdet: „suojaavat kukkaa"
  - terälehdet: „houkuttelevat hyönteisiä"
  - emi: „tuottaa munasoluja"
  - hede: „tuottaa siitepölyä"
  - lehti: „fotosynteesi ja veden haihdutus"
  - varsi: „nostaa lehdet valoon ja kuljettaa vettä, ravinteita ja sokeria"
  - juuret: „kiinnittävät kasvin ja ottavat vettä ja ravinteita"
  - ilmarako: „vesi haihtuu ja kaasut vaihtuvat"
- **Esikatsele ja tarkista:** `magick src/diagrams/kala.svg /tmp-scratch/kala.png` (scratchpadiin) ja katso tulos Read-työkalulla. Jos ImageMagick ei renderöi `var()`-värejä, varavärit riittävät. Jos se ei renderöi lainkaan, käytä komentoa `qlmanage -t -s 1000 -o <scratch> kala.svg`. Tee lisäksi tarkistuskuva, jossa jokainen anchor on merkitty punaisella pisteellä, ja varmista, että piste on oikean osan päällä.

**Valmis, kun** molemmat kuvat ovat tunnistettavia ja esikatselussa siistejä, `data-part`-arvot vastaavat täsmälleen tiedostoa `diagrams.ts` (testi `tests/diagrams.test.ts` lukee SVG:n `?raw`-muodossa ja vertaa regexillä), ankkurit osuvat oikeisiin osiin ja SVG:ssä ei ole `<text>`-elementtejä. **Pääagentti katsoo kuvat ennen kuin T4 hyväksytään.**

### T5 – Pelimoottori (Sonnet)
Puhtaat funktiot hakemistoon `src/engine/`, ja kaikille vitest-testit.
- `shuffle.ts`: `shuffle<T>(arr, rng?)` (Fisher–Yates) ja `sample<T>(arr, n, rng?)`. RNG on injektoitavissa, jotta testit ovat deterministisiä.
- `generate.ts`:
  - `fishQuestions(fish: Fish[], rng?)`:
    - Jokaisesta kuvasta tehdään `fishName`: 4 vaihtoehtoa, eli oikea ja 3 harhaa, joista **vähintään 1 on samasta heimosta**, jos heimossa on muita lajeja.
    - Jokaisesta lajista tehdään `fishPick`: 4 kuvaa eri lajeista, joista 1–2 samasta heimosta.
    - Jokaisesta lajista tehdään lisäksi `fishFamily`.
    - Harhat arvotaan uudelleen joka kerta, kun kysymys tulee eteen, mutta ID pysyy samana.
  - `diagramQuestions(diagrams: Diagram[], rng?)`: jokaisesta osasta `diagramIdentify` (4 vaihtoehtoa saman kaavion osista) ja `diagramTap`.
  - `explain` generoidaan, esim. „Kuha kuuluu ahvenkaloihin. Tuntomerkit: …" tai „Uimarakko: ilmapallo, jolla …".
- `leitner.ts`:
  - Lokerot 1–5. Väärä vastaus vie lokeroon 1, oikea nostaa yhden lokeron ylös.
  - `pickForRound(all, state, n=12, topics?, rng?)` painottaa lokeroita näin: 1 ×8, 2 ×4, 3 ×2, 4 ×1, 5 ×0,5. Uudet kysymykset ovat lokerossa 1.
  - Samalla kierroksella ei ole samaa ID:tä kahdesti, eikä samasta kalasta tule enempää kuin 2 kysymystä.
  - Sekoituskierroksella yksikään aihe ei saa viedä yli puolta kysymyksistä.
- `storage.ts`: `load()` ja `save(state)`, avain `kalapeli.v1`. Kaikki on try/catchin sisällä, ja virheen sattuessa palautetaan oletustila. Tila: `{ boxes: Record<id, 1..5>, stats: Record<TopicId,{seen,correct}>, bestStreak: number }`.
- `session.ts`: kierroksen reducer, joka kulkee `question → feedback → … → result`. Vastaukset kirjataan muodossa `{id, correct}`.
  - Pisteet: oikea vastaus 10, ja putken neljännestä peräkkäisestä oikeasta alkaen +5 jokaisesta.
  - Tuloksessa näytetään pisteet, oikeiden määrä ja paras putki.
- **Kierrostyypit:** „Sekoitus" (kaikki aiheet), yksi aihe, ja „Kertaa virheet" (vain lokero 1; nappi on pois käytöstä, jos lokero on tyhjä).

**Valmis, kun** `npx vitest run` menee läpi. Testien pitää kattaa vähintään:
- harhoissa ei ole duplikaatteja eikä oikeaa vastausta toista kertaa
- samaa heimoa koskeva sääntö
- Leitner-siirtymät
- ei duplikaatteja samalla kierroksella
- storage kestää rikkinäisen JSONin

### T6 – Käyttöliittymä (Sonnet)
- **Mobiili ensin.**
  - Leveys 320–1024 px, 16 px sivumarginaali, ei vaakasuuntaista vieritystä.
  - iPadilla sisältö keskitetään, maksimileveys on noin 720 px, ja kuvavalinnat ovat 2×2-ruudukossa.
  - Kosketusalueet ovat vähintään 48 px korkeita, eikä mikään toiminto perustu hoveriin.
  - `touch-action: manipulation`, `env(safe-area-inset-*)` ja `-webkit-tap-highlight-color: transparent`.
  - Kun peli on avattu kotinäytöltä (standalone-tila), yläreunan turva-alue huomioidaan.
- **Värit** määritellään tokeneina `:root`issa, ja tumma teema tehdään `@media (prefers-color-scheme: dark)` -säännöllä. `body`lle annetaan oma taustaväri. Kaavioiden värit (`--fish-body` jne.) määritellään molempiin teemoihin. Fonttina järjestelmäfontti.
- **Näkymät:**
  - *Home*: otsikko, aihekortit (emoji, nimi, osaamispalkki = oikein/nähty), napit „Sekoitus" ja „Kertaa virheet (n)", ja alareunassa linkit „Kuvien tekijät" ja „Nollaa edistyminen" (vahvistuksen kanssa).
  - *Round*:
    - yläreunassa edistyminen (5/12), pisteet, putki 🔥 ja ✕-nappi, josta pääsee takaisin etusivulle
    - vastauksen jälkeen *Feedback*-paneeli: ✅/❌, oikea vastaus, `explain`, „Kirja s. N" ja iso „Seuraava"-nappi
  - *Result*: pisteet, oikeat/12, paras putki, lista väärin menneistä (kysymys ja oikea vastaus) sekä napit „Uusi kierros" ja „Etusivulle".
  - *Credits*: Wikimedia-kuvien tekijät, lisenssit ja linkit sekä maininta, että kysymykset perustuvat koulun biologian oppikirjaan.
- **`DiagramView`** (yhteinen komponentti):
  - Renderöi SVG:n inline-elementtinä. Propsit: `diagramId`, `highlight?: partId`, `marks?: {partId, kind:'correct'|'wrong'}[]`, `onTap?: (partId)=>void`.
  - Lisää ja poistaa luokat `.is-highlight`, `.is-correct` ja `.is-wrong` oikeille `[data-part]`-ryhmille `useEffect`illä.
  - Korostus: osan täyttö accent-värillä ja sykkivä ääriviiva, sekä lisäksi rengas `anchor`-pisteeseen, jotta pienetkin osat erottuvat.
  - SVG skaalautuu säiliön levyiseksi (`width:100%; height:auto`), ja kuva on aina kokonaan näkyvissä. Metsätähti on korkea kuva, joten sen maksimikorkeus on 60vh.
- **Kysymyskomponentit:**
  - `MultipleChoice`: vaihtoehdot sekoitetaan kerran (`useMemo`). Napautus lukitsee vastauksen, ja oikea ja väärä vaihtoehto väritetään.
  - `TrueFalse`: kaksi isoa nappia, „Totta" ja „Tarua".
  - `MatchPairs`: kaksi saraketta, jotka sekoitetaan erikseen. Napautetaan ensin vasemmalta ja sitten oikealta. Oikea pari lukittuu vihreäksi, väärä välähtää punaisena. Kysymys on oikein, jos virheitä on enintään 1. Ei raahausta.
  - `OrderSteps`: vaiheet näytetään sekoitettuina. Napautettu vaihe siirtyy järjestyksessä seuraavaksi, ja uudelleen napauttamalla sen saa takaisin. Lopuksi „Tarkista"-nappi, ja väärät kohdat korostetaan.
  - `ImagePick`:
    - fishName: kuva (maksimikorkeus 40vh, `object-fit: contain`) ja 4 nimeä
    - fishPick: 4 kuvaa ruudukossa; kuvasolun korkeus on kiinteä (`aspect-ratio: 8/5`), ettei asettelu hypi
  - `DiagramIdentify`: `DiagramView` ja `highlight=partId` sekä 4 nimeä.
  - `DiagramTap`: kehote „Napauta: kiduskansi" ja `DiagramView` sekä `onTap`. Väärän napautuksen jälkeen näytetään, mikä osa napautettiin (punainen) ja mikä olisi ollut oikea (vihreä).
- `<title>` on „Biologian kertauspeli".

**Valmis, kun** `npm run build` ja `npx tsc --noEmit` menevät läpi ja luvun 5 tarkistuslista on käyty läpi `npm run dev`illä.

### T7 – Tarkistus ja julkaisu (pääagentti)
1. Aja `tests/data.test.ts`, joka tarkistaa:
   - ID:t ovat yksilöllisiä
   - monivalinnoissa on 3–4 vaihtoehtoa ilman duplikaatteja
   - `page` on aiheen sivuvälillä
   - jokainen `img/...`-polku löytyy hakemistosta `public/`
   - jokaisella kalakuvalla on credit-rivi
   - kaavioiden data ja SVG vastaavat toisiaan

   Lue lisäksi pistokokeena noin 20 kysymystä ja vertaa niitä kirjan sivuihin.
2. Käy luvun 5 tarkistuslista läpi selaimessa mobiilinäkymässä.
3. **`.github/workflows/deploy.yml`**: Node 22, `npm ci`, `npm test -- --run`, `npm run build`, `actions/upload-pages-artifact` (`dist`) ja `actions/deploy-pages`. Liipaisin on push `main`-haaraan.
4. Luo repo: `gh repo create mieky/kalapeli --public --source . --push`. **Tarkista ennen pushia `git ls-files`:llä, ettei kirjan kuvia ole mukana.** Ota sitten Pages käyttöön lähteenä Actions: `gh api -X POST repos/mieky/kalapeli/pages -f build_type=workflow`.
5. Odota, että workflow menee läpi (`gh run watch`), ja avaa `https://mieky.github.io/kalapeli/`.
6. Lähetä käyttäjälle linkki ja ohje iPhonelle: Safari → Jaa → Lisää Koti-valikkoon.

---

## 5. Tarkistuslista käsin testattavaksi

- [ ] iPhone-koko (375×667 ja 390×844): ei vaakasuuntaista vieritystä, napit ulottuvilla, kalakuva näkyy kokonaan.
- [ ] iPad (820×1180, myös vaakatasossa): sisältö keskellä ja 2×2-ruudukot.
- [ ] Jokainen kysymystyyppi on pelattu sekä oikein että väärin.
- [ ] DiagramTap: jokaisen osan (myös aivojen, sydämen, emin ja ilmaraon) voi napauttaa sormella, eikä naapuriosa tule valituksi vahingossa.
- [ ] Tumma teema: kaaviot ja tekstit erottuvat.
- [ ] „Kertaa virheet" sisältää juuri väärin menneet kysymykset, ja tila säilyy sivun uudelleenlatauksen jälkeen.
- [ ] Yksityinen selaustila: peli toimii, tila vain nollautuu.
- [ ] Credits-sivulla on kaikki kalakuvat.
- [ ] Kotinäytölle lisätty peli avautuu ilman selaimen palkkeja ja toimii lentotilassa.

## 6. Agenttien työnjako

| Tehtävä | Malli | Rinnakkain |
|---|---|---|
| T0 Pohja | pääagentti | – |
| T1 Luvut 4–5 | Sonnet | ✓ |
| T2 Luvut 9 ja 12 | Sonnet | ✓ |
| T3 Kalakuvat | Sonnet | ✓ |
| T4 SVG-kaaviot | Sonnet (pääagentti tarkistaa; jos laatu ei riitä, pääagentti korjaa) | ✓ |
| T5 Moottori | Sonnet | ✓ |
| T6 Käyttöliittymä | Sonnet (T5:n jälkeen) | – |
| T7 Tarkistus ja julkaisu | pääagentti | – |

Jokaiselle aliagentille annetaan:
- tämä tiedosto
- oman tehtävän numero
- sääntö „älä muuta tiedostoa `src/types.ts` äläkä muiden tehtävien tiedostoja"
- tehtävän „Valmis, kun" -ehdot, jotka agentin on tarkistettava ennen raportointia

Aliagentit eivät tee committeja. Pääagentti committaa jokaisen hyväksytyn tehtävän.

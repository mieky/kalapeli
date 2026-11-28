import type { Diagram } from '../types';

// Anchors are in the SVG viewBox coordinates, and each lies inside its own part.
export const diagrams: Diagram[] = [
  {
    id: 'kala',
    topic: 'kalan_osat',
    page: 97,
    parts: [
      { id: 'pyrstoeva', name: 'pyrstöevä', explain: 'työntää kalaa eteenpäin ja ohjaa uintia', anchor: { x: 120, y: 240 } },
      { id: 'rasvaeva', name: 'rasvaevä', explain: 'vain lohikaloilla', anchor: { x: 276, y: 192 } },
      { id: 'selkaeva', name: 'selkäevä', explain: 'pitää kalan pystyasennossa ja vakaana uidessa', anchor: { x: 585, y: 112 } },
      { id: 'peraeva', name: 'peräevä', explain: 'pitää kalan vakaana uidessa', anchor: { x: 375, y: 352 } },
      { id: 'vatsaeva', name: 'vatsaevä', explain: 'auttaa tasapainottamaan ja ohjaamaan kalaa', anchor: { x: 632, y: 390 } },
      { id: 'rintaeva', name: 'rintaevä', explain: 'ohjaa kalaa ja auttaa jarruttamaan ja kääntymään', anchor: { x: 848, y: 352 } },
      { id: 'kiduskansi', name: 'kiduskansi', explain: 'suojaa kiduksia', anchor: { x: 878, y: 262 } },
      { id: 'kidukset', name: 'kidukset', explain: 'hengityselin: happi siirtyy vedestä vereen', anchor: { x: 806, y: 248 } },
      { id: 'kylkiviiva', name: 'kylkiviiva', explain: 'aistii veden paineaallot', anchor: { x: 272, y: 239 } },
      { id: 'selkaranka', name: 'selkäranka', explain: 'sisäinen tukiranka, joka tukee kalan vartaloa', anchor: { x: 440, y: 186.5 } },
      { id: 'munuainen', name: 'munuainen', explain: 'puhdistaa verta ja poistaa nesteitä ja jätteitä kehosta', anchor: { x: 600, y: 207.5 } },
      { id: 'uimarakko', name: 'uimarakko', explain: 'ilmapallo, jolla kala säätelee uimasyvyyttä', anchor: { x: 580, y: 246 } },
      { id: 'aivot', name: 'aivot', explain: 'ohjaavat kalan toimintaa ja käsittelevät aistitiedon', anchor: { x: 903, y: 209 } },
      { id: 'sydan', name: 'sydän', explain: 'pumppaa verta kiertämään kalan kehossa', anchor: { x: 808, y: 326 } },
      { id: 'maksa', name: 'maksa', explain: 'osallistuu ravinnon käsittelyyn ja varastoi energiaa', anchor: { x: 742, y: 310 } },
      { id: 'mahalaukku', name: 'mahalaukku', explain: 'ruoansulatuselin, jossa ravinto alkaa sulaa', anchor: { x: 640, y: 310 } },
      { id: 'sukurauhanen', name: 'sukurauhanen (mäti)', explain: 'tuottaa sukusoluja: naaraalla mätiä ja koiraalla maitia', anchor: { x: 475, y: 310 } },
    ],
  },
  {
    id: 'metsatahti',
    topic: 'kasvin_osat',
    page: 75,
    parts: [
      { id: 'kukka', name: 'kukka', explain: 'tuottaa siemeniä', anchor: { x: 250, y: 108 } },
      { id: 'verholehdet', name: 'verholehdet', explain: 'suojaavat kukkaa', anchor: { x: 392, y: 232 } },
      { id: 'teralehdet', name: 'terälehdet', explain: 'houkuttelevat hyönteisiä kukkaan', anchor: { x: 392, y: 200 } },
      { id: 'emi', name: 'emi', explain: 'tuottaa munasoluja', anchor: { x: 450, y: 185 } },
      { id: 'hede', name: 'hede', explain: 'tuottaa siitepölyä', anchor: { x: 416, y: 141 } },
      { id: 'lehti', name: 'lehti', explain: 'toimii fotosynteesin tapahtumapaikkana ja haihduttaa vettä', anchor: { x: 330, y: 335 } },
      { id: 'varsi', name: 'varsi', explain: 'nostaa lehdet valoon ja kuljettaa vettä, ravinteita ja sokeria', anchor: { x: 248, y: 470 } },
      { id: 'juuret', name: 'juuret', explain: 'kiinnittävät kasvin maahan ja ottavat maasta vettä ja ravinteita', anchor: { x: 250, y: 740 } },
      { id: 'ilmarako', name: 'ilmarako', explain: 'vesi haihtuu ja kaasut vaihtuvat', anchor: { x: 450, y: 735 } },
    ],
  },
];

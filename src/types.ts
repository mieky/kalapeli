export type TopicId = 'lisaantyminen' | 'evoluutio' | 'kasvit' | 'kalat' | 'kalalajit' | 'kalan_osat' | 'kasvin_osat';

export interface Topic { id: TopicId; title: string; emoji: string; pages: string; }

interface Base {
  id: string;            // yksilöllinen ja pysyvä, esim. 'lis-012'
  topic: TopicId;
  page: number;          // kirjan sivu, jolta vastaus löytyy
  explain: string;       // 1–2 lausetta, miksi vastaus on oikein
}

export interface MCQuestion extends Base {
  type: 'mc';
  prompt: string;
  choices: string[];     // 3–4 vaihtoehtoa; choices[0] on AINA oikea (UI sekoittaa)
  image?: string;        // valinnainen polku public/-hakemiston alla
}

export interface TFQuestion extends Base {
  type: 'tf';
  statement: string;
  answer: boolean;
}

export interface MatchQuestion extends Base {
  type: 'match';
  prompt: string;
  pairs: [string, string][];       // 4–6 paria [vasen, oikea]; UI näyttää enintään 5
}

export interface OrderQuestion extends Base {
  type: 'order';
  prompt: string;
  steps: string[];                 // oikeassa järjestyksessä, 3–6 vaihetta
}

export type StaticQuestion = MCQuestion | TFQuestion | MatchQuestion | OrderQuestion;

// --- Kalalajit ---
export type FishFamily = 'ahvenkalat' | 'sarkikalat' | 'haukikalat' | 'lohikalat' | 'turskakalat' | 'kampelat' | 'ankeriaat';
export interface FishImage { src: string; credit: string; license: string; sourceUrl: string; }
export interface Fish {
  id: string;
  name: string;
  family: FishFamily;
  familyName: string;
  traits: string[];
  images: FishImage[];
}

// --- SVG-kaaviot ---
export interface DiagramPart {
  id: string;            // sama kuin SVG:n data-part
  name: string;
  explain: string;
  anchor: { x: number; y: number };  // viewBox-koordinaateissa
}
export interface Diagram {
  id: 'kala' | 'metsatahti';
  topic: 'kalan_osat' | 'kasvin_osat';
  page: number;
  parts: DiagramPart[];
}

// --- Generoidut kysymykset ---
export type GeneratedQuestion =
  | { type: 'fishName';  id: string; topic: 'kalalajit'; page: 102; fishId: string; imageIdx: number; choices: string[]; explain: string }
  | { type: 'fishPick';  id: string; topic: 'kalalajit'; page: 102; fishId: string; choices: { fishId: string; imageIdx: number }[]; explain: string }
  | { type: 'fishFamily';id: string; topic: 'kalalajit'; page: 102; fishId: string; choices: string[]; explain: string }
  | { type: 'diagramIdentify'; id: string; topic: 'kalan_osat' | 'kasvin_osat'; page: number; diagramId: Diagram['id']; partId: string; choices: string[]; explain: string }
  | { type: 'diagramTap';      id: string; topic: 'kalan_osat' | 'kasvin_osat'; page: number; diagramId: Diagram['id']; partId: string; explain: string };

export type Question = StaticQuestion | GeneratedQuestion;

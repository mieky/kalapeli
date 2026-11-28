export type TopicId = 'lisaantyminen' | 'evoluutio' | 'kasvit' | 'kalat' | 'kalalajit' | 'kalan_osat' | 'kasvin_osat';

export interface Topic { id: TopicId; title: string; emoji: string; pages: string; chapter: number; }

interface Base {
  id: string;            // unique and stable, e.g. 'lis-012'
  topic: TopicId;
  page: number;          // book page where the answer can be found
  explain: string;       // 1–2 sentences on why the answer is correct
}

export interface MCQuestion extends Base {
  type: 'mc';
  prompt: string;
  choices: string[];     // 3–4 options; choices[0] is ALWAYS the correct one (the UI shuffles)
  image?: string;        // optional path under the public/ directory
}

export interface TFQuestion extends Base {
  type: 'tf';
  statement: string;
  answer: boolean;
}

export interface MatchQuestion extends Base {
  type: 'match';
  prompt: string;
  pairs: [string, string][];       // 4–6 pairs [left, right]; the UI shows at most 5
}

export interface OrderQuestion extends Base {
  type: 'order';
  prompt: string;
  steps: string[];                 // in the correct order, 3–6 steps
}

export type StaticQuestion = MCQuestion | TFQuestion | MatchQuestion | OrderQuestion;

// --- Fish species ---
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

// --- SVG diagrams ---
export interface DiagramPart {
  id: string;            // same as the SVG data-part
  name: string;
  explain: string;
  anchor: { x: number; y: number };  // in viewBox coordinates
}
export interface Diagram {
  id: 'kala' | 'metsatahti';
  topic: 'kalan_osat' | 'kasvin_osat';
  page: number;
  parts: DiagramPart[];
}

// --- Generated questions ---
export type GeneratedQuestion =
  | { type: 'fishName';  id: string; topic: 'kalalajit'; page: 102; fishId: string; imageIdx: number; choices: string[]; explain: string }
  | { type: 'fishPick';  id: string; topic: 'kalalajit'; page: 102; fishId: string; choices: { fishId: string; imageIdx: number }[]; explain: string }
  | { type: 'fishFamily';id: string; topic: 'kalalajit'; page: 102; fishId: string; choices: string[]; explain: string }
  | { type: 'diagramIdentify'; id: string; topic: 'kalan_osat' | 'kasvin_osat'; page: number; diagramId: Diagram['id']; partId: string; choices: string[]; explain: string }
  | { type: 'diagramTap';      id: string; topic: 'kalan_osat' | 'kasvin_osat'; page: number; diagramId: Diagram['id']; partId: string; explain: string };

export type Question = StaticQuestion | GeneratedQuestion;

import type { Diagram, DiagramPart, Fish, GeneratedQuestion, Question } from '../types';
import { sample, shuffle, type Rng } from './shuffle';

type FishName = Extract<GeneratedQuestion, { type: 'fishName' }>;
type FishPick = Extract<GeneratedQuestion, { type: 'fishPick' }>;
type FishFamilyQ = Extract<GeneratedQuestion, { type: 'fishFamily' }>;
type DiagramIdentify = Extract<GeneratedQuestion, { type: 'diagramIdentify' }>;
type DiagramTap = Extract<GeneratedQuestion, { type: 'diagramTap' }>;

const cap = (s: string): string => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

function fishExplain(f: Fish): string {
  const traits = f.traits.length > 0 ? ` Tuntomerkit: ${f.traits.join(', ')}.` : '';
  return `${cap(f.name)} kuuluu ${familyIllative(f.familyName)}.${traits}`;
}

/** "ahvenkalat" -> "ahvenkaloihin" */
function familyIllative(n: string): string {
  if (n.endsWith('kalat')) return n.slice(0, -5) + 'kaloihin';
  if (n.endsWith('at')) return n.slice(0, -2) + 'oihin';
  return n;
}

/** Picks count distractors: minSame–maxSame from the same family (if there are any), the rest from other families. */
function pickDistractors(correct: Fish, all: readonly Fish[], count: number, minSame: number, maxSame: number, rng: Rng): Fish[] {
  const others = all.filter(f => f.id !== correct.id);
  const same = shuffle(others.filter(f => f.family === correct.family), rng);
  const diff = shuffle(others.filter(f => f.family !== correct.family), rng);
  let k = minSame + Math.floor(rng() * (maxSame - minSame + 1));
  k = Math.max(k, count - diff.length);
  k = Math.min(k, same.length, count);
  return [...same.slice(0, k), ...diff.slice(0, count - k)];
}

export function makeFishName(f: Fish, imageIdx: number, all: readonly Fish[], rng: Rng = Math.random): FishName {
  // names are unique
  const pool = all.filter(x => x.name !== f.name);
  const uniq = Array.from(new Map(pool.map(x => [x.name, x])).values());
  const d = pickDistractors(f, uniq, 3, 1, 3, rng);
  return {
    type: 'fishName',
    id: `fn-${f.id}-${imageIdx}`,
    topic: 'kalalajit',
    page: 102,
    fishId: f.id,
    imageIdx,
    choices: [f.name, ...d.map(x => x.name)],
    explain: fishExplain(f),
  };
}

export function makeFishPick(f: Fish, all: readonly Fish[], rng: Rng = Math.random): FishPick {
  const d = pickDistractors(f, all, 3, 1, 2, rng);
  const img = (x: Fish) => ({ fishId: x.id, imageIdx: x.images.length > 0 ? Math.floor(rng() * x.images.length) : 0 });
  return {
    type: 'fishPick',
    id: `fp-${f.id}`,
    topic: 'kalalajit',
    page: 102,
    fishId: f.id,
    choices: [f, ...d].map(img),
    explain: fishExplain(f),
  };
}

export function makeFishFamily(f: Fish, all: readonly Fish[], rng: Rng = Math.random): FishFamilyQ {
  const names = Array.from(new Set(all.filter(x => x.familyName !== f.familyName).map(x => x.familyName)));
  return {
    type: 'fishFamily',
    id: `ff-${f.id}`,
    topic: 'kalalajit',
    page: 102,
    fishId: f.id,
    choices: [f.familyName, ...sample(names, 3, rng)],
    explain: fishExplain(f),
  };
}

export function makeDiagramIdentify(d: Diagram, part: DiagramPart, rng: Rng = Math.random): DiagramIdentify {
  const others = d.parts.filter(p => p.id !== part.id).map(p => p.name).filter(n => n !== part.name);
  return {
    type: 'diagramIdentify',
    id: `di-${d.id}-${part.id}`,
    topic: d.topic,
    page: d.page,
    diagramId: d.id,
    partId: part.id,
    choices: [part.name, ...sample(Array.from(new Set(others)), 3, rng)],
    explain: `${cap(part.name)}: ${part.explain}`,
  };
}

export function makeDiagramTap(d: Diagram, part: DiagramPart): DiagramTap {
  return {
    type: 'diagramTap',
    id: `dt-${d.id}-${part.id}`,
    topic: d.topic,
    page: d.page,
    diagramId: d.id,
    partId: part.id,
    explain: `${cap(part.name)}: ${part.explain}`,
  };
}

/** fishName (from each image), fishPick and fishFamily (from each species). */
export function fishQuestions(fish: readonly Fish[], rng: Rng = Math.random): GeneratedQuestion[] {
  const out: GeneratedQuestion[] = [];
  for (const f of fish) {
    f.images.forEach((_, i) => out.push(makeFishName(f, i, fish, rng)));
    out.push(makeFishPick(f, fish, rng));
    out.push(makeFishFamily(f, fish, rng));
  }
  return out;
}

/** diagramIdentify and diagramTap from each part. */
export function diagramQuestions(diagrams: readonly Diagram[], rng: Rng = Math.random): GeneratedQuestion[] {
  const out: GeneratedQuestion[] = [];
  for (const d of diagrams) {
    for (const p of d.parts) {
      out.push(makeDiagramIdentify(d, p, rng));
      out.push(makeDiagramTap(d, p));
    }
  }
  return out;
}

/** Re-rolls the distractors of a generated question; the ID stays the same. Static ones are returned as is. */
export function regenerateQuestion(q: Question, fish: readonly Fish[], diagrams: readonly Diagram[], rng: Rng = Math.random): Question {
  switch (q.type) {
    case 'fishName': {
      const f = fish.find(x => x.id === q.fishId);
      return f ? makeFishName(f, q.imageIdx, fish, rng) : q;
    }
    case 'fishPick': {
      const f = fish.find(x => x.id === q.fishId);
      return f ? makeFishPick(f, fish, rng) : q;
    }
    case 'fishFamily': {
      const f = fish.find(x => x.id === q.fishId);
      return f ? makeFishFamily(f, fish, rng) : q;
    }
    case 'diagramIdentify': {
      const d = diagrams.find(x => x.id === q.diagramId);
      const p = d?.parts.find(x => x.id === q.partId);
      return d && p ? makeDiagramIdentify(d, p, rng) : q;
    }
    default:
      return q;
  }
}

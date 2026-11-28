import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { Diagram, Fish, FishFamily, Question, StaticQuestion } from '../src/types';
import { mulberry32, sample, shuffle } from '../src/engine/shuffle';
import { diagramQuestions, fishQuestions, regenerateQuestion } from '../src/engine/generate';
import { applyAnswer, applyRound, mistakes, pickForRound, pickMistakesRound } from '../src/engine/leitner';
import { STORAGE_KEY, emptyState, load, reset, save } from '../src/engine/storage';
import { correctCount, sessionReducer, startSession, wrongQuestions } from '../src/engine/session';
import type { SessionAction, SessionState } from '../src/engine/session';
import { buildBank, regenerate } from '../src/engine/bank';

function mkFish(id: string, family: FishFamily, familyName: string): Fish {
  return {
    id, name: id, family, familyName, traits: ['a', 'b'],
    images: [1, 2].map(i => ({ src: `img/${id}${i}.webp`, credit: 'c', license: 'l', sourceUrl: 'u' })),
  };
}
const fish: Fish[] = [
  mkFish('ahven', 'ahvenkalat', 'ahvenkalat'), mkFish('kuha', 'ahvenkalat', 'ahvenkalat'),
  mkFish('sarki', 'sarkikalat', 'särkikalat'), mkFish('lahna', 'sarkikalat', 'särkikalat'),
  mkFish('lohi', 'lohikalat', 'lohikalat'), mkFish('muikku', 'lohikalat', 'lohikalat'),
];
const diagram: Diagram = {
  id: 'kala', topic: 'kalan_osat', page: 97,
  parts: ['kiduskansi', 'uimarakko', 'selkaevä', 'suomut', 'kylkiviiva'].map((id, i) => ({
    id, name: id, explain: `selitys ${id}`, anchor: { x: i, y: i },
  })),
};

function staticQ(id: string, topic: StaticQuestion['topic']): StaticQuestion {
  return { type: 'tf', id, topic, page: 33, explain: 'x', statement: 's', answer: true };
}

describe('shuffle', () => {
  it('säilyttää alkiot, ei muuta alkuperäistä, on deterministinen siemenellä', () => {
    const src = [1, 2, 3, 4, 5, 6];
    const a = shuffle(src, mulberry32(1));
    expect([...a].sort()).toEqual(src);
    expect(src).toEqual([1, 2, 3, 4, 5, 6]);
    expect(shuffle(src, mulberry32(1))).toEqual(a);
  });
  it('sample palauttaa n uniikkia', () => {
    const s = sample([1, 2, 3, 4, 5], 3, mulberry32(2));
    expect(new Set(s).size).toBe(3);
    expect(sample([1, 2], 5)).toHaveLength(2);
  });
});

describe('generate', () => {
  it('fishName: 4 uniikkia vaihtoehtoa, oikea ensin vain kerran, vähintään 1 samasta heimosta', () => {
    for (let seed = 0; seed < 50; seed++) {
      const qs = fishQuestions(fish, mulberry32(seed)).filter(q => q.type === 'fishName');
      expect(qs).toHaveLength(12);
      for (const q of qs) {
        if (q.type !== 'fishName') continue;
        const f = fish.find(x => x.id === q.fishId)!;
        expect(q.choices).toHaveLength(4);
        expect(new Set(q.choices).size).toBe(4);
        expect(q.choices[0]).toBe(f.name);
        expect(q.choices.slice(1)).not.toContain(f.name);
        const sameFam = q.choices.slice(1).filter(n => fish.find(x => x.name === n)!.family === f.family);
        expect(sameFam.length).toBeGreaterThanOrEqual(1);
      }
    }
  });
  it('fishName: ilman heimotovereita ei kaadu', () => {
    const lonely = [mkFish('a', 'ahvenkalat', 'ahvenkalat'), mkFish('b', 'lohikalat', 'lohikalat'),
      mkFish('c', 'sarkikalat', 'särkikalat'), mkFish('d', 'kampelat', 'kampelat')];
    const q = fishQuestions(lonely, mulberry32(3)).find(x => x.type === 'fishName');
    expect(q && q.type === 'fishName' && new Set(q.choices).size).toBe(4);
  });
  it('fishPick: 4 eri lajia, 1–2 samasta heimosta, oikea ensin', () => {
    for (let seed = 0; seed < 50; seed++) {
      for (const q of fishQuestions(fish, mulberry32(seed))) {
        if (q.type !== 'fishPick') continue;
        const f = fish.find(x => x.id === q.fishId)!;
        expect(q.choices).toHaveLength(4);
        expect(q.choices[0]!.fishId).toBe(f.id);
        expect(new Set(q.choices.map(c => c.fishId)).size).toBe(4);
        const same = q.choices.slice(1).filter(c => fish.find(x => x.id === c.fishId)!.family === f.family).length;
        expect(same).toBeGreaterThanOrEqual(1);
        expect(same).toBeLessThanOrEqual(2);
        for (const c of q.choices) expect(c.imageIdx).toBeLessThan(2);
      }
    }
  });
  it('fishFamily: oikea heimo ensin, ei duplikaatteja', () => {
    for (const q of fishQuestions(fish, mulberry32(4))) {
      if (q.type !== 'fishFamily') continue;
      const f = fish.find(x => x.id === q.fishId)!;
      expect(q.choices[0]).toBe(f.familyName);
      expect(new Set(q.choices).size).toBe(q.choices.length);
      expect(q.choices).toHaveLength(3); // the fixture has only 3 families
    }
  });
  it('ID:t ovat deterministisiä ja uniikkeja; selitys sisältää heimon', () => {
    const a = fishQuestions(fish, mulberry32(1)).map(q => q.id);
    const b = fishQuestions(fish, mulberry32(99)).map(q => q.id);
    expect(a).toEqual(b);
    expect(new Set(a).size).toBe(a.length);
    expect(a).toContain('fn-ahven-0');
    expect(a).toContain('fp-kuha');
    expect(a).toContain('ff-lohi');
    const ex = fishQuestions(fish, mulberry32(1)).find(q => q.id === 'ff-kuha')!.explain;
    expect(ex).toBe('Kuha kuuluu ahvenkaloihin. Tuntomerkit: a, b.');
  });
  it('harhat arvotaan uudelleen, ID pysyy', () => {
    const q = fishQuestions(fish, mulberry32(1)).find(x => x.id === 'fn-ahven-0')!;
    const seen = new Set<string>();
    for (let s = 0; s < 30; s++) {
      const r = regenerateQuestion(q, fish, [diagram], mulberry32(s));
      expect(r.id).toBe(q.id);
      if (r.type === 'fishName') seen.add(r.choices.join('|'));
    }
    expect(seen.size).toBeGreaterThan(1);
  });
  it('diagramQuestions: 4 uniikkia vaihtoehtoa saman kaavion osista, oikea ensin', () => {
    const qs = diagramQuestions([diagram], mulberry32(1));
    expect(qs).toHaveLength(10);
    const names = diagram.parts.map(p => p.name);
    for (const q of qs) {
      if (q.type === 'diagramIdentify') {
        expect(q.choices).toHaveLength(4);
        expect(new Set(q.choices).size).toBe(4);
        expect(q.choices[0]).toBe(q.partId);
        for (const c of q.choices) expect(names).toContain(c);
        expect(q.id).toBe(`di-kala-${q.partId}`);
      } else if (q.type === 'diagramTap') {
        expect(q.id).toBe(`dt-kala-${q.partId}`);
      }
    }
    expect(qs.find(q => q.id === 'dt-kala-uimarakko')!.explain).toBe('Uimarakko: selitys uimarakko');
  });
});

describe('leitner', () => {
  it('siirtymät: väärä -> 1, oikea +1, katto 5, uusi oikein -> 2, immutaabeli', () => {
    const s0 = emptyState();
    const s1 = applyAnswer(s0, 'x', true);
    expect(s1.boxes.x).toBe(2);
    expect(s0.boxes).toEqual({});
    let s = s1;
    for (let i = 0; i < 10; i++) s = applyAnswer(s, 'x', true);
    expect(s.boxes.x).toBe(5);
    expect(applyAnswer(s, 'x', false).boxes.x).toBe(1);
    expect(applyAnswer(s0, 'y', false).boxes.y).toBe(1);
    const t = applyAnswer(s0, 'z', true, 'kalat');
    expect(t.stats.kalat).toEqual({ seen: 1, correct: 1 });
    expect(s0.stats.kalat).toEqual({ seen: 0, correct: 0 });
  });
  it('mistakes: vain nähdyt lokerossa 1', () => {
    const all = [staticQ('a', 'kalat'), staticQ('b', 'kalat'), staticQ('c', 'kalat')];
    let s = applyAnswer(emptyState(), 'a', false);
    s = applyAnswer(s, 'b', true);
    expect(mistakes(all, s).map(q => q.id)).toEqual(['a']);
  });
  it('applyRound kirjaa vastaukset ja parhaan putken', () => {
    const qs = [staticQ('a', 'kalat'), staticQ('b', 'kasvit')];
    const s = applyRound(emptyState(), qs, [{ id: 'a', correct: true }, { id: 'b', correct: false }], 3);
    expect(s.boxes).toEqual({ a: 2, b: 1 });
    expect(s.bestStreak).toBe(3);
    expect(s.stats.kasvit.seen).toBe(1);
    expect(applyRound(s, qs, [], 1).bestStreak).toBe(3);
  });
  const topicIds = ['lisaantyminen', 'evoluutio', 'kasvit', 'kalat'] as const;
  const bank: Question[] = [
    ...topicIds.flatMap(t => Array.from({ length: 10 }, (_, i) => staticQ(`${t}-${i}`, t))),
    ...fishQuestions(fish, mulberry32(1)),
    ...diagramQuestions([diagram], mulberry32(1)),
  ];
  it('ei duplikaatteja, enintään 2 per kala, aihe enintään puolet', () => {
    for (let seed = 0; seed < 100; seed++) {
      const r = pickForRound(bank, emptyState(), 12, undefined, mulberry32(seed));
      expect(r).toHaveLength(12);
      expect(new Set(r.map(q => q.id)).size).toBe(12);
      const perFish: Record<string, number> = {};
      const perTopic: Record<string, number> = {};
      for (const q of r) {
        perTopic[q.topic] = (perTopic[q.topic] ?? 0) + 1;
        if ('fishId' in q) perFish[q.fishId] = (perFish[q.fishId] ?? 0) + 1;
      }
      for (const v of Object.values(perFish)) expect(v).toBeLessThanOrEqual(2);
      for (const v of Object.values(perTopic)) expect(v).toBeLessThanOrEqual(6);
    }
  });
  it('yksi aihe: ei aihekattoa, mutta kala-raja pätee', () => {
    const r = pickForRound(bank, emptyState(), 12, ['kalalajit'], mulberry32(5));
    expect(r.every(q => q.topic === 'kalalajit')).toBe(true);
    expect(r).toHaveLength(12);
    const c: Record<string, number> = {};
    for (const q of r) if ('fishId' in q) c[q.fishId] = (c[q.fishId] ?? 0) + 1;
    expect(Math.max(...Object.values(c))).toBeLessThanOrEqual(2);
  });
  it('palauttaa vähemmän, jos kysymyksiä ei riitä', () => {
    expect(pickForRound([staticQ('a', 'kalat')], emptyState(), 12)).toHaveLength(1);
  });
  it('lokero 1 valitaan useammin kuin lokero 5', () => {
    const two = [staticQ('lo', 'kalat'), staticQ('hi', 'kasvit')];
    let s = emptyState();
    s = { ...s, boxes: { lo: 1, hi: 5 } };
    const rng = mulberry32(7);
    let lo = 0;
    for (let i = 0; i < 1000; i++) if (pickForRound(two, s, 1, undefined, rng)[0]!.id === 'lo') lo++;
    expect(lo).toBeGreaterThan(850); // expected 16/17 = 94%
  });
  it('virhekierros: vain nähdyt lokero 1 -kysymykset', () => {
    let s = applyAnswer(emptyState(), 'kalat-0', false);
    s = applyAnswer(s, 'kalat-1', true);
    const r = pickMistakesRound(bank, s, 12, mulberry32(1));
    expect(r.map(q => q.id)).toEqual(['kalat-0']);
  });
});

describe('storage', () => {
  let store: Map<string, string>;
  const g = globalThis as unknown as { localStorage?: unknown };
  const original = g.localStorage;
  beforeEach(() => {
    store = new Map();
    g.localStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
    };
  });
  afterEach(() => {
    if (original === undefined) delete g.localStorage; else g.localStorage = original;
  });

  it('tallennus ja lataus kiertävät', () => {
    const s = applyAnswer(emptyState(), 'a', true, 'kalat');
    expect(save({ ...s, bestStreak: 5 })).toBe(true);
    expect(load()).toEqual({ ...s, bestStreak: 5 });
  });
  it('tyhjä -> oletustila', () => {
    expect(load()).toEqual(emptyState());
  });
  it('rikkinäinen JSON -> oletustila', () => {
    store.set(STORAGE_KEY, '{not json');
    expect(load()).toEqual(emptyState());
  });
  it('väärän muotoinen data -> oletustila', () => {
    for (const bad of ['null', '[]', '"x"', '{"boxes":{"a":9},"stats":{},"bestStreak":0}',
      '{"boxes":{},"stats":{"kalat":{"seen":"1","correct":0}},"bestStreak":0}', '{"boxes":{},"stats":{},"bestStreak":-1}', '{"boxes":{}}']) {
      store.set(STORAGE_KEY, bad);
      expect(load()).toEqual(emptyState());
    }
  });
  it('reset poistaa tallennuksen', () => {
    save(applyAnswer(emptyState(), 'a', false));
    expect(reset()).toEqual(emptyState());
    expect(store.has(STORAGE_KEY)).toBe(false);
  });
  it('kestää localStoragen heittämisen', () => {
    const boom = () => { throw new Error('denied'); };
    g.localStorage = { getItem: boom, setItem: boom, removeItem: boom };
    expect(load()).toEqual(emptyState());
    expect(save(emptyState())).toBe(false);
    expect(() => reset()).not.toThrow();
  });
  it('kestää localStoragen puuttumisen', () => {
    delete g.localStorage;
    expect(load()).toEqual(emptyState());
    expect(save(emptyState())).toBe(false);
  });
});

describe('session', () => {
  const qs = Array.from({ length: 8 }, (_, i) => staticQ(`q${i}`, 'kalat'));
  const run = (s: SessionState, corrects: boolean[]): SessionState => {
    let st = s;
    for (const c of corrects) {
      st = sessionReducer(st, { type: 'answer', correct: c });
      st = sessionReducer(st, { type: 'next' });
    }
    return st;
  };
  it('pisteytys ja putki: 4. oikeasta alkaen +5', () => {
    let s = startSession(qs);
    const pts: number[] = [];
    for (const c of [true, true, true, true, true, false, true]) {
      s = sessionReducer(s, { type: 'answer', correct: c });
      pts.push(s.lastPoints);
      s = sessionReducer(s, { type: 'next' });
    }
    expect(pts).toEqual([10, 10, 10, 15, 15, 0, 10]);
    expect(s.score).toBe(70);
    expect(s.bestStreak).toBe(5);
    expect(s.streak).toBe(1);
  });
  it('vaiheet question -> feedback -> result, vastaushistoria', () => {
    let s = startSession(qs.slice(0, 2));
    expect(s.phase).toBe('question');
    s = sessionReducer(s, { type: 'answer', correct: true });
    expect(s.phase).toBe('feedback');
    s = sessionReducer(s, { type: 'next' });
    expect(s.phase).toBe('question');
    expect(s.index).toBe(1);
    s = sessionReducer(s, { type: 'answer', correct: false });
    s = sessionReducer(s, { type: 'next' });
    expect(s.phase).toBe('result');
    expect(s.answers).toEqual([{ id: 'q0', correct: true }, { id: 'q1', correct: false }]);
    expect(correctCount(s)).toBe(1);
    expect(wrongQuestions(s).map(q => q.id)).toEqual(['q1']);
  });
  it('kelvottomat actionit eivät muuta tilaa; tyhjä kierros on result', () => {
    const s = startSession(qs);
    const a: SessionAction = { type: 'next' };
    expect(sessionReducer(s, a)).toBe(s);
    const f = sessionReducer(s, { type: 'answer', correct: true });
    expect(sessionReducer(f, { type: 'answer', correct: true })).toBe(f);
    expect(startSession([]).phase).toBe('result');
    expect(run(startSession(qs), [true, true]).score).toBe(20);
  });
});

describe('bank', () => {
  it('buildBank ja regenerate toimivat (data voi olla tyhjää)', () => {
    const b = buildBank(mulberry32(1));
    expect(new Set(b.map(q => q.id)).size).toBe(b.length);
    for (const q of b) expect(regenerate(q, mulberry32(2)).id).toBe(q.id);
  });
});

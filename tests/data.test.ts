import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { questions as lis } from '../src/data/q_lisaantyminen';
import { questions as evo } from '../src/data/q_evoluutio';
import { questions as kas } from '../src/data/q_kasvit';
import { questions as kal } from '../src/data/q_kalat';
import { fish } from '../src/data/fish';
import { credits } from '../src/data/credits';
import { topicPageRange } from '../src/data/topics';
import type { StaticQuestion } from '../src/types';

const all: StaticQuestion[] = [...lis, ...evo, ...kas, ...kal];
const pub = (p: string) => resolve(__dirname, '..', 'public', p);

describe('staattiset kysymykset', () => {
  it('id:t ovat uniikkeja', () => {
    const ids = all.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('sivunumerot ovat aiheen sivuvälillä', () => {
    for (const q of all) {
      const [lo, hi] = topicPageRange[q.topic];
      expect(q.page, q.id).toBeGreaterThanOrEqual(lo);
      expect(q.page, q.id).toBeLessThanOrEqual(hi);
    }
  });

  it('kysymysten rakenne on kunnossa', () => {
    for (const q of all) {
      expect(q.explain.trim().length, q.id).toBeGreaterThan(0);
      if (q.type === 'mc') {
        expect(q.choices.length, q.id).toBeGreaterThanOrEqual(3);
        expect(q.choices.length, q.id).toBeLessThanOrEqual(4);
        expect(new Set(q.choices.map((c) => c.trim().toLowerCase())).size, q.id).toBe(q.choices.length);
        if (q.image) expect(existsSync(pub(q.image)), q.id).toBe(true);
      }
      if (q.type === 'match') {
        expect(q.pairs.length, q.id).toBeGreaterThanOrEqual(4);
        expect(new Set(q.pairs.map((p) => p[0])).size, q.id).toBe(q.pairs.length);
        expect(new Set(q.pairs.map((p) => p[1])).size, q.id).toBe(q.pairs.length);
      }
      if (q.type === 'order') {
        expect(q.steps.length, q.id).toBeGreaterThanOrEqual(3);
        expect(new Set(q.steps).size, q.id).toBe(q.steps.length);
      }
    }
  });
});

describe('kalalajit', () => {
  it('kuvat löytyvät ja niillä on tekijätiedot', () => {
    const creditSrcs = new Set(credits.map((c) => c.src));
    for (const f of fish) {
      expect(f.images.length, f.id).toBeGreaterThanOrEqual(2);
      for (const img of f.images) {
        expect(existsSync(pub(img.src)), img.src).toBe(true);
        expect(creditSrcs.has(img.src), img.src).toBe(true);
      }
    }
  });
});

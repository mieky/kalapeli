import type { Question, TopicId } from '../types';
import type { Box, GameState } from './storage';
import type { Rng } from './shuffle';

export const BOX_WEIGHTS: Record<Box, number> = { 1: 8, 2: 4, 3: 2, 4: 1, 5: 0.5 };

/** Box in the weighting: new (not in state) = 1. */
export function boxOf(state: GameState, id: string): Box {
  return state.boxes[id] ?? 1;
}

/** Returns a new state; the original is not mutated. If topic is given, the topic statistics are updated too. */
export function applyAnswer(state: GameState, id: string, correct: boolean, topic?: TopicId): GameState {
  const cur = state.boxes[id];
  const next: Box = correct ? (cur === undefined ? 2 : (Math.min(5, cur + 1) as Box)) : 1;
  const stats = { ...state.stats };
  if (topic) {
    const t = state.stats[topic];
    stats[topic] = { seen: t.seen + 1, correct: t.correct + (correct ? 1 : 0) };
  }
  return { ...state, boxes: { ...state.boxes, [id]: next }, stats };
}

/** Records the answers of a whole round and the best streak. */
export function applyRound(
  state: GameState,
  questions: readonly Question[],
  answers: readonly { id: string; correct: boolean }[],
  bestStreak: number,
): GameState {
  let s = state;
  for (const a of answers) {
    const q = questions.find(x => x.id === a.id);
    s = applyAnswer(s, a.id, a.correct, q?.topic);
  }
  return s.bestStreak >= bestStreak ? s : { ...s, bestStreak };
}

/** Already seen questions that are in box 1. New ones are not mistakes. */
export function mistakes<Q extends { id: string }>(all: readonly Q[], state: GameState): Q[] {
  return all.filter(q => state.boxes[q.id] === 1);
}

function fishIdOf(q: Question): string | undefined {
  return 'fishId' in q ? q.fishId : undefined;
}

interface PickOptions {
  topicCap: number;
  maxPerFish: number;
}

function weightedPick(
  all: readonly Question[],
  state: GameState,
  n: number,
  opts: PickOptions,
  rng: Rng,
): Question[] {
  const picked: Question[] = [];
  const ids = new Set<string>();
  const perTopic = new Map<TopicId, number>();
  const perFish = new Map<string, number>();
  while (picked.length < n) {
    const eligible = all.filter(q => {
      if (ids.has(q.id)) return false;
      if ((perTopic.get(q.topic) ?? 0) >= opts.topicCap) return false;
      const f = fishIdOf(q);
      if (f !== undefined && (perFish.get(f) ?? 0) >= opts.maxPerFish) return false;
      return true;
    });
    if (eligible.length === 0) break;
    const weights = eligible.map(q => BOX_WEIGHTS[boxOf(state, q.id)]);
    const total = weights.reduce((a, b) => a + b, 0);
    let r = rng() * total;
    let idx = eligible.length - 1;
    for (let i = 0; i < eligible.length; i++) {
      r -= weights[i] as number;
      if (r < 0) { idx = i; break; }
    }
    const q = eligible[idx] as Question;
    picked.push(q);
    ids.add(q.id);
    perTopic.set(q.topic, (perTopic.get(q.topic) ?? 0) + 1);
    const f = fishIdOf(q);
    if (f !== undefined) perFish.set(f, (perFish.get(f) ?? 0) + 1);
  }
  return picked;
}

/**
 * Picks the round's questions using box weighting (1 x8, 2 x4, 3 x2, 4 x1, 5 x0.5).
 * topics: restricts to topics. In a mix (no topics or several topics) one topic may take at most half.
 * The same ID never appears twice, and no more than 2 questions come from the same fish (fishId).
 * Returns fewer than n if the rules do not allow more.
 */
export function pickForRound(
  all: readonly Question[],
  state: GameState,
  n = 12,
  topics?: readonly TopicId[],
  rng: Rng = Math.random,
): Question[] {
  const pool = topics && topics.length > 0 ? all.filter(q => topics.includes(q.topic)) : all;
  const single = topics !== undefined && topics.length === 1;
  return weightedPick(pool, state, n, { topicCap: single ? n : Math.max(1, Math.floor(n / 2)), maxPerFish: 2 }, rng);
}

/** "Review mistakes" round: only seen questions in box 1, no topic cap. */
export function pickMistakesRound(all: readonly Question[], state: GameState, n = 12, rng: Rng = Math.random): Question[] {
  return weightedPick(mistakes(all, state), state, n, { topicCap: n, maxPerFish: 2 }, rng);
}

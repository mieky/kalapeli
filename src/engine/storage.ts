import type { TopicId } from '../types';
import { topics } from '../data/topics';

export const STORAGE_KEY = 'kalapeli.v1';

export type Box = 1 | 2 | 3 | 4 | 5;
export interface TopicStats { seen: number; correct: number }
export interface GameState {
  /** Only questions already seen. A missing ID = a new question. */
  boxes: Record<string, Box>;
  stats: Record<TopicId, TopicStats>;
  bestStreak: number;
}

export function emptyState(): GameState {
  const stats = {} as Record<TopicId, TopicStats>;
  for (const t of topics) stats[t.id] = { seen: 0, correct: 0 };
  return { boxes: {}, stats, bestStreak: 0 };
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;
const isBox = (v: unknown): v is Box => typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= 5;

/** Returns a valid state or null. */
export function parseState(raw: unknown): GameState | null {
  if (!isObj(raw)) return null;
  const { boxes, stats, bestStreak } = raw;
  if (!isObj(boxes) || !isObj(stats) || !isCount(bestStreak)) return null;
  const outBoxes: Record<string, Box> = {};
  for (const [k, v] of Object.entries(boxes)) {
    if (!isBox(v)) return null;
    outBoxes[k] = v;
  }
  const result = emptyState();
  for (const t of topics) {
    const s = stats[t.id];
    if (s === undefined) continue;
    if (!isObj(s) || !isCount(s.seen) || !isCount(s.correct)) return null;
    result.stats[t.id] = { seen: s.seen, correct: s.correct };
  }
  return { boxes: outBoxes, stats: result.stats, bestStreak };
}

export function load(): GameState {
  try {
    const raw = globalThis.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return emptyState();
    return parseState(JSON.parse(raw) as unknown) ?? emptyState();
  } catch {
    return emptyState();
  }
}

/** Returns true if saving succeeded. */
export function save(state: GameState): boolean {
  try {
    globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

/** Resets progress; returns an empty state. */
export function reset(): GameState {
  try {
    globalThis.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* does not matter */
  }
  return emptyState();
}

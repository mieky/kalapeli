import type { Question } from '../types';
import { fish } from '../data/fish';
import { diagrams } from '../data/diagrams';
import { questions as lis } from '../data/q_lisaantyminen';
import { questions as evo } from '../data/q_evoluutio';
import { questions as kas } from '../data/q_kasvit';
import { questions as kal } from '../data/q_kalat';
import { diagramQuestions, fishQuestions, regenerateQuestion } from './generate';
import type { Rng } from './shuffle';

/** Kaikki kysymykset: staattiset + generoidut (tuoreilla harhoilla). */
export function buildBank(rng: Rng = Math.random): Question[] {
  return [...lis, ...evo, ...kas, ...kal, ...fishQuestions(fish, rng), ...diagramQuestions(diagrams, rng)];
}

export function allQuestionIds(): string[] {
  return buildBank().map(q => q.id);
}

/** Arpoo generoidun kysymyksen harhat uudelleen (ID sama). Kutsu kun kysymys tulee kierrokselle. */
export function regenerate(q: Question, rng: Rng = Math.random): Question {
  return regenerateQuestion(q, fish, diagrams, rng);
}

/** Valmistaa kierroksen kysymykset tuoreina. */
export function freshRound(picked: readonly Question[], rng: Rng = Math.random): Question[] {
  return picked.map(q => regenerate(q, rng));
}

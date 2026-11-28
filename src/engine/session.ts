import type { Question } from '../types';

export type Phase = 'question' | 'feedback' | 'result';
export interface AnswerRecord { id: string; correct: boolean }

export interface SessionState {
  questions: Question[];
  index: number;
  phase: Phase;
  score: number;
  streak: number;
  bestStreak: number;
  answers: AnswerRecord[];
  /** Edellisen vastauksen pisteet (feedback-näkymää varten). */
  lastPoints: number;
}

export type SessionAction = { type: 'answer'; correct: boolean } | { type: 'next' };

export const POINTS_CORRECT = 10;
export const STREAK_BONUS = 5;
export const STREAK_BONUS_FROM = 4;

export function startSession(questions: readonly Question[]): SessionState {
  return {
    questions: [...questions],
    index: 0,
    phase: questions.length === 0 ? 'result' : 'question',
    score: 0,
    streak: 0,
    bestStreak: 0,
    answers: [],
    lastPoints: 0,
  };
}

export function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case 'answer': {
      if (state.phase !== 'question') return state;
      const q = state.questions[state.index];
      if (!q) return state;
      const streak = action.correct ? state.streak + 1 : 0;
      const points = action.correct ? POINTS_CORRECT + (streak >= STREAK_BONUS_FROM ? STREAK_BONUS : 0) : 0;
      return {
        ...state,
        phase: 'feedback',
        score: state.score + points,
        streak,
        bestStreak: Math.max(state.bestStreak, streak),
        answers: [...state.answers, { id: q.id, correct: action.correct }],
        lastPoints: points,
      };
    }
    case 'next': {
      if (state.phase !== 'feedback') return state;
      const index = state.index + 1;
      return index >= state.questions.length
        ? { ...state, index, phase: 'result' }
        : { ...state, index, phase: 'question', lastPoints: 0 };
    }
  }
}

export function currentQuestion(state: SessionState): Question | undefined {
  return state.questions[state.index];
}

export function correctCount(state: SessionState): number {
  return state.answers.filter(a => a.correct).length;
}

/** Väärin menneet kysymykset (tulosnäkymän listaa varten). */
export function wrongQuestions(state: SessionState): Question[] {
  const wrong = new Set(state.answers.filter(a => !a.correct).map(a => a.id));
  return state.questions.filter(q => wrong.has(q.id));
}

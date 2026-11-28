import { useState } from 'react';
import { chapters, topics } from '../data/topics';
import { playCorrect, setSoundEnabled, soundEnabled } from './sound';
import type { TopicId } from '../types';
import type { GameState } from '../engine/storage';

interface Props {
  state: GameState;
  counts: Record<string, number>;
  mastered: Record<string, number>;
  total: number;
  mistakeCount: number;
  onMix: (n: number) => void;
  onTopic: (t: TopicId) => void;
  onMistakes: () => void;
  onCredits: () => void;
  onReset: () => void;
}

export function Home({ state, counts, mastered, total, mistakeCount, onMix, onTopic, onMistakes, onCredits, onReset }: Props) {
  const [sound, setSound] = useState(soundEnabled);
  const toggleSound = () => {
    const on = !sound;
    setSoundEnabled(on);
    setSound(on);
    if (on) playCorrect(1); // example sound
  };
  return (
    <div className="screen">
      <h1>🐟 Biologian kertauspeli</h1>
      {state.bestStreak > 0 && <p className="best-streak">Paras putki: 🔥 {state.bestStreak} oikein peräkkäin</p>}
      <div className="actions">
        <div className="mix-row">
          <button className="btn btn-primary btn-big" disabled={total === 0} onClick={() => onMix(12)}>
            Sekoitus<span className="btn-sub">12 kysymystä</span>
          </button>
          <button className="btn btn-primary btn-big" disabled={total === 0} onClick={() => onMix(25)}>
            Pitkä sekoitus<span className="btn-sub">25 kysymystä</span>
          </button>
        </div>
        <button className="btn" disabled={mistakeCount === 0} onClick={onMistakes}>Kertaa virheet ({mistakeCount})</button>
      </div>
      {chapters.map(ch => (
      <section key={ch.n} className="chapter">
      <h2 className="chapter-title">Luku {ch.n} <span className="chapter-pages">{ch.pages}</span></h2>
      <div className="topics">
        {topics.filter(t => t.chapter === ch.n).map(t => {
          const n = counts[t.id] ?? 0;
          const s = state.stats[t.id];
          // Mastery: share of the topic's questions whose latest answer was correct (Leitner box ≥ 2).
          const pct = n > 0 ? Math.round(((mastered[t.id] ?? 0) / n) * 100) : 0;
          return (
            <button key={t.id} className="card topic" disabled={n === 0} onClick={() => onTopic(t.id)}>
              <span className="topic-emoji" aria-hidden>{t.emoji}</span>
              <span className="topic-main">
                <span className="topic-title">{t.title}</span>
                <span className="muted">{n === 0 ? 'tulossa' : `${mastered[t.id] ?? 0}/${n} osattu`}</span>
                {n > 0 ? (
                  <span className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Osaaminen">
                    <span className="bar-fill" style={{ width: `${pct}%` }} />
                  </span>
                ) : null}
              </span>
              {n > 0 ? <span className="pct">{s.seen > 0 ? `${pct} %` : '–'}</span> : null}
            </button>
          );
        })}
      </div>
      </section>
      ))}
      <footer className="footer-links">
        <button className="link" onClick={toggleSound} aria-pressed={sound}>{sound ? '🔊' : '🔇'} Äänet</button>
        <button className="link" onClick={onCredits}>Kuvien tekijät</button>
        <button className="link" onClick={onReset}>Nollaa edistyminen</button>
      </footer>
      <p className="muted version">Edistyminen tallentuu vain tähän laitteeseen, eikä mitään tietoja lähetetä minnekään.<br />versio {__VERSION__}</p>
    </div>
  );
}

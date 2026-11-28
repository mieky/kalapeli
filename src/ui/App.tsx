import { useEffect, useMemo, useState } from 'react';
import type { TopicId } from '../types';
import { buildBank, freshRound } from '../engine/bank';
import { applyRound, mistakes, pickForRound, pickMistakesRound } from '../engine/leitner';
import { load, reset, save } from '../engine/storage';
import { sessionReducer, startSession, type SessionState } from '../engine/session';
import { Home } from './Home';
import { Round } from './Round';
import { Result } from './Result';
import { Credits } from './Credits';
import { playBlub, playCorrect, playFanfare } from './sound';
import { applyUpdate, useUpdateReady } from './update';

type Kind = { type: 'mix'; n: number } | { type: 'topic'; topic: TopicId } | { type: 'mistakes' };
type Screen = 'home' | 'round' | 'result' | 'credits';

export function App() {
  const all = useMemo(() => buildBank(), []);
  const [game, setGame] = useState(load);
  // Dev-mode shortcut for testing the celebration view: http://localhost:5173/kalapeli/?juhla
  const demoParty = import.meta.env.DEV && new URLSearchParams(location.search).has('juhla');
  const [screen, setScreen] = useState<Screen>(demoParty ? 'result' : 'home');
  const [kind, setKind] = useState<Kind>({ type: 'mix', n: 12 });
  const [session, setSession] = useState<SessionState | null>(() => {
    if (!demoParty) return null;
    let s = startSession(all.slice(0, 12));
    for (let i = 0; i < 12; i++) s = sessionReducer(sessionReducer(s, { type: 'answer', correct: true }), { type: 'next' });
    return s;
  });
  const [newRecord, setNewRecord] = useState(false);

  // Apply a downloaded app update only on the home screen, never mid-round
  const updateReady = useUpdateReady();
  useEffect(() => {
    if (updateReady && screen === 'home') applyUpdate();
  }, [updateReady, screen]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const q of all) c[q.topic] = (c[q.topic] ?? 0) + 1;
    return c;
  }, [all]);

  const mastered = useMemo(() => {
    const m: Record<string, number> = {};
    for (const q of all) if ((game.boxes[q.id] ?? 0) >= 2) m[q.topic] = (m[q.topic] ?? 0) + 1;
    return m;
  }, [all, game]);

  const start = (k: Kind) => {
    const picked =
      k.type === 'mistakes' ? pickMistakesRound(all, game)
      : k.type === 'topic' ? pickForRound(all, game, 12, [k.topic])
      : pickForRound(all, game, k.n);
    if (picked.length === 0) { setScreen('home'); return; } // e.g. all mistakes already reviewed
    setKind(k);
    setSession(startSession(freshRound(picked)));
    setNewRecord(false);
    setScreen('round');
  };

  const answer = (correct: boolean) => {
    if (!session || session.phase !== 'question') return;
    // Sound is played directly from the tap handler (iOS requires this).
    if (correct) {
      const topic = session.questions[session.index]?.topic;
      const fishy = topic === 'kalat' || topic === 'kalalajit' || topic === 'kalan_osat';
      (fishy ? playBlub : playCorrect)(session.streak + 1);
    }
    setSession(sessionReducer(session, { type: 'answer', correct }));
  };

  const next = () => {
    if (!session) return;
    const s = sessionReducer(session, { type: 'next' });
    setSession(s);
    if (s.phase === 'result') {
      if (s.answers.length > 0 && s.answers.every(a => a.correct)) playFanfare();
      const updated = applyRound(game, s.questions, s.answers, s.bestStreak);
      setNewRecord(s.bestStreak > game.bestStreak);
      setGame(updated);
      save(updated);
      setScreen('result');
    }
  };

  const exit = () => {
    if (session && session.answers.length > 0 && !window.confirm('Lopetetaanko kierros? Tulokset eivät tallennu.')) return;
    setScreen('home');
  };

  const doReset = () => {
    if (window.confirm('Nollataanko kaikki edistyminen?')) setGame(reset());
  };

  return (
    <main className="app">
      {screen === 'home' && (
        <Home
          state={game}
          counts={counts}
          mastered={mastered}
          total={all.length}
          mistakeCount={mistakes(all, game).length}
          onMix={n => start({ type: 'mix', n })}
          onTopic={t => start({ type: 'topic', topic: t })}
          onMistakes={() => start({ type: 'mistakes' })}
          onCredits={() => setScreen('credits')}
          onReset={doReset}
        />
      )}
      {screen === 'round' && session && <Round
          session={session}
          onAnswer={answer}
          onNext={next}
          onExit={exit}
          revealWrongPart={!(kind.type === 'topic' && (kind.topic === 'kalan_osat' || kind.topic === 'kasvin_osat'))}
        />}
      {screen === 'result' && session && <Result session={session} newRecord={newRecord} onAgain={() => start(kind)} onHome={() => setScreen('home')} />}
      {screen === 'credits' && <Credits onBack={() => setScreen('home')} />}
    </main>
  );
}

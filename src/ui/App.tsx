import { useMemo, useState } from 'react';
import type { TopicId } from '../types';
import { buildBank, freshRound } from '../engine/bank';
import { applyRound, mistakes, pickForRound, pickMistakesRound } from '../engine/leitner';
import { load, reset, save } from '../engine/storage';
import { sessionReducer, startSession, type SessionState } from '../engine/session';
import { Home } from './Home';
import { Round } from './Round';
import { Result } from './Result';
import { Credits } from './Credits';

type Kind = { type: 'mix' } | { type: 'topic'; topic: TopicId } | { type: 'mistakes' };
type Screen = 'home' | 'round' | 'result' | 'credits';

export function App() {
  const all = useMemo(() => buildBank(), []);
  const [game, setGame] = useState(load);
  const [screen, setScreen] = useState<Screen>('home');
  const [kind, setKind] = useState<Kind>({ type: 'mix' });
  const [session, setSession] = useState<SessionState | null>(null);
  const [newRecord, setNewRecord] = useState(false);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const q of all) c[q.topic] = (c[q.topic] ?? 0) + 1;
    return c;
  }, [all]);

  const start = (k: Kind) => {
    const picked =
      k.type === 'mistakes' ? pickMistakesRound(all, game)
      : k.type === 'topic' ? pickForRound(all, game, 12, [k.topic])
      : pickForRound(all, game, 12);
    if (picked.length === 0) return;
    setKind(k);
    setSession(startSession(freshRound(picked)));
    setNewRecord(false);
    setScreen('round');
  };

  const answer = (correct: boolean) => setSession(s => (s ? sessionReducer(s, { type: 'answer', correct }) : s));

  const next = () => {
    if (!session) return;
    const s = sessionReducer(session, { type: 'next' });
    setSession(s);
    if (s.phase === 'result') {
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
          total={all.length}
          mistakeCount={mistakes(all, game).length}
          onMix={() => start({ type: 'mix' })}
          onTopic={t => start({ type: 'topic', topic: t })}
          onMistakes={() => start({ type: 'mistakes' })}
          onCredits={() => setScreen('credits')}
          onReset={doReset}
        />
      )}
      {screen === 'round' && session && <Round session={session} onAnswer={answer} onNext={next} onExit={exit} />}
      {screen === 'result' && session && <Result session={session} newRecord={newRecord} onAgain={() => start(kind)} onHome={() => setScreen('home')} />}
      {screen === 'credits' && <Credits onBack={() => setScreen('home')} />}
    </main>
  );
}

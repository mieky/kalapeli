import { useState } from 'react';
import { correctCount, wrongQuestions, type SessionState } from '../engine/session';
import { Confetti, PerfectBanner } from './Celebration';
import { playFanfare } from './sound';
import { correctAnswerText } from './Round';
import type { Question } from '../types';

function questionText(q: Question): string {
  switch (q.type) {
    case 'mc': case 'match': case 'order': return q.prompt;
    case 'tf': return q.statement;
    case 'fishName': return 'Kalakuva: mikä laji?';
    case 'fishPick': return 'Nimi: mikä kuva?';
    case 'fishFamily': return 'Kalan heimo';
    case 'diagramIdentify': return 'Korostettu osa: mikä se on?';
    case 'diagramTap': return 'Napauta oikea osa';
  }
}

interface Props { session: SessionState; newRecord: boolean; onAgain: () => void; onHome: () => void }

export function Result({ session, newRecord, onAgain, onHome }: Props) {
  const wrong = wrongQuestions(session);
  const total = session.questions.length;
  const perfect = total > 0 && wrong.length === 0;
  const [burst, setBurst] = useState(0);
  return (
    <div className="screen">
      {perfect && <Confetti burstKey={burst} />}
      {perfect ? <PerfectBanner onMore={() => { playFanfare(); setBurst(b => b + 1); }} /> : <h1>Kierros valmis</h1>}
      <div className="card result-card">
        <div className="big-score">⭐ {session.score}</div>
        <p>Oikein {correctCount(session)}/{total}</p>
        <p>Paras putki: 🔥 {session.bestStreak}{newRecord ? ' – uusi ennätys!' : ''}</p>
      </div>
      {wrong.length > 0 ? (
        <section>
          <h2>Väärin menneet</h2>
          <ul className="wrong-list">
            {wrong.map(q => (
              <li key={q.id} className="card">
                <div>{questionText(q)}</div>
                <div className="wrong-answer">✅ {
                  q.type === 'match' ? q.pairs.map(p => p.join(' → ')).join('; ')
                  : q.type === 'order' ? q.steps.join(' → ')
                  : correctAnswerText(q)
                }</div>
                <div className="muted">Kirja s. {q.page}</div>
              </li>
            ))}
          </ul>
        </section>
      ) : <p>Ei yhtään virhettä – hienoa! 🎉</p>}
      <div className="actions">
        <button className="btn btn-primary btn-big" onClick={onAgain}>Uusi kierros</button>
        <button className="btn" onClick={onHome}>Etusivulle</button>
      </div>
    </div>
  );
}

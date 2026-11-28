import type { Question } from '../types';
import { diagrams } from '../data/diagrams';
import { currentQuestion, type SessionState } from '../engine/session';
import { fishById } from './util';
import { MultipleChoice } from './q/MultipleChoice';
import { TrueFalse } from './q/TrueFalse';
import { MatchPairs } from './q/MatchPairs';
import { OrderSteps } from './q/OrderSteps';
import { FishFamilyQ, FishNameQ, FishPickQ } from './q/ImagePick';
import { DiagramIdentify } from './q/DiagramIdentify';
import { DiagramTap } from './q/DiagramTap';
import { Feedback } from './q/Feedback';

export function correctAnswerText(q: Question): string {
  switch (q.type) {
    case 'mc':
    case 'fishName':
    case 'fishFamily':
    case 'diagramIdentify':
      return q.choices[0] ?? '';
    case 'tf':
      return q.answer ? 'Totta' : 'Tarua';
    case 'fishPick':
      return fishById(q.fishId)?.name ?? q.fishId;
    case 'diagramTap':
      return diagrams.find(d => d.id === q.diagramId)?.parts.find(p => p.id === q.partId)?.name ?? q.partId;
    case 'match':
      return 'Parit näkyvät yllä.';
    case 'order':
      return 'Katso oikea järjestys yllä.';
  }
}

interface Props {
  session: SessionState;
  onAnswer: (correct: boolean) => void;
  onNext: () => void;
  onExit: () => void;
  /** Kerrotaanko väärin napautetun osan nimi (ei kerrota, kun harjoitellaan juuri osia). */
  revealWrongPart: boolean;
}

function QuestionView({ q, onAnswer, revealWrongPart }: { q: Question; onAnswer: (correct: boolean, detail?: unknown) => void; revealWrongPart: boolean }) {
  switch (q.type) {
    case 'mc':
      return (
        <MultipleChoice
          prompt={q.prompt}
          choices={q.choices}
          top={q.image ? <img className="fish-img" src={import.meta.env.BASE_URL + q.image} alt="" /> : undefined}
          onAnswer={onAnswer}
        />
      );
    case 'tf': return <TrueFalse q={q} onAnswer={onAnswer} />;
    case 'match': return <MatchPairs q={q} onAnswer={onAnswer} />;
    case 'order': return <OrderSteps q={q} onAnswer={onAnswer} />;
    case 'fishName': return <FishNameQ q={q} onAnswer={onAnswer} />;
    case 'fishPick': return <FishPickQ q={q} onAnswer={onAnswer} />;
    case 'fishFamily': return <FishFamilyQ q={q} onAnswer={onAnswer} />;
    case 'diagramIdentify': return <DiagramIdentify q={q} onAnswer={onAnswer} />;
    case 'diagramTap': return <DiagramTap q={q} onAnswer={onAnswer} revealWrong={revealWrongPart} />;
  }
}

export function Round({ session, onAnswer, onNext, onExit, revealWrongPart }: Props) {
  const q = currentQuestion(session);
  if (!q) return null;
  const total = session.questions.length;
  const last = session.answers[session.answers.length - 1];
  return (
    <div className="screen">
      <header className="round-bar">
        <span className="progress-text">{session.index + 1}/{total}</span>
        <span className="score">⭐ {session.score}</span>
        <span className="streak" aria-label="Putki">{session.streak > 0 ? `🔥 ${session.streak}` : ''}</span>
        <button className="icon-btn" onClick={onExit} aria-label="Lopeta kierros">✕</button>
      </header>
      <div className="bar" aria-hidden><div className="bar-fill" style={{ width: `${(session.index / total) * 100}%` }} /></div>
      <QuestionView key={q.id + session.index} q={q} onAnswer={(c) => onAnswer(c)} revealWrongPart={revealWrongPart} />
      {session.phase === 'feedback' && last ? (
        <Feedback
          key={'fb' + session.index}
          correct={last.correct}
          answer={correctAnswerText(q)}
          explain={q.explain}
          page={q.page}
          points={session.lastPoints}
          last={session.index === total - 1}
          onNext={onNext}
        />
      ) : null}
    </div>
  );
}

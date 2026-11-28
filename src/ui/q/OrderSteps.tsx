import { useMemo, useState } from 'react';
import type { OrderQuestion } from '../../types';
import { shuffle } from '../../engine/shuffle';

interface Props { q: OrderQuestion; onAnswer: (correct: boolean, detail?: unknown) => void }

export function OrderSteps({ q, onAnswer }: Props) {
  const shown = useMemo(() => shuffle(q.steps.map((_, i) => i)), [q]);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);

  const toggle = (i: number) => {
    if (checked) return;
    setPicked(p => (p.includes(i) ? p.filter(x => x !== i) : [...p, i]));
  };
  const check = () => {
    setChecked(true);
    onAnswer(picked.every((s, pos) => s === pos), picked);
  };

  if (checked) {
    return (
      <div className="question">
        <h2 className="prompt">{q.prompt}</h2>
        <ol className="order-list">
          {picked.map((s, pos) => (
            <li key={pos} className={'choice ' + (s === pos ? 'is-correct' : 'is-wrong')}>
              {s === pos ? '✅ ' : '❌ '}{q.steps[s]}
            </li>
          ))}
        </ol>
        <p className="muted"><strong>Oikea järjestys:</strong></p>
        <ol className="order-answer">
          {q.steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </div>
    );
  }

  return (
    <div className="question">
      <h2 className="prompt">{q.prompt}</h2>
      <p className="muted">Napauta vaiheet oikeassa järjestyksessä. Napauta uudelleen peruaksesi.</p>
      <div className="choices">
        {shown.map(i => {
          const n = picked.indexOf(i);
          return (
            <button key={i} className={'choice' + (n >= 0 ? ' is-selected' : '')} onClick={() => toggle(i)}>
              <span className={'badge' + (n >= 0 ? ' on' : '')}>{n >= 0 ? n + 1 : ''}</span>
              <span>{q.steps[i]}</span>
            </button>
          );
        })}
      </div>
      <button className="btn btn-primary" disabled={picked.length !== q.steps.length} onClick={check}>Tarkista</button>
    </div>
  );
}

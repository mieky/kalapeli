import { useState } from 'react';
import type { TFQuestion } from '../../types';

interface Props { q: TFQuestion; onAnswer: (correct: boolean, detail?: unknown) => void }

export function TrueFalse({ q, onAnswer }: Props) {
  const [picked, setPicked] = useState<boolean | null>(null);
  const pick = (v: boolean) => {
    if (picked !== null) return;
    setPicked(v);
    onAnswer(v === q.answer, v);
  };
  const btn = (v: boolean, label: string) => {
    const locked = picked !== null;
    const cls = !locked ? '' : v === q.answer ? ' is-correct' : v === picked ? ' is-wrong' : ' is-dim';
    return (
      <button className={'choice choice-tf' + cls} disabled={locked} onClick={() => pick(v)}>
        {label}{locked && v === q.answer ? ' ✅' : ''}{locked && v === picked && v !== q.answer ? ' ❌' : ''}
      </button>
    );
  };
  return (
    <div className="question">
      <h2 className="prompt">Totta vai tarua?</h2>
      <p className="statement">{q.statement}</p>
      <div className="choices choices-row">
        {btn(true, 'Totta')}
        {btn(false, 'Tarua')}
      </div>
    </div>
  );
}

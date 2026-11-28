import { useMemo, useState, type ReactNode } from 'react';
import { shuffle } from '../../engine/shuffle';

interface Props {
  prompt: string;
  /** choices[0] on oikea */
  choices: string[];
  top?: ReactNode;
  onAnswer: (correct: boolean, detail?: unknown) => void;
}

export function MultipleChoice({ prompt, choices, top, onAnswer }: Props) {
  const order = useMemo(() => shuffle(choices), [choices]);
  const [picked, setPicked] = useState<string | null>(null);
  const correct = choices[0];
  const pick = (c: string) => {
    if (picked !== null) return;
    setPicked(c);
    onAnswer(c === correct, c);
  };
  return (
    <div className="question">
      <h2 className="prompt">{prompt}</h2>
      {top}
      <div className="choices">
        {order.map(c => {
          const locked = picked !== null;
          const cls = !locked ? '' : c === correct ? ' is-correct' : c === picked ? ' is-wrong' : ' is-dim';
          return (
            <button key={c} className={'choice' + cls} disabled={locked} onClick={() => pick(c)}>
              <span>{c}</span>
              {locked && c === correct ? <span aria-hidden> ✅</span> : null}
              {locked && c === picked && c !== correct ? <span aria-hidden> ❌</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

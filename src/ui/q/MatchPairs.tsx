import { useMemo, useState } from 'react';
import type { MatchQuestion } from '../../types';
import { sample, shuffle } from '../../engine/shuffle';

interface Props { q: MatchQuestion; onAnswer: (correct: boolean, detail?: unknown) => void }

export function MatchPairs({ q, onAnswer }: Props) {
  const { pairs, left, right } = useMemo(() => {
    const ps = sample(q.pairs, 5);
    const idx = ps.map((_, i) => i);
    return { pairs: ps, left: shuffle(idx), right: shuffle(idx) };
  }, [q]);
  const [selected, setSelected] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [flash, setFlash] = useState<{ l: number; r: number } | null>(null);
  const done = matched.length === pairs.length;

  const pickLeft = (i: number) => {
    if (done || matched.includes(i)) return;
    setSelected(selected === i ? null : i);
  };
  const pickRight = (j: number) => {
    if (done || selected === null || matched.includes(j)) return;
    if (selected === j) {
      const next = [...matched, j];
      setMatched(next);
      setSelected(null);
      if (next.length === pairs.length) onAnswer(mistakes <= 1, { mistakes });
    } else {
      setMistakes(m => m + 1);
      setFlash({ l: selected, r: j });
      setSelected(null);
      window.setTimeout(() => setFlash(null), 600);
    }
  };

  if (done) {
    // Valmis: näytetään parit riveittäin, jotta yhteenkuuluvat näkyvät vierekkäin.
    return (
      <div className="question">
        <h2 className="prompt">{q.prompt}</h2>
        <p className="muted">
          {mistakes === 0 ? 'Kaikki parit oikein ilman virheitä!'
            : mistakes === 1 ? 'Yksi virhe – se sallitaan.'
            : `Virheitä ${mistakes}. Tehtävä menee oikein, jos virheitä on enintään 1.`}
        </p>
        <ul className="match-result">
          {left.map(i => (
            <li key={i} className="choice is-correct">
              <strong>{pairs[i]![0]}</strong>
              <span aria-hidden="true"> → </span>
              <span>{pairs[i]![1]}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="question">
      <h2 className="prompt">{q.prompt}</h2>
      <p className="muted">Napauta ensin vasemmalta, sitten oikealta.{mistakes > 0 ? ` Virheitä: ${mistakes}` : ''}</p>
      <div className="match">
        <div className="match-col">
          {left.map(i => (
            <button key={i} className={'choice' + (matched.includes(i) ? ' is-correct' : selected === i ? ' is-selected' : flash?.l === i ? ' is-wrong' : '')} onClick={() => pickLeft(i)}>
              {matched.includes(i) ? '✅ ' : ''}{pairs[i]![0]}
            </button>
          ))}
        </div>
        <div className="match-col">
          {right.map(j => (
            <button key={j} className={'choice' + (matched.includes(j) ? ' is-correct' : flash?.r === j ? ' is-wrong' : '')} onClick={() => pickRight(j)}>
              {pairs[j]![1]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

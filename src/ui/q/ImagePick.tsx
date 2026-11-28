import { useMemo, useState } from 'react';
import type { GeneratedQuestion } from '../../types';
import { shuffle } from '../../engine/shuffle';
import { fishById, fishImageSrc } from '../util';
import { MultipleChoice } from './MultipleChoice';

type FishName = Extract<GeneratedQuestion, { type: 'fishName' }>;
type FishPick = Extract<GeneratedQuestion, { type: 'fishPick' }>;
type FishFamilyQ = Extract<GeneratedQuestion, { type: 'fishFamily' }>;
type OnAnswer = (correct: boolean, detail?: unknown) => void;

function FishImg({ fishId, idx }: { fishId: string; idx: number }) {
  const src = fishImageSrc(fishId, idx);
  return src ? <img className="fish-img" src={src} alt="" /> : <div className="fish-img missing">Kuva puuttuu</div>;
}

export function FishNameQ({ q, onAnswer }: { q: FishName; onAnswer: OnAnswer }) {
  return <MultipleChoice prompt="Mikä kala kuvassa on?" choices={q.choices} top={<FishImg fishId={q.fishId} idx={q.imageIdx} />} onAnswer={onAnswer} />;
}

export function FishFamilyQ({ q, onAnswer }: { q: FishFamilyQ; onAnswer: OnAnswer }) {
  const name = fishById(q.fishId)?.name ?? q.fishId;
  return <MultipleChoice prompt={`Mihin heimoon laji "${name}" kuuluu?`} choices={q.choices} top={<FishImg fishId={q.fishId} idx={0} />} onAnswer={onAnswer} />;
}

export function FishPickQ({ q, onAnswer }: { q: FishPick; onAnswer: OnAnswer }) {
  const order = useMemo(() => shuffle(q.choices), [q]);
  const [picked, setPicked] = useState<string | null>(null);
  const name = fishById(q.fishId)?.name ?? q.fishId;
  const pick = (id: string) => {
    if (picked !== null) return;
    setPicked(id);
    onAnswer(id === q.fishId, id);
  };
  return (
    <div className="question">
      <h2 className="prompt">Missä kuvassa on laji "{name}"?</h2>
      <div className="image-grid">
        {order.map(c => {
          const locked = picked !== null;
          const cls = !locked ? '' : c.fishId === q.fishId ? ' is-correct' : c.fishId === picked ? ' is-wrong' : ' is-dim';
          return (
            <button key={c.fishId} className={'image-cell' + cls} disabled={locked} onClick={() => pick(c.fishId)} aria-label="Kalakuva">
              <FishImg fishId={c.fishId} idx={c.imageIdx} />
              {locked && c.fishId === q.fishId ? <span className="cell-mark">✅</span> : null}
              {locked && c.fishId === picked && c.fishId !== q.fishId ? <span className="cell-mark">❌</span> : null}
              {locked ? <span className="cell-name">{fishById(c.fishId)?.name}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

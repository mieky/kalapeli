import { useState } from 'react';
import type { GeneratedQuestion } from '../../types';
import { diagrams } from '../../data/diagrams';
import { DiagramView, type Mark } from '../DiagramView';

type Q = Extract<GeneratedQuestion, { type: 'diagramTap' }>;

export function DiagramTap({ q, onAnswer }: { q: Q; onAnswer: (correct: boolean, detail?: unknown) => void }) {
  const [tapped, setTapped] = useState<string | null>(null);
  const part = diagrams.find(d => d.id === q.diagramId)?.parts.find(p => p.id === q.partId);
  const name = part?.name ?? q.partId;
  const tap = (id: string) => {
    if (tapped !== null) return;
    setTapped(id);
    onAnswer(id === q.partId, id);
  };
  let marks: Mark[] | undefined;
  if (tapped !== null) marks = tapped === q.partId ? [{ partId: q.partId, kind: 'correct' }] : [{ partId: tapped, kind: 'wrong' }, { partId: q.partId, kind: 'correct' }];
  return (
    <div className="question">
      <h2 className="prompt">Napauta: {name}</h2>
      <DiagramView diagramId={q.diagramId} marks={marks} onTap={tap} />
      {tapped !== null && tapped !== q.partId ? (
        <p className="muted">
          Napautit: {diagrams.find(d => d.id === q.diagramId)?.parts.find(p => p.id === tapped)?.name ?? tapped} (punainen). Oikea: {name} (vihreä).
        </p>
      ) : null}
    </div>
  );
}

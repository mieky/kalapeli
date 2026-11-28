import { useState } from 'react';
import type { GeneratedQuestion } from '../../types';
import { diagrams } from '../../data/diagrams';
import { DiagramView, type Mark } from '../DiagramView';

type Q = Extract<GeneratedQuestion, { type: 'diagramTap' }>;

export function DiagramTap({ q, onAnswer, revealWrong = true }: { q: Q; onAnswer: (correct: boolean, detail?: unknown) => void; revealWrong?: boolean }) {
  const [tapped, setTapped] = useState<string | null>(null);
  const part = diagrams.find(d => d.id === q.diagramId)?.parts.find(p => p.id === q.partId);
  const name = part?.name ?? q.partId;
  const tap = (id: string) => {
    if (tapped !== null) return;
    setTapped(id);
    onAnswer(id === q.partId, id);
  };
  const tappedPart = tapped ? diagrams.find(d => d.id === q.diagramId)?.parts.find(p => p.id === tapped) : undefined;
  const tappedName = tappedPart?.name ?? tapped ?? '';
  let marks: Mark[] | undefined;
  if (tapped !== null) {
    marks = tapped === q.partId
      ? [{ partId: q.partId, kind: 'correct', label: name }]
      : [{ partId: tapped, kind: 'wrong', label: revealWrong ? tappedName : 'väärä osa' }, { partId: q.partId, kind: 'correct', label: name }];
  }
  return (
    <div className="question">
      <h2 className="prompt">Napauta: {name}</h2>
      <DiagramView diagramId={q.diagramId} marks={marks} onTap={tap} />
      {tapped !== null && tapped !== q.partId ? (
        <div className="tapped-info">
          {revealWrong ? (
            <>
              <div>❌ Napautit: <strong>{tappedName}</strong></div>
              {tappedPart?.explain ? <div className="tapped-explain">{tappedName[0]!.toUpperCase() + tappedName.slice(1)}: {tappedPart.explain}</div> : null}
            </>
          ) : (
            <div>❌ Napautit väärää osaa (punainen).</div>
          )}
          <div>✅ Oikea osa: <strong>{name}</strong> (vihreä)</div>
        </div>
      ) : null}
    </div>
  );
}

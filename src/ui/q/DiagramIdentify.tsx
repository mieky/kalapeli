import type { GeneratedQuestion } from '../../types';
import { DiagramView } from '../DiagramView';
import { MultipleChoice } from './MultipleChoice';

type Q = Extract<GeneratedQuestion, { type: 'diagramIdentify' }>;

export function DiagramIdentify({ q, onAnswer }: { q: Q; onAnswer: (correct: boolean, detail?: unknown) => void }) {
  return (
    <MultipleChoice
      prompt="Mikä korostettu osa on?"
      choices={q.choices}
      top={<DiagramView diagramId={q.diagramId} highlight={q.partId} />}
      onAnswer={onAnswer}
    />
  );
}

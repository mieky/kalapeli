import { useEffect, useRef } from 'react';

interface Props {
  correct: boolean;
  answer: string;
  explain: string;
  page: number;
  points: number;
  last: boolean;
  onNext: () => void;
}

export function Feedback({ correct, answer, explain, page, points, last, onNext }: Props) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    btn.current?.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    btn.current?.focus({ preventScroll: true });
  }, []);
  return (
    <section className={'feedback ' + (correct ? 'is-ok' : 'is-bad')} aria-live="polite">
      <h2>{correct ? '✅ Oikein!' : '❌ Ei aivan'}{correct && points > 0 ? <span className="points"> +{points}</span> : null}</h2>
      <p className="fb-answer"><strong>Oikea vastaus:</strong> {answer}</p>
      <p>{explain}</p>
      <p className="muted">Kirja s. {page}</p>
      <button ref={btn} className="btn btn-primary btn-big" onClick={onNext}>{last ? 'Tulokset' : 'Seuraava'}</button>
    </section>
  );
}

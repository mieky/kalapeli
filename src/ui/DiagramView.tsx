import { useEffect, useMemo, useRef } from 'react';
import { diagrams } from '../data/diagrams';
import type { Diagram } from '../types';

const svgFiles = import.meta.glob('../diagrams/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function svgFor(id: Diagram['id']): string | undefined {
  return svgFiles[`../diagrams/${id}.svg`];
}

export interface Mark { partId: string; kind: 'correct' | 'wrong'; label?: string }

interface Props {
  diagramId: Diagram['id'];
  highlight?: string;
  marks?: Mark[];
  onTap?: (partId: string) => void;
}

function parseViewBox(svg: string): { w: number; h: number } {
  const m = /viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/.exec(svg);
  return m ? { w: Number(m[1]), h: Number(m[2]) } : { w: 1000, h: 600 };
}

export function DiagramView({ diagramId, highlight, marks, onTap }: Props) {
  const svg = svgFor(diagramId);
  const ref = useRef<HTMLDivElement>(null);
  const diagram = diagrams.find(d => d.id === diagramId);
  const vb = useMemo(() => (svg ? parseViewBox(svg) : { w: 1000, h: 600 }), [svg]);
  const marksKey = JSON.stringify(marks ?? []);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const clear = () => root.querySelectorAll('.is-highlight,.is-correct,.is-wrong').forEach(e => e.classList.remove('is-highlight', 'is-correct', 'is-wrong'));
    clear();
    const find = (id: string) => root.querySelector(`[data-part="${id}"]`);
    if (highlight) find(highlight)?.classList.add('is-highlight');
    for (const m of JSON.parse(marksKey) as Mark[]) find(m.partId)?.classList.add(m.kind === 'correct' ? 'is-correct' : 'is-wrong');
    return clear;
  }, [svg, highlight, marksKey]);

  if (!svg) return <p className="muted">Kaavio puuttuu.</p>;

  const rings: { partId: string; cls: string }[] = [];
  if (highlight) rings.push({ partId: highlight, cls: 'ring-highlight' });
  for (const m of marks ?? []) rings.push({ partId: m.partId, cls: m.kind === 'correct' ? 'ring-correct' : 'ring-wrong' });

  const handleClick = (e: React.MouseEvent) => {
    if (!onTap) return;
    const el = (e.target as Element).closest('[data-part]');
    const id = el?.getAttribute('data-part');
    if (id) onTap(id);
  };

  const ratio = vb.w / vb.h;
  // A wide diagram (fish) may use the full width; a tall one (starflower) is capped at 60vh.
  const wide = ratio > 1.5;
  return (
    <>
    <div
      className={'diagram' + (onTap ? ' is-tappable' : '')}
      style={{ width: wide ? '100%' : `min(100%, calc(60vh * ${ratio}))`, aspectRatio: `${vb.w} / ${vb.h}` }}
    >
      <div ref={ref} className="diagram-svg" onClick={handleClick} dangerouslySetInnerHTML={{ __html: svg }} />
      {rings.map(r => {
        const a = diagram?.parts.find(p => p.id === r.partId)?.anchor;
        if (!a) return null;
        return <span key={r.cls + r.partId} className={'ring ' + r.cls} style={{ left: `${(a.x / vb.w) * 100}%`, top: `${(a.y / vb.h) * 100}%` }} />;
      })}
      {(marks ?? []).filter(m => m.label).map(m => {
        const a = diagram?.parts.find(p => p.id === m.partId)?.anchor;
        if (!a) return null;
        // Name label above the ring (or below it if the part is right at the top edge); kept inside the image.
        const left = Math.min(Math.max((a.x / vb.w) * 100, 14), 86);
        const top = (a.y / vb.h) * 100;
        const below = top < 18;
        return (
          <span
            key={'tag' + m.partId}
            className={'part-tag ' + (m.kind === 'correct' ? 'tag-correct' : 'tag-wrong') + (below ? ' tag-below' : '')}
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            {m.kind === 'correct' ? '✅ ' : '❌ '}{m.label}
          </span>
        );
      })}
    </div>
    {wide && onTap && (
      <p className="rotate-hint" role="note">
        <span className="rotate-icon" aria-hidden="true">📱</span>
        Käännä puhelin vaakaan – kuva on silloin isompi ja pieniin osiin on helpompi osua.
      </p>
    )}
    </>
  );
}

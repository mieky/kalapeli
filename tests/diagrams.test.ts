import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { diagrams } from '../src/data/diagrams';

const files: Record<string, string> = {
  kala: 'src/diagrams/kala.svg',
  metsatahti: 'src/diagrams/metsatahti.svg',
};

describe('kaaviot', () => {
  it('on kaksi kaaviota', () => {
    expect(diagrams.map((d) => d.id).sort()).toEqual(['kala', 'metsatahti']);
  });

  for (const d of diagrams) {
    describe(d.id, () => {
      const svg = readFileSync(files[d.id], 'utf8');
      const svgParts = [...svg.matchAll(/data-part="([^"]+)"/g)].map((m) => m[1]);
      const vb = /viewBox="0 0 (\d+) (\d+)"/.exec(svg)!;
      const [w, h] = [Number(vb[1]), Number(vb[2])];

      it('data-part-arvot vastaavat diagrams.ts:ää', () => {
        expect(new Set(svgParts).size).toBe(svgParts.length);
        expect([...svgParts].sort()).toEqual(d.parts.map((p) => p.id).sort());
      });

      it('ei sisällä text-elementtejä', () => {
        expect(svg).not.toContain('<text');
      });

      it('värit annetaan varaväreillä', () => {
        expect(svg).not.toMatch(/var\(--[\w-]+\)/);
      });

      it('ankkurit ovat viewBoxin sisällä', () => {
        for (const p of d.parts) {
          expect(p.anchor.x).toBeGreaterThan(0);
          expect(p.anchor.x).toBeLessThan(w);
          expect(p.anchor.y).toBeGreaterThan(0);
          expect(p.anchor.y).toBeLessThan(h);
        }
      });

      it('ankkurien keskinäinen etäisyys on vähintään 30', () => {
        for (let i = 0; i < d.parts.length; i++) {
          for (let j = i + 1; j < d.parts.length; j++) {
            const a = d.parts[i].anchor;
            const b = d.parts[j].anchor;
            expect(Math.hypot(a.x - b.x, a.y - b.y), `${d.parts[i].id}-${d.parts[j].id}`).toBeGreaterThanOrEqual(30);
          }
        }
      });

      it('osilla on nimi ja selitys, ja sivu on oikea', () => {
        expect(d.page).toBe(d.id === 'kala' ? 97 : 75);
        for (const p of d.parts) {
          expect(p.name.length).toBeGreaterThan(0);
          expect(p.explain.length).toBeGreaterThan(0);
        }
      });
    });
  }

  it('osien lukumäärät', () => {
    expect(diagrams.find((d) => d.id === 'kala')!.parts).toHaveLength(17);
    expect(diagrams.find((d) => d.id === 'metsatahti')!.parts).toHaveLength(9);
  });
});

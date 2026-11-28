import { useEffect, useMemo, useRef } from 'react';

const COLORS = ['#ff4d6d', '#ffd166', '#06d6a0', '#4cc9f0', '#b388ff', '#ff9f1c', '#f15bb5'];
const EMOJIS = ['🐟', '🐠', '🐡', '🎉', '⭐', '🌼', '🦎', '🎣', '✨'];
const CHEERS = [
  'Kalat taputtavat evillään!',
  'Hauki hymyilee kaikilla hampaillaan!',
  'Darwin olisi ylpeä!',
  'Uimarakko täynnä onnea – nousit pintaan!',
  'Metsätähti kukkii sinun kunniaksesi!',
  'Saimaannorppa heittää kuperkeikan!',
  'Kylkiviiva aistii: täällä on mestari!',
  'Mehiläiset tanssivat voittotanssia!',
];

interface Piece {
  x: number; y: number; vx: number; vy: number;
  rot: number; vr: number; size: number; color: string;
  shape: 'rect' | 'circle' | 'emoji'; emoji: string; wobble: number;
}

function reducedMotion(): boolean {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
}

/** Full-screen confetti. Changing `burstKey` triggers a new burst. */
export function Confetti({ burstKey }: { burstKey: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pieces = useRef<Piece[]>([]);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (reducedMotion()) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    pieces.current = [];
    const w = window.innerWidth, h = window.innerHeight;
    // dir: -1 = tilt left, 1 = right, 0 = straight up
    const burst = (x: number, y: number, n: number, spread: number, dir = 0) => {
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + dir * 0.5 + (Math.random() - 0.5) * spread;
        const sp = 6 + Math.random() * 10;
        const r = Math.random();
        pieces.current.push({
          x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 0.3,
          size: 6 + Math.random() * 8, color: COLORS[i % COLORS.length]!,
          shape: r < 0.12 ? 'emoji' : r < 0.55 ? 'rect' : 'circle',
          emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)]!,
          wobble: Math.random() * 10,
        });
      }
    };
    // Two cannons from the bottom corners and a rain from the top
    burst(0, h, 90, 0.8, 1);
    burst(w, h, 90, 0.8, -1);
    const t1 = window.setTimeout(() => burst(w / 2, h * 0.35, 120, Math.PI * 2), 700);
    const t2 = window.setTimeout(() => {
      for (let i = 0; i < 60; i++) burst(Math.random() * w, -20, 1, 0.4);
      pieces.current.slice(-60).forEach(p => { p.vy = 1 + Math.random() * 3; });
    }, 1400);

    const tick = () => {
      const h = window.innerHeight;
      ctx.clearRect(0, 0, window.innerWidth + 100, h + 100);
      const ps = pieces.current;
      for (const p of ps) {
        p.vy += 0.25; p.vx *= 0.99; p.vy *= 0.99;
        p.x += p.vx + Math.sin((p.y + p.wobble * 20) / 30) * 0.8;
        p.y += p.vy; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.shape === 'emoji') {
          ctx.font = `${p.size * 2.4}px system-ui, "Apple Color Emoji", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(p.emoji, 0, 0);
        } else {
          ctx.fillStyle = p.color;
          if (p.shape === 'rect') ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          else { ctx.beginPath(); ctx.arc(0, 0, p.size / 3, 0, Math.PI * 2); ctx.fill(); }
        }
        ctx.restore();
      }
      pieces.current = ps.filter(p => p.y < h + 60);
      if (pieces.current.length > 0) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf.current);
      window.clearTimeout(t1); window.clearTimeout(t2);
      window.removeEventListener('resize', resize);
    };
  }, [burstKey]);

  return <canvas ref={canvasRef} className="confetti" aria-hidden="true" />;
}

/** Celebration title and a silly compliment for a full round. */
export function PerfectBanner({ onMore }: { onMore: () => void }) {
  const cheer = useMemo(() => CHEERS[Math.floor(Math.random() * CHEERS.length)]!, []);
  return (
    <div className="perfect" role="status">
      <div className="perfect-title" aria-label="Täydellinen!">
        {'TÄYDELLINEN!'.split('').map((ch, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.07}s` }}>{ch}</span>
        ))}
      </div>
      <div className="perfect-emojis" aria-hidden="true">
        {['🐟', '🎉', '🐠', '🏆', '🐡', '🎉', '🐟'].map((e, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.12}s` }}>{e}</span>
        ))}
      </div>
      <p className="perfect-cheer">{cheer}</p>
      <button className="btn perfect-more" onClick={onMore}>🎊 Lisää konfettia!</button>
    </div>
  );
}

// Pienet ääniefektit Web Audiolla (ei äänitiedostoja).

const KEY = 'kalapeli.sound';
let ctx: AudioContext | null = null;

export function soundEnabled(): boolean {
  try { return localStorage.getItem(KEY) !== 'off'; } catch { return true; }
}

export function setSoundEnabled(on: boolean): void {
  try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* ei tallennusta */ }
}

function getCtx(): AudioContext | null {
  try {
    if (!ctx) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    // iOS voi jättää tilaan 'suspended' tai 'interrupted' (esim. puhelun tai lukituksen jälkeen).
    if (ctx.state !== 'running') void ctx.resume();
    return ctx;
  } catch { return null; }
}

function audio(): AudioContext | null {
  return soundEnabled() ? getCtx() : null;
}

// iOS Safari: äänen saa "auki" vain suoraan kosketustapahtumasta. Avataan se jokaisella
// kosketuksella (halpa), soittamalla hiljainen näyte – silloin myöhemmät soitot toimivat.
function unlock() {
  const ac = getCtx();
  if (!ac) return;
  try {
    const src = ac.createBufferSource();
    src.buffer = ac.createBuffer(1, 1, 22050);
    src.connect(ac.destination);
    src.start(0);
  } catch { /* ei haittaa */ }
}
if (typeof document !== 'undefined') {
  for (const ev of ['touchend', 'pointerdown', 'keydown'] as const) {
    document.addEventListener(ev, unlock, { passive: true, capture: true });
  }
}

function tone(ac: AudioContext, freq: number, start: number, dur: number, vol = 0.18, type: OscillatorType = 'sine') {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(vol, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.02);
}

/** Ajoittaa äänen vasta, kun AudioContext on käynnissä: iOS:llä herätys kestää hetken,
 *  ja sinä aikana currentTime seisoo – heti ajoitetut sävelet ehtisivät vanhentua. */
function play(fn: (ac: AudioContext, t: number) => void): void {
  const ac = audio();
  if (!ac) return;
  const run = () => fn(ac, ac.currentTime + 0.03);
  if (ac.state === 'running') run();
  else ac.resume().then(run, () => {});
}

/** Äänilähteen tila diagnostiikkaa varten. */
export function audioState(): string {
  return ctx ? ctx.state : 'ei luotu';
}

const streakShift = (streak: number) => Math.pow(2, Math.min(Math.max(streak - 1, 0), 7) / 12);

/** Kilahdus oikeasta vastauksesta; sävel nousee putken mukana (max +7 puolisäveltä). */
export function playCorrect(streak: number): void {
  const shift = streakShift(streak);
  play((ac, t) => {
  tone(ac, 784 * shift, t, 0.18);          // G5
  tone(ac, 1175 * shift, t + 0.08, 0.35);  // D6
  tone(ac, 2350 * shift, t + 0.08, 0.25, 0.04, 'triangle'); // kimallus
  });
}

/** Pieni fanfaari täydelle kierrokselle. */
export function playFanfare(): void {
  play((ac, t) => {
    const notes = [523, 659, 784, 1047, 784, 1047, 1319];
    notes.forEach((f, i) => tone(ac, f, t + i * 0.11, i === notes.length - 1 ? 0.7 : 0.16, 0.16, 'triangle'));
    tone(ac, 262, t + 0.66, 0.7, 0.1, 'sine');
  });
}

/** "Blub blub" – kaksi kuplaa: sinisävel, jonka korkeus pyyhkäisee nopeasti ylös. */
export function playBlub(streak: number): void {
  const shift = streakShift(streak);
  play((ac, t) => {
  const bubble = (start: number, from: number, to: number, dur: number, vol: number) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(from * shift, start);
    osc.frequency.exponentialRampToValueAtTime(to * shift, start + dur);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(vol, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  };
  bubble(t, 260, 900, 0.09, 0.28);
  bubble(t + 0.13, 320, 1150, 0.1, 0.24);
  bubble(t + 0.24, 500, 1600, 0.06, 0.1);
  });
}

import type { Topic, TopicId } from '../types';

export const topics: Topic[] = [
  { id: 'lisaantyminen', title: 'Kaikki eliöt lisääntyvät', emoji: '🌱', pages: 's. 32–39' },
  { id: 'evoluutio', title: 'Eliöt sopeutuvat', emoji: '🦎', pages: 's. 40–47' },
  { id: 'kasvit', title: 'Kasvit', emoji: '🌿', pages: 's. 72–79' },
  { id: 'kalat', title: 'Kalat', emoji: '🐟', pages: 's. 96–105' },
  { id: 'kalalajit', title: 'Suomen kalalajit', emoji: '🎣', pages: 's. 102–103' },
  { id: 'kalan_osat', title: 'Kalan rakenne', emoji: '🔬', pages: 's. 97' },
  { id: 'kasvin_osat', title: 'Metsätähden rakenne', emoji: '🌼', pages: 's. 75' },
];

/** Sallitut sivuvälit aiheittain (validointia varten). */
export const topicPageRange: Record<TopicId, [number, number]> = {
  lisaantyminen: [32, 39],
  evoluutio: [40, 47],
  kasvit: [72, 79],
  kalat: [96, 105],
  kalalajit: [102, 103],
  kalan_osat: [97, 97],
  kasvin_osat: [75, 75],
};

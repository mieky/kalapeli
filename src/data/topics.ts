import type { Topic, TopicId } from '../types';

export const topics: Topic[] = [
  { id: 'lisaantyminen', title: 'Kaikki eliöt lisääntyvät', emoji: '🌱', pages: 's. 32–39', chapter: 4 },
  { id: 'evoluutio', title: 'Eliöt sopeutuvat', emoji: '🦎', pages: 's. 40–47', chapter: 5 },
  { id: 'kasvit', title: 'Kasvit', emoji: '🌿', pages: 's. 72–79', chapter: 9 },
  { id: 'kasvin_osat', title: 'Metsätähden rakenne', emoji: '🌼', pages: 's. 75', chapter: 9 },
  { id: 'kalat', title: 'Kalat', emoji: '🐟', pages: 's. 96–105', chapter: 12 },
  { id: 'kalalajit', title: 'Suomen kalalajit', emoji: '🎣', pages: 's. 102–103', chapter: 12 },
  { id: 'kalan_osat', title: 'Kalan rakenne', emoji: '🔬', pages: 's. 97', chapter: 12 },
];

/** Textbook chapters, for grouping topics on the home screen. */
export const chapters = [
  { n: 4, pages: 's. 32–39' },
  { n: 5, pages: 's. 40–47' },
  { n: 9, pages: 's. 72–79' },
  { n: 12, pages: 's. 96–105' },
];

/** Allowed page ranges per topic (for validation). */
export const topicPageRange: Record<TopicId, [number, number]> = {
  lisaantyminen: [32, 39],
  evoluutio: [40, 47],
  kasvit: [72, 79],
  kalat: [96, 105],
  kalalajit: [102, 103],
  kalan_osat: [97, 97],
  kasvin_osat: [75, 75],
};

import { fish } from '../data/fish';

/** Converts a public/ path (e.g. 'img/fish/ahven-1.webp') into a URL that works with the base path. */
export function imgUrl(src: string): string {
  return import.meta.env.BASE_URL + src;
}

export function fishById(id: string) {
  return fish.find(f => f.id === id);
}

export function fishImageSrc(fishId: string, imageIdx: number): string | undefined {
  const f = fishById(fishId);
  const img = f?.images[imageIdx] ?? f?.images[0];
  return img ? imgUrl(img.src) : undefined;
}

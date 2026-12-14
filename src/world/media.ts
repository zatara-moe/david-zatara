/* Reads the pixel size of a file in /public at build time, so screens can decide
   how to fit it (contain, or a light crop) without stretching. */
import sharp from 'sharp';
import path from 'node:path';

const cache = new Map<string, { w: number; h: number }>();
export async function mediaSize(src: string) {
  if (cache.has(src)) return cache.get(src)!;
  const m = await sharp(path.join(process.cwd(), 'public', src)).metadata();
  const size = { w: m.width ?? 16, h: m.height ?? 10 };
  cache.set(src, size);
  return size;
}

/** Within 12% of the screen's shape, crop lightly from the bottom; otherwise letterbox. Never stretch. */
export function fitFor(media: { w: number; h: number }, screen: { w: number; h: number }) {
  const a = media.w / media.h, b = screen.w / screen.h;
  const diff = Math.abs(a - b) / b;
  if (diff < 0.02) return 'cover';
  if (diff < 0.12) return 'cover-top';
  return 'contain';
}

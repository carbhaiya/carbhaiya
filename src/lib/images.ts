import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Returns a WebP srcset for a /images/*.jpg cover when the pre-generated
 * variants exist in public/images (e.g. name-480.webp, name-800.webp,
 * name-1200.webp). Falls back to undefined so new posts without variants
 * still render their original JPG. Generate variants for new covers with:
 *   480w q72, 800w q75, 1200w q78 WebP next to the JPG.
 */
export function webpSrcset(image: string): string | undefined {
  if (!image.startsWith('/images/') || !image.endsWith('.jpg')) return undefined;
  const base = image.slice(0, -4);
  const widths = [480, 800, 1200].filter((w) =>
    existsSync(join(process.cwd(), 'public', `${base}-${w}.webp`)),
  );
  if (!widths.length) return undefined;
  return widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ');
}

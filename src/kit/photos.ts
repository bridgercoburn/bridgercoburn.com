// Photo lookup. Every image on the site is a "slot" with an id.
// To fill a slot, drop a file named <id>.jpg (or .png/.webp/.avif) anywhere
// inside src/assets/photos/. Until then the slot shows a labeled placeholder.
import slots from '../photos.json';

type Meta = { default: ImageMetadata };
const files = import.meta.glob<Meta>('../assets/photos/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}', { eager: true });

const byId = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  const id = path.split('/').pop()!.replace(/\.[^.]+$/, '');
  byId.set(id, mod.default);
}

export type SlotDef = { w: number; h: number; alt?: string; note?: string };

export function slotDef(id: string): SlotDef | undefined {
  return (slots as unknown as { slots: Record<string, SlotDef> }).slots[id];
}

export function findPhoto(id: string): ImageMetadata | undefined {
  return byId.get(id);
}

// Numbered series, e.g. "gallery-1", "gallery-2"... Returns the ids that exist,
// or `fallback` placeholder ids when none have been added yet.
export function series(prefix: string, fallback = 6): string[] {
  const found = [...byId.keys()]
    .filter((id) => new RegExp(`^${prefix}-\\d+$`).test(id))
    .sort((a, b) => Number(a.split('-').pop()) - Number(b.split('-').pop()));
  if (found.length) return found;
  return Array.from({ length: fallback }, (_, i) => `${prefix}-${i + 1}`);
}

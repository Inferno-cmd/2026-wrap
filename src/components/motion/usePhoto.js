import { photoInfo, showPlaceholders } from '../../data/photos.js';
import { sampleFor } from './samples.js';

/*
  Finds the photo for a slot such as "dream-1".
  A slot with no photo shows placeholder art while showPlaceholders is true (see data/photos.js).
  Vite collects every image in src/assets/photos, so adding a file named after a slot is all it takes.
*/
const files = import.meta.glob('../../assets/photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const bySlot = {};
Object.entries(files).forEach(([path, url]) => {
  const name = path.split('/').pop().replace(/\.[^.]+$/, '');
  bySlot[name] = url;
});

export function getPhoto(slot) {
  const src = bySlot[slot] || (showPlaceholders ? sampleFor(slot) : null);
  if (!src) return null;
  return { src, alt: (photoInfo[slot] && photoInfo[slot].alt) || '' };
}

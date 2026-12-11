import { photoInfo, showPlaceholders, useRealPhotos } from '../../data/photos.js';
import { sampleFor } from './samples.js';

/*
  Finds the picture for a slot such as "dream-1".
  By default every slot shows its built-in illustration (see data/photos.js). Set useRealPhotos to true
  and a file named after the slot in src/assets/photos replaces its illustration.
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
  const src = (useRealPhotos && bySlot[slot]) || (showPlaceholders ? sampleFor(slot) : null);
  if (!src) return null;
  return { src, alt: (photoInfo[slot] && photoInfo[slot].alt) || '' };
}

import { getPhoto } from './usePhoto.js';

/*
  Up to three photos laid out like prints on a table. They fan out from one
  pile when scrolled into view, and each print tilts toward the pointer on hover.
  Slots without a photo are skipped; with no photos at all nothing is rendered.

    <PhotoStack slots={['dream-1', 'dream-2', 'dream-3']} />
*/
const CARD_WIDTH = 54; // percent of the stack's width

const LAYOUTS = {
  1: [{ left: 8, top: 0, w: 84, r: -1.5 }],
  2: [
    { left: 0, top: 10, w: CARD_WIDTH, r: -3.5 },
    { left: 46, top: 30, w: CARD_WIDTH, r: 3 },
  ],
  3: [
    { left: 0, top: 6, w: CARD_WIDTH, r: -4 },
    { left: 23, top: 38, w: CARD_WIDTH, r: 1.5 },
    { left: 46, top: 2, w: CARD_WIDTH, r: 4 },
  ],
};

function tilt(event) {
  if (event.pointerType === 'touch') return;
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
  el.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
  el.style.setProperty('--sc', '1.04');
}

function untilt(event) {
  const style = event.currentTarget.style;
  style.removeProperty('--rx');
  style.removeProperty('--ry');
  style.removeProperty('--sc');
}

export default function PhotoStack({ slots }) {
  const photos = slots.map((slot) => ({ slot, photo: getPhoto(slot) })).filter((item) => item.photo);
  if (!photos.length) return null;

  const layout = LAYOUTS[Math.min(photos.length, 3)];

  return (
    <div className={`pstack rv${photos.length === 1 ? ' one' : ''}`}>
      {photos.slice(0, 3).map(({ slot, photo }, i) => {
        const spot = layout[i];
        const centreLeft = (100 - spot.w) / 2;
        const gather = ((centreLeft - spot.left) / spot.w) * 100; // how far this print starts from the pile
        return (
          <div
            className="pcard"
            key={slot}
            style={{
              '--l': `${spot.left}%`,
              '--t': `${spot.top}%`,
              '--w': `${spot.w}%`,
              '--r': `${spot.r}deg`,
              '--gx': `${gather.toFixed(1)}%`,
              '--k': i,
              '--z': i + 1,
            }}
            onPointerMove={tilt}
            onPointerLeave={untilt}
          >
            <div className="pcard-face">
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

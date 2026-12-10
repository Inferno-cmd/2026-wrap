import { useRef } from 'react';
import { getPhoto } from './usePhoto.js';
import { useParallax } from './parallax.js';

/*
  A framed photo with three motions: it unmasks as it scrolls into view (the clip is on an inner layer so the scroll watcher can always see the frame),
  it drifts slower than the page (parallax), and it slowly zooms (Ken Burns).
  Renders nothing when the slot has no photo.

    <ParallaxImage slot="fun-1" aspect="16 / 9" />
*/
export default function ParallaxImage({ slot, aspect = '16 / 9', extend = 0.12, kenBurns = true, className = '' }) {
  const photo = getPhoto(slot);
  const layer = useRef(null);
  useParallax(layer, extend);

  if (!photo) return null;

  return (
    <figure className={`pimage rv rv-unmask ${className}`.trim()} style={{ aspectRatio: aspect }}>
      <div className="pimage-clip">
        <div className="pimage-layer" ref={layer} style={{ top: `-${extend * 100}%`, bottom: `-${extend * 100}%` }}>
          <img
            className={kenBurns ? 'kb' : undefined}
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </figure>
  );
}

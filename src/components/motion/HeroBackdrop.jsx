import { useRef } from 'react';
import { getPhoto } from './usePhoto.js';
import { useParallax } from './parallax.js';

/*
  An optional photo behind the hero title. It drifts as you scroll and slowly zooms.
  A dark wash keeps the title readable and the bottom fades into the mountains.
  Add src/assets/photos/hero.jpg to switch it on; without it the hero stays the night sky.
*/
export default function HeroBackdrop() {
  const photo = getPhoto('hero');
  const layer = useRef(null);
  useParallax(layer, 0.18);

  if (!photo) return null;

  return (
    <div className="hero-photo" aria-hidden="true">
      <div className="hero-photo-layer" ref={layer} style={{ top: '-18%', bottom: '-18%' }}>
        <img className="kb" src={photo.src} alt="" decoding="async" />
      </div>
    </div>
  );
}

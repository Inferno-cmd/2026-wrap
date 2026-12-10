import { useEffect } from 'react';

/*
  Scroll engine for the photo motion. One shared scroll listener drives every
  parallax image, so many images cost no more than one.
  Visitors who prefer reduced motion get still images.
*/

export const prefersReducedMotion =
  typeof window !== 'undefined' &&
  !!window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const callbacks = new Set();
let frame = 0;
let bound = false;

function run() {
  frame = 0;
  callbacks.forEach((fn) => fn());
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(run);
}

function onScrollFrame(fn) {
  if (prefersReducedMotion) return () => {};
  if (!bound) {
    bound = true;
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }
  callbacks.add(fn);
  schedule();
  return () => callbacks.delete(fn);
}

/*
  Slides `layerRef` slower than the page while its parent frame scrolls through the screen.
  `extend` is how much taller than the frame the layer is (0.12 = 12% extra top and bottom),
  which is the room the layer has to travel without ever showing a gap.
*/
export function useParallax(layerRef, extend = 0.12) {
  useEffect(() => {
    const layer = layerRef.current;
    const frameEl = layer && layer.parentElement;
    if (!layer || !frameEl) return undefined;

    return onScrollFrame(() => {
      const box = frameEl.getBoundingClientRect();
      const vh = window.innerHeight;
      if (box.bottom < -300 || box.top > vh + 300) return;
      // -1 when the frame enters from the bottom, +1 when it leaves at the top
      const progress = (box.top + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2);
      const clamped = Math.max(-1, Math.min(1, progress));
      layer.style.transform = `translate3d(0, ${(-clamped * extend * box.height).toFixed(1)}px, 0)`;
    });
  }, [layerRef, extend]);
}

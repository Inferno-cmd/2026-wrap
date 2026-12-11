import { useEffect, useRef, useState } from 'react';

/*
  "2026 in numbers": a bento grid of flip cards. Tap a card to see the story behind the number.
  Edit the list below to change, add or remove cards.
    to / from   a number that counts up when the section scrolls into view
    text        a fixed word or symbol instead of a counting number
*/
const tiles = [
  { id: 'april', emoji: '🥟', theme: 'peach', text: 'April', label: 'the month I started a food business', back: 'Chips, samosas and blended juice, served at a busy centre.' },
  { id: 'menu', emoji: '🧃', theme: 'gold', from: 3, to: 6, arrow: true, label: 'products on my menu after I adapted', back: 'The market shifted, so the menu did too.' },
  { id: 'swim', emoji: '🏊‍♀️', theme: 'aqua', to: 1, label: 'brand-new skill: swimming', back: 'Something I didn’t know how to do. Now I can.' },
  { id: 'school', emoji: '🎓', theme: 'lilac', to: 8, label: 'things on my grad-school to-do list', back: 'Research, essays, recommendation letters, scholarships and more.' },
  { id: 'chapters', emoji: '📖', theme: 'sky', to: 9, label: 'chapters in this story', back: 'From where I started to what comes next.' },
  { id: 'again', emoji: '🌱', theme: 'rose', text: '∞', label: 'times I chose to try again', back: 'Progress is not always visible, but it still counts.' },
];

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    if (!('IntersectionObserver' in window)) {
      setSeen(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, seen];
}

function Counting({ from = 0, to, run }) {
  const [value, setValue] = useState(reducedMotion() ? to : from);

  useEffect(() => {
    if (!run || reducedMotion()) return undefined;
    let frame = 0;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / 1400);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(from + (to - from) * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, from, to]);

  return <>{value}</>;
}

export default function YearAtAGlance() {
  const [gridRef, seen] = useSeen();
  const [flipped, setFlipped] = useState({});

  function toggle(id) {
    setFlipped((current) => ({ ...current, [id]: !current[id] }));
  }

  return (
    <section className="glance" aria-labelledby="t-glance">
      <div className="wrap">
        <h2 className="kicker rv" id="t-glance">2026 in numbers</h2>
        <p className="glance-hint rv">Tap a card to flip it.</p>
        <ul className="bento" ref={gridRef}>
          {tiles.map((tile, index) => {
            const isFlipped = !!flipped[tile.id];
            return (
              <li className="rv" style={{ '--d': `${index * 0.07}s` }} key={tile.id}>
                <button
                  type="button"
                  className={`tile ${tile.theme}${isFlipped ? ' flipped' : ''}`}
                  aria-pressed={isFlipped}
                  onClick={() => toggle(tile.id)}
                >
                  <span className="tile-inner">
                    <span className="tile-face tile-front" aria-hidden={isFlipped}>
                      <span className="tile-emoji" aria-hidden="true">{tile.emoji}</span>
                      <span className="tile-flip" aria-hidden="true">tap ↻</span>
                      <span className="tile-num">
                        {tile.text ? tile.text : (
                          <>
                            {tile.arrow && <>{tile.from}<i> → </i></>}
                            <Counting from={tile.arrow ? tile.from : 0} to={tile.to} run={seen} />
                          </>
                        )}
                      </span>
                      <span className="tile-label">{tile.label}</span>
                    </span>
                    <span className="tile-face tile-back" aria-hidden={!isFlipped}>
                      {tile.back}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

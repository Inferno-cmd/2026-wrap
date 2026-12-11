import { useCallback, useEffect, useRef, useState } from 'react';
import { cards, goals } from '../data/story.js';
import { saveCardImage } from './story/shareCard.js';

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function dealGoals() {
  const pool = [...goals];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 3);
}

/* A number that counts up from one value to another when its card appears */
function CountUp({ from, to }) {
  const [value, setValue] = useState(prefersReducedMotion() ? to : from);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let frame = 0;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / 1500);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(from + (to - from) * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    const delay = window.setTimeout(() => { frame = requestAnimationFrame(tick); }, 500);
    return () => {
      window.clearTimeout(delay);
      cancelAnimationFrame(frame);
    };
  }, [from, to]);

  return (
    <p className="s-count" aria-label={`${from} to ${to}`}>
      <span aria-hidden="true">{from}</span>
      <i aria-hidden="true">→</i>
      <b aria-hidden="true">{value}</b>
    </p>
  );
}

/* Three face-down cards: pick one to flip it and reveal a goal for 2027 */
function PickCards() {
  const [deal, setDeal] = useState(dealGoals);
  const [chosen, setChosen] = useState(null);

  function shuffle() {
    setChosen(null);
    setDeal(dealGoals());
  }

  return (
    <>
      <div className="picks">
        {deal.map((goal, index) => {
          const isChosen = chosen === index;
          const className = `pick${isChosen ? ' flipped' : ''}${chosen !== null && !isChosen ? ' dim' : ''}`;
          return (
            <button
              type="button"
              key={goal.text}
              className={className}
              disabled={chosen !== null && !isChosen}
              aria-label={isChosen ? undefined : 'Mystery card. Tap to reveal.'}
              onClick={() => setChosen(index)}
            >
              <span className="pick-inner">
                <span className="pick-back" aria-hidden="true">✦</span>
                <span className="pick-front">
                  <em>{goal.emoji}</em>
                  {goal.text}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {chosen !== null && (
        <div className="s-actions">
          <button type="button" className="s-btn" onClick={shuffle}>Shuffle again</button>
        </div>
      )}
    </>
  );
}

function CardBody({ card, onReplay, onReadMore, onSave }) {
  return (
    <>
      {card.emoji && <div className="s-emoji" aria-hidden="true">{card.emoji}</div>}
      {card.kicker && <p className="s-kicker">{card.kicker}</p>}

      {card.kind === 'words' && (
        <ul className="s-words">
          {card.words.map((word, index) => <li key={word} style={{ '--i': index }}>{word}</li>)}
        </ul>
      )}
      {card.kind === 'count' && <CountUp from={card.from} to={card.to} />}
      {card.big && <h2 className="s-big">{card.big}</h2>}
      {card.text && <p className="s-text">{card.text}</p>}
      {card.kind === 'title' && <p className="s-hint">Tap to begin ›</p>}
      {card.kind === 'pick' && <PickCards />}
      {card.kind === 'outro' && (
        <div className="s-actions">
          <button type="button" className="s-btn solid" onClick={onReadMore}>Read the full story</button>
          <button type="button" className="s-btn" onClick={onSave}>Save this card</button>
          <button type="button" className="s-btn" onClick={onReplay}>Watch again</button>
        </div>
      )}
    </>
  );
}

export default function StoryMode({ onClose, onToast }) {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [hidden, setHidden] = useState(false);
  const rootRef = useRef(null);
  const holdTimer = useRef(0);
  const heldLong = useRef(false);
  const touchStartX = useRef(null);
  const autoplay = useRef(!prefersReducedMotion()).current;

  const card = cards[index];
  const paused = held || hidden;
  const lastIndex = cards.length - 1;

  const goNext = useCallback(() => setIndex((i) => Math.min(lastIndex, i + 1)), [lastIndex]);
  const goPrev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);

  /* Dialog behaviour: lock page scroll, focus in, keys, return focus on close */
  useEffect(() => {
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    rootRef.current?.querySelector('.s-close')?.focus();

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'Tab' && rootRef.current) {
        const focusable = rootRef.current.querySelectorAll('button:not([disabled])');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!rootRef.current.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    function onVisibility() {
      setHidden(document.hidden);
    }

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', onVisibility);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(holdTimer.current);
      opener?.focus?.();
    };
  }, [onClose, goNext, goPrev]);

  /* Press and hold anywhere on the card to pause; a quick tap moves on */
  function pressStart() {
    heldLong.current = false;
    window.clearTimeout(holdTimer.current);
    holdTimer.current = window.setTimeout(() => {
      heldLong.current = true;
      setHeld(true);
    }, 220);
  }

  function pressEnd() {
    window.clearTimeout(holdTimer.current);
    setHeld(false);
  }

  function tap(direction) {
    if (heldLong.current) {
      heldLong.current = false;
      return;
    }
    if (direction === 'next') goNext();
    else goPrev();
  }

  function onTouchStart(event) {
    touchStartX.current = event.touches[0].clientX;
  }

  function onTouchEnd(event) {
    if (touchStartX.current === null) return;
    const dx = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 60) return;
    if (dx < 0) goNext();
    else goPrev();
  }

  async function handleSave() {
    try {
      await saveCardImage(card);
      onToast('Card saved to your device');
    } catch {
      onToast('Sorry, the card could not be saved');
    }
  }

  const zoneProps = {
    onPointerDown: pressStart,
    onPointerUp: pressEnd,
    onPointerLeave: pressEnd,
    onPointerCancel: pressEnd,
  };

  return (
    <div
      className={`story t-${card.theme}${paused ? ' paused' : ''}`}
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="The Year Nobody Saw, short version"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="s-frame">
        <div className="s-bars" aria-hidden="true">
          {cards.map((item, i) => {
            const playing = i === index && autoplay && item.seconds;
            const state = i < index ? ' done' : i === index && !playing ? ' done' : '';
            return (
              <span className={`s-bar${state}`} key={item.id}>
                <i
                  className={playing ? 'run' : ''}
                  style={playing ? { '--dur': `${item.seconds}s` } : undefined}
                  onAnimationEnd={playing ? goNext : undefined}
                />
              </span>
            );
          })}
        </div>

        <div className="s-top">
          <span className="s-brand">The Year Nobody Saw</span>
          <button type="button" className="s-close" aria-label="Close story" onClick={() => onClose()}>✕</button>
        </div>

        <button type="button" className="s-zone sz-prev" aria-label="Previous card" onClick={() => tap('prev')} {...zoneProps} />
        <button type="button" className="s-zone sz-next" aria-label="Next card" onClick={() => tap('next')} {...zoneProps} />

        <section className="s-card" key={card.id} aria-live="polite">
          <CardBody
            card={card}
            onSave={handleSave}
            onReplay={() => setIndex(0)}
            onReadMore={() => onClose('#who')}
          />
        </section>

        {card.kind !== 'pick' && card.kind !== 'outro' && (
          <div className="s-foot">
            <button type="button" className="s-save" onClick={handleSave}>Save this card ↓</button>
          </div>
        )}
      </div>
    </div>
  );
}

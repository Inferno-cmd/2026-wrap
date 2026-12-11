import { useState } from 'react';

/*
  The invitation: three hidden messages. Tap a card to flip it and read what was behind the scenes.
  Edit the list below to change, add or remove cards.
*/
const hidden = [
  { id: 'nobody-knew', emoji: '🤫', theme: 'lilac', text: 'What nobody knew', back: 'Behind every quiet day were deadlines, drafts and research, and a dream competing for space.' },
  { id: 'plot-twist', emoji: '🌪️', theme: 'peach', text: 'The plot twist', back: 'I stopped waiting for opportunities to arrive and started building one of my own.' },
  { id: 'silence', emoji: '📬', theme: 'sky', text: 'Behind the silence', back: 'Some answers took time. The waiting taught me a patience I didn’t know I had.' },
];

export default function YearAtAGlance() {
  const [flipped, setFlipped] = useState({});

  function toggle(id) {
    setFlipped((current) => ({ ...current, [id]: !current[id] }));
  }

  return (
    <section className="glance" id="invite" aria-labelledby="t-glance">
      <div className="wrap">
        <h2 className="kicker rv" id="t-glance">The invitation</h2>
        <p className="lede rv">There was more happening than anyone could see. Come closer.</p>
        <p className="glance-hint rv">Tap a card to open a hidden message.</p>
        <ul className="bento">
          {hidden.map((tile, index) => {
            const isFlipped = !!flipped[tile.id];
            return (
              <li className="rv" style={{ '--d': `${index * 0.08}s` }} key={tile.id}>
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
                      <span className="tile-num sm">{tile.text}</span>
                      <span className="tile-label">a hidden message</span>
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

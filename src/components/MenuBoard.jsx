import { useState } from 'react';

const originalMenu = ['Chips', 'Samosas', 'Blended juice'];
const newMenu = ['Fruit salad', 'Coffee', 'Porridge'];

export default function MenuBoard() {
  const [isExpanded, setIsExpanded] = useState(false);

  function toggleMenu() {
    setIsExpanded((expanded) => !expanded);
  }

  return (
    <div className="board rv" data-pivot={isExpanded ? 'on' : 'off'}>
      <p className="board-tag">
        {isExpanded ? 'The pivot · Menu expanded' : 'April · Opening menu'}
      </p>
      <ul className="menu">
        {originalMenu.map((item) => (
          <li key={item}><div>{item}</div></li>
        ))}
        {newMenu.map((item) => (
          <li className="new" aria-hidden={!isExpanded} key={item}>
            <div>{item} <span className="new-tag">New</span></div>
          </li>
        ))}
      </ul>
      <p className="board-note" aria-live="polite">
        {isExpanded
          ? 'Instead of giving up, I adjusted my business model and added fruit salad, coffee and porridge.'
          : 'Chips, samosas and blended juice, served at a busy centre.'}
      </p>
      <button
        className="switch"
        type="button"
        aria-pressed={isExpanded}
        onClick={toggleMenu}
      >
        <span className="track" aria-hidden="true"><span className="knob" /></span>
        <span>Potato prices rise. The rain arrives.</span>
      </button>
    </div>
  );
}

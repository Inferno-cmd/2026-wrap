import { useState } from 'react';

const originalPlan = ['A perfect schedule', 'A flawless first draft', 'Everything on time'];
const newPlan = ['Flexibility', 'A backup plan', 'Asking for help'];

export default function MenuBoard() {
  const [isExpanded, setIsExpanded] = useState(false);

  function toggleMenu() {
    setIsExpanded((expanded) => !expanded);
  }

  return (
    <div className="board rv" data-pivot={isExpanded ? 'on' : 'off'}>
      <p className="board-tag">
        {isExpanded ? 'Version 2 · After the plot twist' : 'Version 1 · The tidy plan'}
      </p>
      <ul className="menu">
        {originalPlan.map((item) => (
          <li key={item}><div>{item}</div></li>
        ))}
        {newPlan.map((item) => (
          <li className="new" aria-hidden={!isExpanded} key={item}>
            <div>{item} <span className="new-tag">New</span></div>
          </li>
        ))}
      </ul>
      <p className="board-note" aria-live="polite">
        {isExpanded
          ? 'Instead of giving up, I changed the plan and kept the goal.'
          : 'On paper, everything is neat, ordered and on schedule.'}
      </p>
      <button
        className="switch"
        type="button"
        aria-pressed={isExpanded}
        onClick={toggleMenu}
      >
        <span className="track" aria-hidden="true"><span className="knob" /></span>
        <span>Reality arrives. The plan changes.</span>
      </button>
    </div>
  );
}

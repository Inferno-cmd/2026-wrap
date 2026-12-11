import ChapterFrame from './ChapterFrame.jsx';

const startedWith = [
  'A dream',
  'A long list of questions',
  'Stubborn hope',
  'No guarantees',
];

export default function ChapterWho() {
  return (
    <ChapterFrame
      sectionClass="s-who"
      id="who"
      labelId="t-who"
      chapter="Chapter 1 · The audacity to begin"
      title={<>The audacity to <em>begin.</em></>}
    >
      <div>
        <p className="lede rv">
          Every big story begins somewhere. Mine began with a dream that was bigger than my circumstances, and a decision to try anyway.
        </p>
        <p className="rv mut">
          I didn’t know how it would turn out. I only knew I couldn’t stay still.
        </p>
        <h3 className="sub rv">What I started with</h3>
        <ul className="chips rv">
          {startedWith.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <blockquote className="quote rv">A dream doesn’t need permission. It only needs a first step.</blockquote>
      </div>
    </ChapterFrame>
  );
}

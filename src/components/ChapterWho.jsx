import ChapterFrame from './ChapterFrame.jsx';

export default function ChapterWho() {
  return (
    <ChapterFrame
      sectionClass="s-who"
      id="who"
      labelId="t-who"
      chapter="Chapter 1 · Where I started"
      title={<>Education was never just a <em>certificate.</em></>}
    >
      <div>
        <p className="lede rv">
          I’m an Economics graduate who sees education as a door, not a destination.
        </p>
        <p className="rv mut">
          To me it means opportunity, independence and the chance to build a different future.
        </p>
        <p className="rv mut">
          That belief shaped how I approach everything: with responsibility, perseverance and a habit of chasing opportunities.
        </p>
        <blockquote className="quote rv">My circumstances do not have to determine my future.</blockquote>
      </div>
    </ChapterFrame>
  );
}

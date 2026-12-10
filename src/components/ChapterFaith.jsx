import ChapterFrame from './ChapterFrame.jsx';

export default function ChapterFaith() {
  return (
    <ChapterFrame
      sectionClass="s-faith"
      id="faith"
      labelId="t-faith"
      chapter="Chapter 8 · My faith and hope"
      title={<>Prayer kept me <em>steady.</em></>}
    >
      <div>
        <p className="lede rv">
          Throughout the year, prayer and faith were important sources of encouragement.
        </p>
        <p className="rv mut">
          There were moments when I could not see how everything would work out. I kept believing that difficult seasons do not last forever.
        </p>
        <blockquote className="quote rv">
          I learned to appreciate small opportunities, celebrate progress and stay hopeful, even when things were not moving according to my expectations.
        </blockquote>
      </div>
    </ChapterFrame>
  );
}

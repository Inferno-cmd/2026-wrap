import ChapterFrame from './ChapterFrame.jsx';

export default function ChapterFaith() {
  return (
    <ChapterFrame
      sectionClass="s-faith"
      id="faith"
      labelId="t-faith"
      chapter="Chapter 6 · Hope against the odds"
      title={<>Hope against <em>the odds.</em></>}
    >
      <div>
        <p className="lede rv">
          There were days when the uncertainty was louder than my confidence.
        </p>
        <p className="rv mut">
          I questioned, I paused, and I tried again. Hope didn’t always feel strong, but somehow it stayed.
        </p>
        <blockquote className="quote rv">
          Hope isn’t the absence of doubt. It’s what keeps you going anyway.
        </blockquote>
      </div>
    </ChapterFrame>
  );
}

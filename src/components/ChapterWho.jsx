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
          I am a young Kenyan woman with a degree in Economics, awarded First Class Honours by Maasai Mara University.
        </p>
        <p className="rv mut">
          I come from a humble background. To me, education represents opportunity, independence and the possibility of creating a different future.
        </p>
        <p className="rv mut">
          Being the 14th child in a family of 17 shaped my understanding of responsibility, perseverance and the importance of pursuing opportunities.
        </p>
        <blockquote className="quote rv">My circumstances do not have to determine my future.</blockquote>
      </div>
    </ChapterFrame>
  );
}

import ChapterFrame from './ChapterFrame.jsx';

const lookedLike = [
  'Quiet days at home.',
  'Long hours at a desk.',
  'Not much to show yet.',
];

const wasHappening = [
  'Deadlines met',
  'Drafts rewritten',
  'Dreams being built',
  'A business taking shape',
];

export default function ChapterQuiet() {
  return (
    <ChapterFrame
      sectionClass="s-quiet"
      id="quiet"
      labelId="t-quiet"
      chapter="Chapter 5 · The people who never saw the battle"
      title={<>The people who never saw <em>the battle.</em></>}
    >
      <div>
        <p className="lede rv">
          To some people, I was simply someone who spent too much time indoors.
        </p>
        <p className="rv mut">
          They never saw the applications, the deadlines, the research, or the dreams competing for space in my little room.
        </p>
        <h3 className="sub rv">What it looked like</h3>
        <ul className="bullets rv">
          {lookedLike.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <p className="rv">
          I don’t hold it against anyone. You can only see what is on the surface.
        </p>
        <blockquote className="quote rv">Progress is not always visible to other people.</blockquote>
        <p className="rv mut">What was really happening:</p>
        <ul className="glow rv">
          {wasHappening.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </div>
    </ChapterFrame>
  );
}

import ChapterFrame from './ChapterFrame.jsx';

export default function ChapterProfessional() {
  return (
    <ChapterFrame
      sectionClass="s-pro"
      id="waiting"
      labelId="t-pro"
      chapter="Chapter 3 · The waiting"
      title={<>Disappointment wasn’t <em>the plot twist.</em></>}
    >
      <div className="roles">
        <div className="card rv role">
          <span className="when">Some days</span>
          <h3>Emails opened with hope</h3>
          <ul>
            <li>Excitement before the click</li>
            <li>Silence after it</li>
            <li>More questions than answers</li>
          </ul>
        </div>
        <div className="card rv role">
          <span className="when">Some answers</span>
          <h3>Close enough to touch</h3>
          <p>Some opportunities came close enough to touch, but not close enough to hold.</p>
        </div>
        <div className="card rv role">
          <span className="when">But still</span>
          <h3>The story wasn’t over</h3>
          <p>Every “not yet” sent me back to the drawing board a little wiser and a little more determined.</p>
        </div>
      </div>
    </ChapterFrame>
  );
}

import ChapterFrame from './ChapterFrame.jsx';
import PhotoStack from './motion/PhotoStack.jsx';

const steps = [
  'Researching programmes',
  'Drafting and redrafting essays',
  'Asking for recommendations',
  'Chasing scholarship opportunities',
  'Learning the requirements, one by one',
  'Gathering documents',
  'Meeting deadlines',
  'Pressing send anyway',
];

export default function ChapterDream() {
  return (
    <ChapterFrame
      sectionClass="s-dream"
      id="dream"
      labelId="t-dream"
      chapter="Chapter 2 · Applications into the unknown"
      title={<>Applications into the <em>unknown.</em></>}
    >
      <div>
        <p className="lede rv">
          Somewhere between where I was and a dream I couldn’t yet afford, I started sending applications to places I had only imagined visiting.
        </p>
        <PhotoStack slots={['dream-1', 'dream-2', 'dream-3']} />
        <div className="cards rv" style={{ marginTop: '2rem' }}>
          <div className="card">
            <h3>The dream</h3>
            <p>A future beyond familiar surroundings.</p>
          </div>
          <div className="card">
            <h3>The plan</h3>
            <p>One application, one email, one step at a time.</p>
          </div>
        </div>
        <h3 className="sub rv">What it took</h3>
        <ul className="tasks rv" id="tasks">
          {steps.map((task, index) => (
            <li style={{ '--i': index }} key={task}>
              <span className="tick" />
              {task}
            </li>
          ))}
        </ul>
        <p className="rv" style={{ marginTop: '2rem' }}>
          Some of it was exciting. Some of it was exhausting. All of it was a way of saying: I’m still trying.
        </p>
      </div>
    </ChapterFrame>
  );
}

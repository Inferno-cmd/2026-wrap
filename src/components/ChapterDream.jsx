import ChapterFrame from './ChapterFrame.jsx';
import PhotoStack from './motion/PhotoStack.jsx';

const applicationTasks = [
  'Researching American universities',
  'Preparing personal statements and application essays',
  'Requesting recommendation letters',
  'Contacting university departments',
  'Searching for scholarships and graduate assistantships',
  'Exploring opportunities for international students',
  'Preparing academic documents',
  'Learning about admission and visa requirements',
];

export default function ChapterDream() {
  return (
    <ChapterFrame
      sectionClass="s-dream"
      id="dream"
      labelId="t-dream"
      chapter="Chapter 2 · My biggest ambition"
      title={<>I set my sights on <em>graduate school</em> in the United States.</>}
    >
      <div>
        <p className="lede rv">
          One of the defining parts of my 2026 was pursuing postgraduate education in the United States, particularly in Agricultural Economics and related fields.
        </p>
        <PhotoStack slots={['dream-1', 'dream-2', 'dream-3']} />
        <div className="cards rv" style={{ marginTop: '2rem' }}>
          <div className="card">
            <h3>New Mexico State University</h3>
            <p>Where I pursued admission to the MS in Agricultural Economics programme.</p>
          </div>
          <div className="card">
            <h3>P.E.O. International Peace Scholarship</h3>
            <p>One of the scholarships I explored to fund the journey.</p>
          </div>
        </div>
        <h3 className="sub rv">What building the dream looked like</h3>
        <ul className="tasks rv" id="tasks">
          {applicationTasks.map((task, index) => (
            <li style={{ '--i': index }} key={task}>
              <span className="tick" />
              {task}
            </li>
          ))}
        </ul>
        <p className="rv" style={{ marginTop: '2rem' }}>
          I applied to several universities and scholarship programmes. The process held excitement, uncertainty, application expenses and the occasional disappointment. Nevertheless, I kept searching.
        </p>
        <div className="note rv">
          <p>
            <b>The part few people saw.</b> International education is expensive, and I did not have the savings to comfortably cover applications, exams and tuition. Even reliable technology was sometimes hard to come by. I found ways to continue, and I refused to let the cost shrink the ambition.
          </p>
        </div>
      </div>
    </ChapterFrame>
  );
}

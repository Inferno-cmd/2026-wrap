import ChapterFrame from './ChapterFrame.jsx';
import MenuBoard from './MenuBoard.jsx';
import PhotoStack from './motion/PhotoStack.jsx';

const pickedUp = [
  'Planning ahead',
  'Managing a budget',
  'Deciding with incomplete information',
  'Listening to feedback',
  'Adapting when conditions change',
  'Staying calm under pressure',
];

export default function ChapterBusiness() {
  return (
    <ChapterFrame
      sectionClass="s-biz"
      id="business"
      labelId="t-biz"
      chapter="Chapter 4 · Building something from almost nothing"
      title={<>Building something from <em>almost nothing.</em></>}
    >
      <div>
        <p className="lede rv">
          When the opportunities I was waiting for didn’t arrive, I decided to create one of my own. I started with what I had, not what I wished I had.
        </p>
        <PhotoStack slots={['business-1', 'business-2', 'business-3']} />
        <p className="rv mut">
          It began in April, small and a little scary. Then came the plot twist: the plan met reality. Flip the switch to see what happened next:
        </p>
        <MenuBoard />
        <h3 className="sub rv">What I picked up along the way</h3>
        <ul className="chips rv">
          {pickedUp.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
        <p className="rv" style={{ marginTop: '2rem' }}>
          Building things teaches practical lessons in adaptability, resourcefulness and taking calculated risks. Mostly, it teaches you that a plan is a starting point, not a promise.
        </p>
      </div>
    </ChapterFrame>
  );
}

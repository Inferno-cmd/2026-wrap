import ChapterFrame from './ChapterFrame.jsx';

const challenges = [
  'Applications that needed resources I did not have.',
  'Opportunities that did not work out as expected.',
  'Responses from institutions and employers that came late.',
  'The weight of uncertainty. There were days I cried, prayed and wondered when things would fall into place.',
];

const quietProgress = [
  'Another application',
  'Another phone call',
  'Another scholarship',
  'The courage to try again',
];

export default function ChapterQuiet() {
  return (
    <ChapterFrame
      sectionClass="s-quiet"
      id="quiet"
      labelId="t-quiet"
      chapter="Chapter 5 · The unseen struggles"
      title={<>The most important part is what <em>people did not see.</em></>}
    >
      <div>
        <p className="lede rv">
          From the outside, it might have looked like I was simply staying at home.
        </p>
        <p className="rv mut">
          What they did not know was that I was researching universities, preparing applications, searching for scholarships and trying to build a better future.
        </p>
        <h3 className="sub rv">Some days looked like this</h3>
        <ul className="bullets rv">
          {challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}
        </ul>
        <p className="rv">
          I sometimes felt misunderstood, because the commitments I was making to my future were invisible to the people around me. But even then, I kept hope.
        </p>
        <blockquote className="quote rv">Progress is not always visible to other people.</blockquote>
        <p className="rv mut">Sometimes progress looks like:</p>
        <ul className="glow rv">
          {quietProgress.map((step) => <li key={step}>{step}</li>)}
        </ul>
      </div>
    </ChapterFrame>
  );
}

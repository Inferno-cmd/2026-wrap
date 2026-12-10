const lessons = [
  'Not every opportunity comes with immediate results.',
  'Rejection does not automatically mean the end of a dream.',
  'Financial limitations should not define the extent of my ambition.',
  'Entrepreneurship requires patience and adaptability.',
  'Personal growth sometimes happens quietly.',
  'It is possible to feel discouraged and still remain hopeful.',
  'I do not need everyone to understand my journey.',
];

export default function ChapterGrowth() {
  return (
    <section className="ch s-grow" id="growth" aria-labelledby="t-grow">
      <div className="wrap">
        <p className="kicker rv">Chapter 6 · My personal growth</p>
        <h2 className="h2 rv" id="t-grow" style={{ maxWidth: '20ch' }}>
          What 2026 <em>taught me.</em>
        </h2>
        <ul className="lessons" style={{ marginTop: '2.5rem' }}>
          {lessons.map((lesson, index) => (
            <li
              className="rv"
              style={{ '--d': index % 3 === 0 ? '0s' : `${(index % 3) * 0.06}s` }}
              key={lesson}
            >
              {lesson}
            </li>
          ))}
          <li className="big rv">
            Most importantly, I learned to keep working towards my future even when the outcome was uncertain.
          </li>
        </ul>
      </div>
    </section>
  );
}

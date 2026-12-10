import ChapterFrame from './ChapterFrame.jsx';

export default function ChapterProfessional() {
  return (
    <ChapterFrame
      sectionClass="s-pro"
      id="skills"
      labelId="t-pro"
      chapter="Chapter 4 · Professional development"
      title={<>I kept <em>building</em> what I can do.</>}
    >
      <div className="roles">
        <div className="card rv role">
          <span className="when">Before 2026</span>
          <h3>Economics Intern, County Government of Trans-Nzoia</h3>
          <ul>
            <li>Economic reporting</li>
            <li>Development project monitoring</li>
            <li>Financial forecasting</li>
          </ul>
        </div>
        <div className="card rv role">
          <span className="when">Before 2026</span>
          <h3>Enumerator, clean-cooking project</h3>
          <ul>
            <li>Household surveys on improved cookstoves</li>
            <li>Data collection with KoboCollect</li>
            <li>Recording geographical coordinates</li>
            <li>Helping assess household cooking practices</li>
          </ul>
        </div>
        <div className="card rv role">
          <span className="when">2026</span>
          <h3>Still looking forward</h3>
          <p>
            I kept searching for employment and for ways to grow. I became increasingly interested in artificial intelligence, and I want practical digital skills in hand before I begin graduate school.
          </p>
        </div>
      </div>
    </ChapterFrame>
  );
}

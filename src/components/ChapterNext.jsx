import ParallaxImage from './motion/ParallaxImage.jsx';

const stillComing = [
  'Answers that are still on their way.',
  'Doors I haven’t knocked on yet.',
  'A story that is still being written.',
];

export default function ChapterNext() {
  return (
    <section className="ch s-next" id="next" aria-labelledby="t-next">
      <div className="wrap split">
        <div className="head rv">
          <p className="kicker">Chapter 7 · To be continued…</p>
          <h2 className="h2" id="t-next">The story <em>isn’t over.</em></h2>
          <p className="rv" style={{ marginTop: '1.5rem' }}>
            I don’t have every answer yet. I don’t have every result I hoped for. But I am still moving, still learning, and still making room for the life I imagined.
          </p>
          <ParallaxImage slot="next-1" aspect="16 / 10" className="pimage-head" />
        </div>
        <ol className="future">
          {stillComing.map((line) => <li className="rv" key={line}>{line}</li>)}
        </ol>
      </div>
    </section>
  );
}

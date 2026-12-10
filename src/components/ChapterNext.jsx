import ParallaxImage from './motion/ParallaxImage.jsx';

const goals = [
  'Secure fully funded postgraduate education in the United States.',
  'Develop practical AI and digital skills.',
  'Grow my entrepreneurial activities.',
  'Secure meaningful professional opportunities.',
  'Become more financially independent.',
  'Continue developing academically and professionally.',
  'Create a better future for myself and contribute positively to my family and community.',
];

export default function ChapterNext() {
  return (
    <section className="ch s-next" id="next" aria-labelledby="t-next">
      <div className="wrap split">
        <div className="head rv">
          <p className="kicker">Chapter 9 · Looking towards 2027</p>
          <h2 className="h2" id="t-next">The sun is <em>coming up.</em></h2>
          <p className="rv" style={{ marginTop: '1.5rem' }}>
            I do not know exactly how everything will unfold, but I know that I am not giving up on my ambitions.
          </p>
          <ParallaxImage slot="next-1" aspect="16 / 10" className="pimage-head" />
        </div>
        <ol className="future">
          {goals.map((goal) => <li className="rv" key={goal}>{goal}</li>)}
        </ol>
      </div>
    </section>
  );
}

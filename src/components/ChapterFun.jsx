import ChapterFrame from './ChapterFrame.jsx';
import ParallaxImage from './motion/ParallaxImage.jsx';
import PhotoStack from './motion/PhotoStack.jsx';

export default function ChapterFun() {
  return (
    <ChapterFrame
      sectionClass="s-fun"
      id="fun"
      labelId="t-fun"
      chapter="Chapter 7 · The fun, the firsts and the little victories"
      title={<>I learned to swim, and to <em>try something new.</em></>}
    >
      <div>
        <p className="lede rv">
          2026 wasn’t just about chasing academic and professional ambitions. It was also about discovering myself, enjoying life and embracing new experiences.
        </p>

        <div className="firsts rv">
          <p className="firsts-label">A first</p>
          <p className="firsts-text">
            One of my memorable personal achievements was learning how to swim!
          </p>
        </div>

        <ParallaxImage slot="fun-1" aspect="16 / 9" className="pimage-wide" />

        <p className="rv">
          I challenged myself to learn something new, stepped outside my comfort zone and acquired a skill I can proudly say I didn’t have before.
        </p>
        <p className="rv mut">
          It reminded me that personal growth happens beyond classrooms, offices and professional achievements.
        </p>
        <p className="rv mut">
          There were also little moments of happiness, new experiences and lessons that made the year worthwhile.
        </p>
        <PhotoStack slots={['fun-2', 'fun-3']} />
        <blockquote className="quote rv">
          I want to remember 2026 not only for the things I worked hard to achieve but also for the experiences that made me smile, the things I discovered about myself and the courage to try something different.
        </blockquote>
      </div>
    </ChapterFrame>
  );
}

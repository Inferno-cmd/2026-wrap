import { useEffect, useRef, useState } from 'react';

const caption = [
  '2026: The Year Nobody Saw.',
  '',
  'You thought you knew my 2026? A lot happened behind the scenes.',
  '',
  'Some answers took time. Some people never saw the effort. But somewhere in the middle of all that uncertainty, I discovered that I could build, try, begin again and still believe.',
  '',
  '2027, I am not coming with a perfect story. I am coming with unfinished dreams and the courage to continue.',
  '',
  'The story isn’t over. #2026InReview #TheYearNobodySaw',
].join('\n');

export default function ClosingSection({ onToast }) {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const textareaRef = useRef(null);
  const copyButtonRef = useRef(null);

  useEffect(() => {
    if (isShareOpen) {
      textareaRef.current?.focus();
      textareaRef.current?.select();
    }
  }, [isShareOpen]);

  async function handleCopy() {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(caption);
        onToast('Caption copied');
        return;
      } catch {
        // Clipboard access may be unavailable; show the manual copy option.
      }
    }
    setIsShareOpen(true);
  }

  function closeShareBox() {
    setIsShareOpen(false);
    copyButtonRef.current?.focus();
  }

  function scrollToTop() {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  return (
    <section className="ch s-end end" id="end" aria-labelledby="t-end">
      <div className="wrap">
        <h2 className="kicker rv" id="t-end">Dear 2026,</h2>
        <p className="closing rv" style={{ marginTop: '1rem' }}>You didn’t give me everything I asked for.</p>
        <p className="closing rv" style={{ marginTop: '1rem' }}>
          Some doors stayed closed. Some people misunderstood me. Some promises became silence. Some nights were heavier than I could explain.
        </p>
        <p className="closing rv" style={{ marginTop: '1rem' }}>
          But somewhere in the middle of all that uncertainty, I discovered that I could build, try, begin again and still believe.
        </p>
        <p className="closing rv" style={{ marginTop: '1rem' }}>
          I am ending this chapter without all the answers, without every dream fulfilled, and without knowing exactly what comes next. But I am not ending it without hope.
        </p>
        <p className="bigquote rv" style={{ marginTop: '2.5rem' }}>
          2027, I am not coming with a perfect story. I am coming with unfinished dreams and the courage to continue.
        </p>
        <p className="kicker rv" style={{ marginTop: '2rem' }}>The story isn’t over.</p>
        <div className="row rv">
          <button className="btn solid" ref={copyButtonRef} onClick={handleCopy} type="button">
            Copy a caption to share
          </button>
          <button
            className="btn"
            onClick={scrollToTop}
            type="button"
          >
            Back to the start
          </button>
        </div>
        {isShareOpen && (
          <div className="sharebox">
            <label htmlFor="sharetext">Copy this caption</label>
            <textarea id="sharetext" ref={textareaRef} readOnly value={caption} />
            <button className="btn" onClick={closeShareBox} style={{ justifySelf: 'end' }} type="button">
              Close
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';

const caption = [
  '2026: The year I refused to give up.',
  '',
  'Not every year is about arriving at your destination. Some years are about finding the courage to keep walking, even when you cannot see the finish line.',
  '',
  'I am an Economics graduate (First Class Honours, Maasai Mara University). In 2026 I chased fully funded graduate study in the United States, opened a food business in April and adapted it when prices and weather changed, and kept building practical AI and digital skills.',
  '',
  'Some victories are celebrated publicly. Others happen quietly, in the moments when you choose to try again. I am proud of the woman I am becoming.',
  '',
  'On to 2027. #2026InReview #KeepWalking',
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
        <h2 className="kicker rv" id="t-end">The message of my story</h2>
        <p className="bigquote rv">
          Not every year is about arriving at your destination. Some years are about finding the courage to keep walking, even when you cannot see the finish line.
        </p>
        <p className="closing rv">
          Some victories are celebrated publicly. Others happen quietly, in the moments when you choose to try again. My 2026 was filled with both. And although I have not reached every destination I dreamed of, I am proud of the woman I am becoming.
        </p>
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

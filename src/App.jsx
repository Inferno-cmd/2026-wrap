import { useCallback, useState } from 'react';
import ProgressBar from './components/ProgressBar.jsx';
import ScrollReveal from './components/ScrollReveal.jsx';
import Hero from './components/Hero.jsx';
import YearAtAGlance from './components/YearAtAGlance.jsx';
import ChapterWho from './components/ChapterWho.jsx';
import ChapterDream from './components/ChapterDream.jsx';
import ChapterBusiness from './components/ChapterBusiness.jsx';
import ChapterProfessional from './components/ChapterProfessional.jsx';
import ChapterQuiet from './components/ChapterQuiet.jsx';
import ChapterGrowth from './components/ChapterGrowth.jsx';
import ChapterFun from './components/ChapterFun.jsx';
import ChapterFaith from './components/ChapterFaith.jsx';
import ChapterNext from './components/ChapterNext.jsx';
import ClosingSection from './components/ClosingSection.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import StoryMode from './components/StoryMode.jsx';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');
  // Visiting the site with ?play on the end of the link opens the story straight away
  const [storyOpen, setStoryOpen] = useState(() => new URLSearchParams(window.location.search).has('play'));

  const closeStory = useCallback((target) => {
    setStoryOpen(false);
    if (typeof target === 'string') {
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      requestAnimationFrame(() => {
        document.querySelector(target)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }
  }, []);

  return (
    <>
      <ScrollReveal />
      <ProgressBar />
      <Hero onPlay={() => setStoryOpen(true)} />
      <YearAtAGlance />
      <main>
        <ChapterWho />
        <ChapterDream />
        <ChapterBusiness />
        <ChapterProfessional />
        <ChapterQuiet />
        <ChapterGrowth />
        <ChapterFun />
        <ChapterFaith />
        <ChapterNext />
        <ClosingSection onToast={setToastMessage} />
      </main>
      <Footer />
      {storyOpen && <StoryMode onClose={closeStory} onToast={setToastMessage} />}
      <Toast message={toastMessage} onDismiss={setToastMessage} />
    </>
  );
}

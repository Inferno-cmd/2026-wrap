import { useState } from 'react';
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

export default function App() {
  const [toastMessage, setToastMessage] = useState('');

  return (
    <>
      <ScrollReveal />
      <ProgressBar />
      <Hero />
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
      <Toast message={toastMessage} onDismiss={setToastMessage} />
    </>
  );
}

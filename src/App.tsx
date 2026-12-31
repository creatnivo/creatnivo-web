import { useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Why from './components/Why';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PrivacyNotice, { type PrivacyNoticeHandle } from './components/PrivacyNotice';

export default function App() {
  const privacy = useRef<PrivacyNoticeHandle>(null);
  const openPrivacy = () => privacy.current?.open();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Why />
        <Process />
        <Contact onOpenPrivacy={openPrivacy} />
      </main>
      <Footer onOpenPrivacy={openPrivacy} />
      <PrivacyNotice ref={privacy} />
    </>
  );
}

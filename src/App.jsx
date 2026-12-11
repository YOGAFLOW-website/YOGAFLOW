import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import Footer from './components/Footer';
import ActionModal from './components/ActionModal';
import './App.css';

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="page-wrapper">
      <Hero scrollY={scrollY} onJoinClick={() => setActiveModal('join')} />
      <main>
        <About />
        <About
          id="about-slide-2"
          variantClass="about--second"
          bgColor="#D9E4DC"
          topWaveFrom="#F4F5E4"
        />
        <Courses
          scrollY={scrollY}
          onLearnMore={() => setActiveModal('youngYogis')}
          onInterested={() => setActiveModal('online')}
          onNotifyMe={() => setActiveModal('notify')}
        />
      </main>
      <Footer onOpenYoungYogis={() => setActiveModal('youngYogis')} />
      <ActionModal
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}

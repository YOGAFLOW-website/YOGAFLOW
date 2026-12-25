import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import Hero from './components/Hero';
import ProblemSolutionStage from './components/ProblemSolutionStage';
import Courses from './components/Courses';
import ProductsSection from './components/ProductsSection';
import Footer from './components/Footer';
import WaveDivider from './components/WaveDivider';
import ActionModal from './components/ActionModal';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import AdminPage from './components/AdminPage';
import './App.css';

function getPageFromHash() {
  if (window.location.hash === '#/admin') return 'admin';
  if (window.location.hash === '#/contact') return 'contact';
  if (window.location.hash === '#/about') return 'about';
  return 'home';
}

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeModal, setActiveModal] = useState(null);
  const [page, setPage] = useState(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [page]);

  useEffect(() => {
    if (page !== 'home') return undefined;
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
  }, [page]);

  const navigateAbout = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    window.location.hash = '#/about';
    setPage('about');
  }, []);

  const navigateContact = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    window.location.hash = '#/contact';
    setPage('contact');
  }, []);

  const navigateHomeSection = useCallback(
    (sectionId) => {
      if (page !== 'home') {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        window.location.hash = '#/';
        setPage('home');
        if (sectionId && sectionId !== 'home') {
          setTimeout(() => {
            document
              .getElementById(sectionId)
              ?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        }
        return;
      }
      if (!sectionId || sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    },
    [page]
  );

  return (
    <div className="page-wrapper">
      {page === 'admin' ? (
        <AdminPage onNavigateHome={() => navigateHomeSection('home')} />
      ) : page === 'about' ? (
        <AboutPage
          onNavigateHomeSection={navigateHomeSection}
          onNavigateContact={navigateContact}
          onJoinClick={() => setActiveModal('join')}
          onOpenYoungYogis={() => setActiveModal('youngYogis')}
        />
      ) : page === 'contact' ? (
        <ContactPage
          onNavigateHomeSection={navigateHomeSection}
          onNavigateAbout={navigateAbout}
          onJoinClick={() => setActiveModal('join')}
          onOpenYoungYogis={() => setActiveModal('youngYogis')}
        />
      ) : (
        <>
          <Hero
            scrollY={scrollY}
            onJoinClick={() => setActiveModal('join')}
            onAboutClick={navigateAbout}
            onContactClick={navigateContact}
          />
          <main>
            <ProblemSolutionStage />
            <Courses
              scrollY={scrollY}
              onLearnMore={() => setActiveModal('youngYogis')}
              onInterested={() => setActiveModal('online')}
              onNotifyMe={() => setActiveModal('notify')}
            />
            <WaveDivider
              fill="#F4EFE6"
              variant="gentle"
            />
            <ProductsSection
              onEarlyAccessClick={() => setActiveModal('online')}
            />
            <WaveDivider
              fill="#F7F4EC"
              variant="sweep"
            />
          </main>
          <Footer
            onOpenYoungYogis={() => setActiveModal('youngYogis')}
            onNavigateAbout={navigateAbout}
            onNavigateContact={navigateContact}
            onNavigateHomeSection={navigateHomeSection}
          />
        </>
      )}

      <ActionModal
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}

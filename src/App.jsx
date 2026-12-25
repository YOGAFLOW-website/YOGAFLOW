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

const PAGE_META = {
  home: {
    title: 'YOGA Flow (YogaFlow) — Rishikesh Yoga & AI Posture Correction',
    description:
      'YOGA Flow (YogaFlow) brings authentic Rishikesh yoga home with Inayog—real-time AI posture correction for desk-hour back and neck pain, trained on 10 lakh+ images with Vags Club instructors.',
    canonical: 'https://yogaflow.in/',
    robots: 'index, follow, max-image-preview:large',
  },
  about: {
    title: 'About YOGA Flow (YogaFlow) — Rishikesh Roots, Founders & Vags Club',
    description:
      'Discover how YOGA Flow started in Rishikesh with founders Parth Gaur and Aditya Singh, partnered with Vags Club, and built Inayog AI posture correction.',
    canonical: 'https://yogaflow.in/about',
    robots: 'index, follow, max-image-preview:large',
  },
  contact: {
    title: 'Contact YOGA Flow (YogaFlow) — Reach Parth Gaur & Aditya Singh',
    description:
      'Connect with the YOGA Flow team on WhatsApp, email, or Instagram for questions about Inayog, AI posture correction, or Vags Club.',
    canonical: 'https://yogaflow.in/contact',
    robots: 'index, follow, max-image-preview:large',
  },
  admin: {
    title: 'YOGA Flow — Early Access Database',
    description: 'Private early access registrations view.',
    canonical: 'https://yogaflow.in/',
    robots: 'noindex, nofollow',
  },
};

function getPageFromLocation() {
  const { hash, pathname } = window.location;
  if (hash === '#/admin' || pathname === '/admin') return 'admin';
  if (hash === '#/contact' || pathname === '/contact') return 'contact';
  if (hash === '#/about' || pathname === '/about') return 'about';
  return 'home';
}

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeModal, setActiveModal] = useState(null);
  const [page, setPage] = useState(getPageFromLocation);

  useEffect(() => {
    const syncRoute = () => setPage(getPageFromLocation());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    const meta = PAGE_META[page] || PAGE_META.home;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const robotsEl = document.querySelector('meta[name="robots"]');
    if (robotsEl) robotsEl.setAttribute('content', meta.robots);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute('href', meta.canonical);
  }, [page]);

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
    window.history.pushState(null, '', '/about');
    setPage('about');
  }, []);

  const navigateContact = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    window.history.pushState(null, '', '/contact');
    setPage('contact');
  }, []);

  const navigateHomeSection = useCallback(
    (sectionId) => {
      if (page !== 'home') {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        window.history.pushState(null, '', '/');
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

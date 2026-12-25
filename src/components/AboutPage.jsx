import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { VijnanaLogo } from './Icons';
import Footer from './Footer';
import heroSessionImg from '../assets/trail/trail-1.jpg';
import ch1Img from '../assets/trail/trail-2.jpg';
import ch2Img from '../assets/trail/trail-3.jpg';
import ch3Img from '../assets/trail/trail-4.jpg';
import ch4Img from '../assets/trail/trail-5.jpg';
import ch5Img from '../assets/trail/inayog-warrior2-demo.jpg';
import parthImg from '../assets/team/parth-gaur.jpg';
import adityaImg from '../assets/team/aditya-singh.jpg';
import vagsLogoImg from '../assets/team/vags-club-logo.jpg';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STORY_PATH =
  'M 1500,0 L 1500,300 C 1500,600 1100,1100 1500,1400 C 1900,1700 1900,2200 1500,2500 C 1100,2800 1100,3300 1500,3600 C 1540,3630 1615,3660 1615,3700 L 1615,4400';

const MILESTONE_NODES = [
  { id: 'node-1', cx: 1402, cy: 678, threshold: 0.04 },
  { id: 'node-2', cx: 1610, cy: 1498, threshold: 0.18 },
  { id: 'node-3', cx: 1654, cy: 2352, threshold: 0.36 },
  { id: 'node-4', cx: 1213, cy: 3173, threshold: 0.56 },
  { id: 'node-5', cx: 1615, cy: 3955, threshold: 0.75 },
];

const MILESTONE_LAYOUTS = [
  {
    step: 1,
    cardId: 'milestone-1',
    imgId: 'milestone-1-img',
    cardAlign: 'align-right',
    imgAlign: 'align-left',
    cardPos: { left: '1562px', top: '500px' },
    imgPos: { left: '1362px', top: '500px' },
  },
  {
    step: 2,
    cardId: 'milestone-2',
    imgId: 'milestone-2-img',
    cardAlign: 'align-left',
    imgAlign: 'align-right',
    cardPos: { left: '1300px', top: '1300px' },
    imgPos: { left: '1500px', top: '1300px' },
  },
  {
    step: 3,
    cardId: 'milestone-3',
    imgId: 'milestone-3-img',
    cardAlign: 'align-left',
    imgAlign: 'align-right',
    cardPos: { left: '1681px', top: '2100px' },
    imgPos: { left: '1881px', top: '2100px' },
  },
  {
    step: 4,
    cardId: 'milestone-4',
    imgId: 'milestone-4-img',
    cardAlign: 'align-right',
    imgAlign: 'align-left',
    cardPos: { left: '1319px', top: '2900px' },
    imgPos: { left: '1119px', top: '2900px' },
  },
  {
    step: 5,
    cardId: 'milestone-5',
    imgId: 'milestone-5-img',
    cardAlign: 'align-left',
    imgAlign: 'align-right',
    cardPos: { left: '1515px', top: '3700px' },
    imgPos: { left: '1715px', top: '3700px' },
  },
];

const ABOUT_MILESTONES = [
  {
    step: 1,
    tag: 'Aug 2025 · Chapter 01',
    title: 'Where it began: Rishikesh and a sore back',
    narrative:
      'Growing up in Rishikesh—the yoga capital—sparked one question: why travel halfway around the world for good yoga? Combined with a father’s 7–8 hour desk days causing back and neck pain, the idea became clear: authentic Rishikesh yoga, available anywhere, aimed first at sitting-related pain.',
    takeaway: 'Rishikesh at dusk, and the toll of long desk days.',
    photo: ch1Img,
    pos: '50% 35%',
  },
  {
    step: 2,
    tag: 'Chapter 02 · Co-Founders',
    title: 'Two founders, one chance conversation',
    narrative:
      'A student walked up to ask about getting into an incubator, saw Yoga Flow, and began helping with branding and hiring with nothing asked in return. He put his own startup on pause to join Yoga Flow as Co-founder and Creative Director: Aditya Singh, alongside Parth Gaur.',
    takeaway: 'Co-founders Parth Gaur and Aditya Singh at a Yoga Flow society session.',
    photo: ch2Img,
    pos: '50% 14%',
  },
  {
    step: 3,
    tag: 'Feb–Mar 2026 · Chapter 03',
    title: 'The first step: taking yoga to the people',
    narrative:
      'Running live yoga sessions in two residential societies in Ghaziabad showed where practice falls short: recorded videos can’t see you, offline classes don’t scale, online tiles miss spine angles, and wrong posture can hurt. Those gaps shaped our move to real-time AI posture correction.',
    takeaway: 'Live yoga sessions with residents in Ghaziabad societies, Feb–Mar 2026.',
    photo: ch3Img,
    pos: '50% 22%',
  },
  {
    step: 4,
    tag: 'Chapter 04 · Dataset',
    title: 'Partnering with Vags Club',
    narrative:
      'While building our AI posture correction, we partnered with Vags Club. They provide certified yoga instructors and helped us build a dataset of more than 10 lakh (over 1 million) images to train our in-house AI yoga model—teaching it to guide you like a teacher in the room.',
    takeaway: 'Behind the scenes: recording the dataset with certified instructors at Vags Club.',
    photo: ch4Img,
    pos: '50% 18%',
  },
  {
    step: 5,
    tag: 'Jan 2027 · Chapter 05',
    title: 'Inayog: our first product, launching January 2027',
    narrative:
      'Our first product, Inayog, launches in January 2027 on web and app. Practise in front of your phone or laptop camera—our AI tracks your joints in real time, checks each pose against correct form, tells you when to adjust, and sends a weekly progress report.',
    takeaway: 'Inayog in practice: live skeleton feedback and a weekly progress report.',
    photo: ch5Img,
    pos: '50% 25%',
  },
];

const TEAM_CARDS = [
  {
    id: 'aditya-singh',
    name: 'Aditya Singh',
    role: 'Co-Founder & Creative Director',
    image: adityaImg,
    alt: 'Aditya Singh, Co-Founder and Creative Director at YOGA Flow',
    description:
      'Put his own startup on pause after a chance conversation to help shape YOGA Flow’s brand, product experience, and community.',
    badge: 'Co-Founder',
    featured: false,
    isLogo: false,
  },
  {
    id: 'parth-gaur',
    name: 'Parth Gaur',
    role: 'Founder · YOGA Flow',
    image: parthImg,
    alt: 'Parth Gaur, Founder of YOGA Flow',
    description:
      'Grew up in Rishikesh and started YOGA Flow in August 2025 to bring authentic, guided yoga for back and neck pain into every home.',
    badge: 'Founder',
    featured: true,
    isLogo: false,
  },
  {
    id: 'vags-club',
    name: 'Vags Club',
    role: 'Founding Yoga Partner',
    image: vagsLogoImg,
    alt: 'Vags Club logo, Founding Yoga Partner of YOGA Flow',
    description:
      'Vags Club provides certified yoga instructors and partnered with YOGA Flow to record and curate a dataset of over 10 lakh (1 million+) images—training our in-house AI yoga model to recognize good and poor posture with studio-level accuracy.',
    highlights: [
      'Certified yoga instructors guiding every pose',
      '10 lakh+ (1M+) image dataset for in-house AI training',
      'Grounded in real Ghaziabad society & studio practice',
    ],
    badge: 'Official Partner',
    featured: false,
    isLogo: true,
  },
];

export default function AboutPage({
  onNavigateHomeSection,
  onNavigateContact,
  onJoinClick,
  onOpenYoungYogis,
}) {
  const scopeRef = useRef(null);
  const wrapRef = useRef(null);
  const contentRef = useRef(null);
  const activePathRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [flippedCardId, setFlippedCardId] = useState(null);

  useGSAP(
    () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      const activePath = activePathRef.current;
      const content = contentRef.current;
      const wrap = wrapRef.current;
      if (!activePath || !content || !wrap) return;

      const pathLength = activePath.getTotalLength();
      const SAMPLES = 500;
      const pathPoints = new Array(SAMPLES + 1);
      for (let i = 0; i <= SAMPLES; i++) {
        pathPoints[i] = activePath.getPointAtLength((i / SAMPLES) * pathLength);
      }

      const getPoint = (progress) => {
        const idx = Math.min(SAMPLES, Math.max(0, Math.floor(progress * SAMPLES)));
        return pathPoints[idx];
      };

      const activePaths = gsap.utils.toArray('.story_line_active_layer', wrap);
      const leadDots = gsap.utils.toArray('.story_lead_dot', wrap);
      const startPoint = pathPoints[0];

      activePaths.forEach((path) => {
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });
      });

      leadDots.forEach((dot) => {
        dot.setAttribute('cx', startPoint.x);
        dot.setAttribute('cy', startPoint.y);
        gsap.set(dot, { opacity: 1 });
      });

      gsap.set(content, {
        x: window.innerWidth / 2 - startPoint.x,
        y: 80 - startPoint.y,
        willChange: 'transform',
      });

      gsap.to('.timeline_scroll_indicator', {
        opacity: 0,
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: '+=150',
          scrub: true,
        },
      });

      const isMobile = window.innerWidth <= 768;
      const xTo = gsap.quickTo(content, 'x', {
        duration: isMobile ? 0.2 : 0.6,
        ease: 'power2.out',
      });
      const yTo = gsap.quickTo(content, 'y', {
        duration: isMobile ? 0.2 : 0.6,
        ease: 'power2.out',
      });

      const toggleActive = (cardId, nodeId, active) => {
        const card = document.getElementById(cardId);
        const node = document.getElementById(nodeId);
        const img = document.getElementById(`${cardId}-img`);
        if (card) card.classList.toggle('active', active);
        if (node) node.classList.toggle('active', active);
        if (img) img.classList.toggle('active', active);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: isMobile ? '+=3200' : '+=3800',
          pin: true,
          scrub: isMobile ? 0.3 : 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(activePaths, {
        strokeDashoffset: 0,
        ease: 'none',
        duration: 1,
        onUpdate: function onUpdate() {
          const progress = this.progress();
          const point = getPoint(progress);
          let centerY = window.innerHeight * 0.5;

          if (progress < 0.15) {
            const ratio = progress / 0.15;
            centerY = gsap.utils.interpolate(80, window.innerHeight * 0.5, ratio);
          } else if (progress > 0.75) {
            const ratio = Math.min(1, (progress - 0.75) / 0.25);
            centerY = gsap.utils.interpolate(
              window.innerHeight * 0.5,
              window.innerHeight - 300,
              ratio
            );
          }

          xTo(window.innerWidth / 2 - point.x);
          yTo(centerY - point.y);

          if (progress > 0.002 && progress < 0.998) {
            leadDots.forEach((dot) => {
              gsap.set(dot, { opacity: 1 });
              dot.setAttribute('cx', point.x);
              dot.setAttribute('cy', point.y);
            });
          } else {
            leadDots.forEach((dot) => gsap.set(dot, { opacity: 0 }));
          }

          let highestActive = 0;
          MILESTONE_NODES.forEach((node, index) => {
            const isActive = progress >= node.threshold;
            toggleActive(`milestone-${index + 1}`, node.id, isActive);
            if (isActive) highestActive = index + 1;
          });
          setActiveStep(highestActive);
        },
      });

      ScrollTrigger.refresh();
    },
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef} className="about-page-shell">
      {/* Top Navigation */}
      <div className="contact-topbar">
        <header className="hero__nav site-container contact-topbar__nav">
          <div
            onClick={(e) => {
              e.preventDefault();
              onNavigateHomeSection('home');
            }}
          >
            <VijnanaLogo size="md" />
          </div>

          <nav className="hero__links" aria-label="Primary Navigation">
            <a
              href="#home"
              className="hero__link contact-topbar__link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHomeSection('home');
              }}
            >
              Home
            </a>
            <a
              href="#/about"
              className="hero__link contact-topbar__link is-active"
              onClick={(e) => e.preventDefault()}
            >
              About Us
            </a>
            <a
              href="#/contact"
              className="hero__link contact-topbar__link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateContact();
              }}
            >
              Contact
            </a>
            <a
              href="#courses"
              className="hero__link contact-topbar__link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHomeSection('courses');
              }}
            >
              Our Products
            </a>
          </nav>

          <button
            type="button"
            className="hero__join-btn contact-topbar__join"
            onClick={onJoinClick}
          >
            Join Early Access
          </button>
        </header>
      </div>

      <main>
        {/* HERO ABOUT STORY */}
        <section className="about-hero">
          <div className="site-container about-hero__grid">
            <div className="about-hero__inner">
              <span className="contact_eyebrow">
                About Us · Aug 2025 to Jan 2027
              </span>
              <h1 className="about-hero__title">Our Journey</h1>
              <p className="about-hero__lead">
                Yoga Flow started with one question in Rishikesh: why should anyone
                travel halfway around the world for good yoga? Since August 2025
                that question has grown into Inayog, an AI-guided course for back
                and neck pain launching in January 2027. Here is how we got there,
                in five steps.
              </p>
            </div>
            <figure className="about-hero__figure">
              <img
                src={heroSessionImg}
                alt="Yoga Flow on the ground: a live society session in Ghaziabad, 2026"
              />
              <figcaption>
                Yoga Flow on the ground: a live society session in Ghaziabad, 2026
              </figcaption>
            </figure>
          </div>
        </section>

        {/* INTERACTIVE WINDING STORY TIMELINE */}
        <section
          ref={wrapRef}
          className="about_story_wrap"
          aria-label="YOGA Flow 5-Slide Journey"
        >
          <div className="story_hud" aria-live="polite">
            {ABOUT_MILESTONES.map((s, idx) => (
              <span
                key={s.step}
                className={`story_hud_step ${
                  activeStep >= idx + 1 ? 'is-reached' : ''
                }`}
              >
                0{s.step}
              </span>
            ))}
            <span className="story_hud_label">
              {activeStep > 0
                ? ABOUT_MILESTONES[activeStep - 1].title
                : 'Scroll to begin the journey'}
            </span>
          </div>

          <div className="story_viewport">
            <div ref={contentRef} className="story_content">
              <div className="story_svg_container">
                <svg viewBox="0 0 3000 4500" className="story_svg">
                  <path
                    d={STORY_PATH}
                    fill="none"
                    strokeWidth="4"
                    className="story_line_bg"
                  />
                  <path
                    d={STORY_PATH}
                    fill="none"
                    stroke="#5c7c74"
                    strokeWidth="14"
                    opacity="0.18"
                    className="story_line_active_layer"
                    strokeLinecap="round"
                  />
                  <path
                    d={STORY_PATH}
                    fill="none"
                    stroke="#5c7c74"
                    strokeWidth="7"
                    opacity="0.4"
                    className="story_line_active_layer"
                    strokeLinecap="round"
                  />
                  <path
                    ref={activePathRef}
                    id="active-story-path"
                    d={STORY_PATH}
                    fill="none"
                    stroke="#132b2b"
                    strokeWidth="3.5"
                    className="story_line_active_layer"
                    strokeLinecap="round"
                  />

                  <circle
                    className="story_lead_dot glow_1"
                    r="28"
                    fill="#5c7c74"
                    opacity="0.2"
                  />
                  <circle
                    className="story_lead_dot glow_2"
                    r="16"
                    fill="#3d5d56"
                    opacity="0.45"
                  />
                  <circle className="story_lead_dot core" r="7" fill="#ffffff" />

                  {MILESTONE_NODES.map((node) => (
                    <circle
                      key={node.id}
                      id={node.id}
                      cx={node.cx}
                      cy={node.cy}
                      r="10"
                      className="story_node"
                    />
                  ))}
                </svg>
              </div>

              <div className="timeline_scroll_indicator">
                <span className="timeline_scroll_text">
                  Scroll down to explore our journey ↓
                </span>
              </div>

              <ul className="story_milestones_list">
                {MILESTONE_LAYOUTS.map((layout, idx) => {
                  const slide = ABOUT_MILESTONES[idx];
                  const isFifth = slide.step === 5;
                  return (
                    <React.Fragment key={slide.step}>
                      <li
                        id={layout.imgId}
                        className={`story_milestone_image ${layout.imgAlign}`}
                        style={layout.imgPos}
                      >
                        <div className="story_image_inner">
                          <div className="story_image_element">
                            <div className="story_photo_wrap">
                              <img
                                src={slide.photo}
                                alt={slide.title}
                                loading="lazy"
                                decoding="async"
                                className="story_photo_img"
                                style={{ objectPosition: slide.pos }}
                              />
                              <div className="story_photo_scrim" />
                              <p className="story_photo_caption">
                                {slide.takeaway}
                              </p>
                            </div>
                          </div>
                        </div>
                      </li>

                      <li
                        id={layout.cardId}
                        className={`story_milestone_item ${layout.cardAlign}`}
                        style={layout.cardPos}
                      >
                        <div className="story_card_inner">
                          <div className="story_milestone_year">{slide.tag}</div>
                          <h2 className="story_milestone_title">{slide.title}</h2>
                          <p className="story_milestone_text">
                            {slide.narrative}
                          </p>
                          {isFifth && (
                            <button
                              type="button"
                              className="story_launch_btn"
                              onClick={() => onNavigateHomeSection('courses')}
                            >
                              Explore YOGA Flow Flashcards →
                            </button>
                          )}
                        </div>
                      </li>
                    </React.Fragment>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Dedicated About Us Section: Founders & Vags Club Flippable Cards */}
        <section
          className="about-dedicated-footer"
          aria-label="Founders and Vags Club"
        >
          <div className="site-container about-team-section">
            <div className="about-team-header">
              <span className="contact_eyebrow">
                The People &amp; Partner Behind YOGA Flow
              </span>
              <h2 className="pillar-block__title">
                Founders &amp; Vags Club
              </h2>
              <p className="pillar-block__intro about-team-intro">
                United by a single aim: bringing authentic Rishikesh yoga,
                certified instructors, and real-time posture guidance into every
                home.
              </p>
              <p className="about-team-hint">
                <span className="flashcards-hint-desktop">
                  Hover or click any card to flip &amp; read
                </span>
                <span className="flashcards-hint-touch">
                  Tap any card to flip &amp; read
                </span>
              </p>
            </div>

            <div className="team-flip-grid">
              {TEAM_CARDS.map((card) => {
                const isFlipped = flippedCardId === card.id;
                return (
                  <article
                    key={card.id}
                    className={`team-flip-card ${
                      card.featured ? 'team-flip-card--featured' : ''
                    } ${card.isLogo ? 'team-flip-card--partner' : ''} ${
                      isFlipped ? 'is-flipped' : ''
                    }`}
                    onMouseEnter={() => {
                      if (
                        window.matchMedia('(hover: hover) and (pointer: fine)')
                          .matches
                      ) {
                        setFlippedCardId(card.id);
                      }
                    }}
                    onMouseLeave={() => {
                      if (
                        window.matchMedia('(hover: hover) and (pointer: fine)')
                          .matches
                      ) {
                        setFlippedCardId((prev) =>
                          prev === card.id ? null : prev
                        );
                      }
                    }}
                    onClick={() =>
                      setFlippedCardId((prev) =>
                        prev === card.id ? null : card.id
                      )
                    }
                  >
                    <div className="team-flip-card__inner">
                      {/* Front: Photo/Logo + Name + Position */}
                      <div className="team-flip-card__face team-flip-card__front">
                        <div
                          className={`team-flip-card__media ${
                            card.isLogo ? 'team-flip-card__media--logo' : ''
                          }`}
                        >
                          <img
                            src={card.image}
                            alt={card.alt}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="team-flip-card__badge">
                            {card.badge}
                          </span>
                        </div>

                        <div className="team-flip-card__meta">
                          <h3 className="team-flip-card__name">{card.name}</h3>
                          <p className="team-flip-card__role">{card.role}</p>
                          <span className="team-flip-card__cue">
                            <span className="flashcards-hint-desktop">
                              Flip to read bio ↻
                            </span>
                            <span className="flashcards-hint-touch">
                              Tap to flip ↻
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* Back: Description */}
                      <div className="team-flip-card__face team-flip-card__back">
                        <div className="team-flip-card__back-top">
                          <span className="team-flip-card__badge team-flip-card__badge--back">
                            {card.badge}
                          </span>
                          <button
                            type="button"
                            className="team-flip-card__flip-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFlippedCardId(null);
                            }}
                          >
                            Back ↻
                          </button>
                        </div>

                        <div className="team-flip-card__back-body">
                          <h3 className="team-flip-card__name team-flip-card__name--back">
                            {card.name}
                          </h3>
                          <p className="team-flip-card__role team-flip-card__role--back">
                            {card.role}
                          </p>
                          <p className="team-flip-card__desc">
                            {card.description}
                          </p>

                          {card.highlights && (
                            <ul className="team-flip-card__list">
                              {card.highlights.map((item) => (
                                <li key={item}>
                                  <span
                                    className="team-flip-card__check"
                                    aria-hidden="true"
                                  >
                                    ✓
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer
        onOpenYoungYogis={onOpenYoungYogis}
        onNavigateContact={onNavigateContact}
        onNavigateHomeSection={onNavigateHomeSection}
      />
    </div>
  );
}

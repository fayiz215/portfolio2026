import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import './style.css';
import { ProjectShowcase } from './components/ProjectShowcase';
import { usePortfolioMotion } from './hooks/usePortfolioMotion';

const skills = ['Art direction', 'Visual identity', 'Digital design', 'Creative coding', 'Front-end', 'Motion'];

function CustomCursor() {
  const cursorRef = useRef(null);
  const labelRef = useRef(null);
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia('(pointer: coarse)').matches) return undefined;
    let frame;
    const move = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
        const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-cursor]');
        const isDrag = target?.dataset.cursor === 'DRAG';
        cursor.classList.toggle('cursor-drag', Boolean(isDrag));
        labelRef.current.textContent = isDrag ? 'DRAG' : '';
      });
    };
    const down = () => cursor.classList.add('cursor-down');
    const up = () => cursor.classList.remove('cursor-down');
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, []);
  return <div className="custom-cursor" ref={cursorRef} aria-hidden="true"><span ref={labelRef} /></div>;
}

function App() {
  const [intro, setIntro] = useState(true);
  const [simple, setSimple] = useState(false);
  const [menu, setMenu] = useState(false);
  const [detail, setDetail] = useState(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const modalRef = useRef(null);
  usePortfolioMotion(!intro && !simple);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', intro || detail !== null || menu);
    return () => document.body.classList.remove('no-scroll');
  }, [intro, detail, menu]);

  useEffect(() => {
    if (detail && modalRef.current) gsap.fromTo(modalRef.current, { y: 34, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' });
  }, [detail]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') { setDetail(null); setMenu(false); setIntro(false); }
    };
    const onPointerMove = (event) => {
      if (!window.matchMedia('(pointer: coarse)').matches) setPointer({ x: event.clientX / window.innerWidth - 0.5, y: event.clientY / window.innerHeight - 0.5 });
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointermove', onPointerMove); };
  }, []);

  const enter = (reduced = false) => { if (reduced) setSimple(true); setIntro(false); };

  return (
    <div className={`site${simple ? ' simple' : ''}`}>
      <CustomCursor />
      {intro && <div className="intro-screen" aria-label="Fayiz Studio portfolio introduction">
        <div className="intro-top"><span>F / S</span><span>INDEPENDENT CREATIVE PRACTICE</span></div>
        <div className="intro-center"><span className="intro-monogram">F<span>.</span></span><p>Designing feeling into form.</p></div>
        <div className="intro-bottom"><span>PORTFOLIO — 2026</span><button onClick={() => enter(false)} data-magnetic>Enter the experience <span>↗</span></button><button className="intro-skip" onClick={() => enter(true)}>Quiet mode</button></div>
      </div>}

      <header className="nav">
        <a className="brand" href="#top" aria-label="Fayiz Studio home">F<span>.</span></a>
        <a className="nav-caption" href="#top">FAYIZ STUDIO<br />INDEPENDENT DESIGNER</a>
        <nav className={`nav-links${menu ? ' open' : ''}`} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenu(false)}><span>01</span> Work</a><a href="#about" onClick={() => setMenu(false)}><span>02</span> About</a><a href="#services" onClick={() => setMenu(false)}><span>03</span> Services</a><a href="mailto:hello@fayiz.studio" onClick={() => setMenu(false)}><span>↗</span> Contact</a>
        </nav>
        <div className="nav-actions"><button className="motion-toggle" onClick={() => setSimple(!simple)} aria-pressed={simple}><i />{simple ? 'Motion off' : 'Motion on'}</button><button className="menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={menu ? 'Close menu' : 'Open menu'}><span /> <span /></button></div>
      </header>

      <main id="top">
        <section className="hero" onPointerMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (!window.matchMedia('(pointer: coarse)').matches) setPointer({ x: (event.clientX - bounds.left) / bounds.width - 0.5, y: (event.clientY - bounds.top) / bounds.height - 0.5 });
        }}>
          <div className="hero-noise" />
          <div className="hero-kicker"><span className="availability"><i /> OPEN TO SELECT PROJECTS</span><span>CREATIVE DESIGNER<br />& FRONT-END DEVELOPER</span></div>
          <div className="hero-orbit-wrap" style={{ transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -12}px, 0)` }} aria-hidden="true"><div className="hero-orbit"><span className="orbit-dot" /><span className="orbit-star">✳</span></div><div className="hero-sculpture"><div className="sculpture-core">F<span>.</span></div></div><span className="orbit-caption">IDEAS IN MOTION<br />01° 18' 29.5" S</span></div>
          <div className="hero-copy">
            <h1 className="hero-title" aria-label="Fayiz Yunus"><span className="hero-word">{'FAYIZ'.split('').map((char, index) => <span className="char" key={index}>{char}</span>)}<span className="hero-period char">.</span></span><span className="hero-word hero-outline">{'YUNUS'.split('').map((char, index) => <span className="char" key={index}>{char}</span>)}</span></h1>
            <div className="hero-footer"><p className="hero-intro">I turn curiosity into<br />digital things with feeling.</p><a className="hero-cta circle-link" data-magnetic href="#work"><span>Explore<br />selected work</span><b>↘</b></a></div>
          </div>
          <a className="scroll-cue" href="#manifesto"><span>SCROLL TO FEEL SOMETHING</span><i>↓</i></a><span className="hero-index">INDONESIA · 2026</span>
        </section>

        <div className="marquee" aria-label="Design, development and creative direction"><div className="marquee-track"><span>DESIGN WITH FEELING <b>✳</b> MAKE IT MATTER <b>✳</b> STAY CURIOUS <b>✳</b>&nbsp;</span><span>DESIGN WITH FEELING <b>✳</b> MAKE IT MATTER <b>✳</b> STAY CURIOUS <b>✳</b>&nbsp;</span></div></div>

        <section className="manifesto" id="manifesto"><div className="manifesto-top"><span className="eyebrow"><i>01</i> A little about the approach</span><span className="manifesto-side">LESS NOISE.<br />MORE MEANING.</span></div><p className="manifesto-line" data-reveal>Curiosity is<br />my <em>creative</em> engine<span className="blue-dot">.</span></p><div className="manifesto-bottom"><span>FAYIZ / DESIGNER & DEVELOPER</span><span>SCROLL-LED STORYTELLING — 001</span></div></section>

        <ProjectShowcase onOpenProject={setDetail} />

        <section className="about-section" id="about">
          <div className="about-head" data-reveal><p className="eyebrow"><i>01</i> About me</p><span>MUHAMMAD FAYIZ<br />SHIDDIQ YUNUS</span></div>
          <div className="about-editorial-grid">
            <div className="about-editorial-copy" data-reveal>
              <h2 className="about-display">A CREATIVE MIND<br /><em>IN THE DIGITAL</em><br />SPACE<span>.</span></h2>
              <p className="about-lead">I’m Fayiz — a student, designer, and developer exploring the space between <em>visual culture</em> and useful technology.</p>
              <p className="about-description">I believe good digital work should feel as considered as it looks. I bring concept, craft, and code together to make thoughtful identities and online experiences with their own point of view.</p>
              <div className="skill-row"><span className="eyebrow">CURRENTLY INTO</span><div className="skill-tags">{skills.map((skill, index) => <span key={skill} style={{ '--tag-index': index }}>{skill}<i>↗</i></span>)}</div></div>
              <a href="mailto:hello@fayiz.studio" className="text-link" data-magnetic>Have a good one in mind? <span>Let’s talk ↗</span></a>
            </div>
            <div className="about-graphic" data-parallax="-9" aria-hidden="true">
              <div className="about-ring"><span>FAYIZ STUDIO · CREATIVE PRACTICE · </span></div>
              <div className="about-sticker">CURIOUS<br /><b>BY NATURE</b><i>✳</i></div>
            </div>
          </div>
          <div className="skills-marquee"><div>ART DIRECTION · VISUAL IDENTITY · CREATIVE DEVELOPMENT · DIGITAL EXPERIENCES ·&nbsp; ART DIRECTION · VISUAL IDENTITY · CREATIVE DEVELOPMENT · DIGITAL EXPERIENCES ·&nbsp;</div></div>
        </section>

        <section className="services-section" id="services"><div className="services-head" data-reveal><p className="eyebrow"><i>03</i> Ways to make it real</p><h2>Good ideas,<br /><em>good company.</em></h2><p>From the first scribble to the final pixel — let's make something that feels like you.</p></div><div className="services-list">{['Identity & art direction', 'Digital design & development', 'Motion & creative coding'].map((service, index) => <a className="service-item" href="mailto:hello@fayiz.studio?subject=Let%27s%20work%20together" key={service} data-reveal><span>0{index + 1}</span><h3>{service}</h3><b>↗</b></a>)}</div></section>

        <section className="contact-section" id="contact"><span className="eyebrow"><i>04</i> Have a nice idea?</span><p data-reveal>Let’s make<br />it <em>mean something.</em></p><a href="mailto:hello@fayiz.studio" className="contact-link" data-magnetic>Start a conversation <span>↗</span></a><div className="contact-decoration" aria-hidden="true">F<span>.</span></div></section>
      </main>

      <footer className="footer"><a className="footer-brand" href="#top">FAYIZ<span>.</span></a><span>DESIGNED WITH CURIOSITY / © 2026</span><div><a href="mailto:hello@fayiz.studio">EMAIL ↗</a><a href="#top">BACK TO TOP ↑</a></div></footer>

      {detail && <div className="modal-backdrop" onClick={() => setDetail(null)}><div className="case-modal project-modal" ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="case-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setDetail(null)} aria-label="Close project preview">Close <span>×</span></button><span className="eyebrow"><i>{detail.number}</i> {detail.category} / {detail.media}</span><h2 id="case-title">{detail.name}<span>.</span></h2><div className="project-preview-frame"><iframe src={detail.embedUrl} title={`${detail.name} preview`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy" /></div><a className="modal-contact" href={detail.url} target="_blank" rel="noreferrer">{detail.media === 'Google Drive' ? 'Open in Google Drive' : 'Watch on YouTube'} <span>↗</span></a></div></div>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);

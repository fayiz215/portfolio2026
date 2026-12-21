import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { projects } from '../data/projects';

export function ProjectShowcase({ onOpenProject }) {
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const startX = useRef(null);
  const stageRef = useRef(null);
  const project = projects[active];

  const changeSlide = useCallback((direction) => {
    setActive((current) => (current + direction + projects.length) % projects.length);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') changeSlide(1);
      if (event.key === 'ArrowLeft') changeSlide(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [changeSlide]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const context = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.project-image', { scale: 1.14, clipPath: 'inset(0 0 0 12%)' }, { scale: 1, clipPath: 'inset(0 0 0 0%)', duration: 0.9 }, 0)
        .fromTo('.project-title span', { yPercent: 110, rotate: 3 }, { yPercent: 0, rotate: 0, stagger: 0.055, duration: 0.85 }, 0.12)
        .fromTo('.project-meta, .project-link, .project-count', { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.65 }, 0.22);
    }, stage);
    return () => context.revert();
  }, [active]);

  const handlePointerDown = (event) => {
    if (event.target.closest('button, a')) return;
    startX.current = event.clientX;
    setDragging(true);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const handlePointerMove = (event) => {
    if (startX.current !== null) setDragOffset(event.clientX - startX.current);
  };
  const handlePointerUp = () => {
    if (startX.current !== null && Math.abs(dragOffset) > 55) changeSlide(dragOffset < 0 ? 1 : -1);
    startX.current = null;
    setDragging(false);
    setDragOffset(0);
  };

  const titleWords = project.name.split(' ');

  return (
    <section className="work-section" id="work" aria-label="Selected projects">
      <div className="section-topline" data-reveal>
        <p className="eyebrow"><span>01</span> Selected work</p>
        <p className="section-note">A few things made with intention <span>↘</span></p>
      </div>
      <div
        className={`project-stage${dragging ? ' is-dragging' : ''}`}
        ref={stageRef}
        style={{ '--project-bg': project.theme, '--project-ink': project.ink, '--drag-offset': `${dragOffset}px` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        data-cursor="DRAG"
        role="group"
        aria-roledescription="carousel"
        aria-label={`${active + 1} of ${projects.length}: ${project.name}`}
      >
        <div className="project-image-wrap">
          <img className="project-image" key={project.thumbnail} src={project.thumbnail} alt={`${project.name} thumbnail`} loading="lazy" draggable="false" />
          <div className="project-image-shade" />
          <span className="project-image-index">PROJECT / {project.number}</span>
          <span className="project-image-side">{project.media}</span>
        </div>
        <div className="project-stage-content">
          <div className="project-meta"><span>{project.category}</span><span>{project.media}</span></div>
          <h2 className="project-title" aria-label={project.name}>
            {titleWords.map((word, index) => <span className="project-title-word" key={`${project.name}-${index}`}><span>{word}{index < titleWords.length - 1 ? '\u00a0' : ''}</span></span>)}
          </h2>
          <div className="project-bottom">
            <span className="project-media-label">{project.media}</span>
            <button type="button" className="circle-link project-link" onClick={() => onOpenProject(project)} aria-label={`View ${project.name}`}>
              <span>View<br />Project</span><b>↗</b>
            </button>
          </div>
        </div>
        <div className="project-count"><span>{project.number}</span><i>/</i><span>{String(projects.length).padStart(2, '0')}</span></div>
      </div>
      <div className="slider-controls">
        <div className="slider-progress" aria-label={`Project ${active + 1} of ${projects.length}`}><span style={{ transform: `scaleX(${(active + 1) / projects.length})` }} /></div>
        <div className="slider-bottom-row">
          <span className="drag-hint"><i /> Drag to explore</span>
          <div className="slider-buttons">
            <button type="button" className="arrow-button" onClick={() => changeSlide(-1)} aria-label="Previous project">←</button>
            <button type="button" className="arrow-button" onClick={() => changeSlide(1)} aria-label="Next project">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}

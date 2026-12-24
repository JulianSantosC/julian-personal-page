'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Monitor, Smartphone } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';
import { projects, type Project, type View } from './portfolio-data';

const labels = { web: 'Escritorio', mobile: 'Móvil' };
const filters = [{ id: 'all', label: 'Todos' }, { id: 'web', label: 'Web' }, { id: 'mobile', label: 'Móvil' }] as const;
type Filter = typeof filters[number]['id'];

export function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>('all');
  const [active, setActive] = useState<Project | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const visible = projects.filter((project) => filter === 'all' || project.gallery[filter]);

  function close() {
    setActive(null);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="filters" aria-label="Filtrar proyectos">
        {filters.map(({ id, label }) => (
          <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} proyectos</p>
      <div className="projects-grid">
        {visible.map((project) => {
          const web = filter !== 'mobile' ? project.gallery.web?.[0] : undefined;
          const mobile = project.gallery.mobile?.[0];
          const secondary = project.gallery.mobile?.[1];
          return (
            <button className={`project-card ${project.id}`} key={project.id} type="button" aria-haspopup="dialog"
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setActive(project);
              }}>
              <span className={`project-art ${project.color} ${web ? 'with-web' : 'mobile-only'}`}>
                {web && <span className="desktop-frame"><span className="browser-dots" /><Image src={web.src} alt="" fill sizes="(max-width: 720px) 80vw, 44vw" /></span>}
                {mobile && <span className="phone-frame"><Image src={mobile.src} alt="" fill sizes="180px" /></span>}
                {!web && secondary && <span className="phone-frame second-phone"><Image src={secondary.src} alt="" fill sizes="160px" /></span>}
              </span>
              <span className="project-caption">
                <span className="project-text">
                  <span className="mono">{project.category}</span>
                  <span className="project-title">{project.name}</span>
                  <span className="project-summary">{project.summary}</span>
                </span>
                <span className="project-arrow"><ArrowUpRight aria-hidden="true" size={22} /></span>
              </span>
            </button>
          );
        })}
      </div>
      {active && <GalleryDialog project={active} onClose={close} />}
    </>
  );
}

function GalleryDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const gallery = useRef<HTMLElement>(null);
  const [view, setView] = useState<View>(project.gallery.web?.length ? 'web' : 'mobile');
  const views = (['web', 'mobile'] as const).filter((option) => project.gallery[option]?.length);
  const visibleLinks = project.links?.filter((link) => !link.hidden);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => element.close();
  }, []);

  useLayoutEffect(() => {
    const element = dialog.current;
    const figures = gallery.current?.querySelectorAll('figure');
    if (!element || !figures) return;

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!motion.matches) return;

        const bottom = element.getBoundingClientRect().bottom;
        const revealDistance = Math.min(300, element.clientHeight * .4);
        const remainingScroll = element.scrollHeight - element.clientHeight - element.scrollTop;
        const positions = Array.from(figures, (figure) => figure.getBoundingClientRect().top);

        figures.forEach((figure, index) => {
          const entered = bottom - positions[index];
          // Let short captures reach full size even at the end of the gallery.
          const distance = Math.max(1, Math.min(revealDistance, entered + remainingScroll - 1));
          const progress = Math.max(0, Math.min(1, entered / distance));
          figure.style.setProperty('--reveal', progress.toFixed(3));
        });
      });
    };

    element.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      element.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, [view]);

  function showView(option: View) {
    if (option === view) return;

    const element = dialog.current;
    const section = gallery.current;
    const toolbar = bar.current;
    if (element && section && toolbar) {
      const offset = section.getBoundingClientRect().top - toolbar.getBoundingClientRect().bottom;
      if (offset < 0) element.scrollTop += offset;
    }
    setView(option);
  }

  function dismiss() {
    const element = dialog.current;
    if (!element?.open || element.dataset.closing) return;

    const finish = () => {
      if (!element.open) return;
      element.close();
      onClose();
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }

    element.dataset.closing = 'true';
    const animation = element.animate(
      [{ transform: getComputedStyle(element).transform }, { transform: 'translateY(100dvh)' }],
      { duration: 340, easing: 'cubic-bezier(.55, 0, .8, .45)', fill: 'forwards' },
    );
    animation.finished.then(finish, finish);
  }

  return (
    <dialog
      ref={dialog}
      className={`gallery-dialog ${project.color}`}
      aria-labelledby="gallery-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.currentTarget === event.target) dismiss();
      }}
    >
      <div className="gallery-bar" ref={bar}>
        <button type="button" className="gallery-back" autoFocus onClick={dismiss}>
          <ArrowLeft size={19} aria-hidden="true" /> Volver a proyectos
        </button>
        {views.length > 1 && (
          <div className="filters gallery-switch" role="group" aria-label="Dispositivo de las capturas">
            {views.map((option) => {
              const Icon = option === 'web' ? Monitor : Smartphone;
              return (
                <button key={option} aria-pressed={view === option} onClick={() => showView(option)} type="button">
                  <Icon size={16} aria-hidden="true" /> {labels[option]}
                </button>
              );
            })}
          </div>
        )}
      </div>
      <header className="gallery-header">
        <div>
          <p className="mono">{project.category}</p>
          <h2 id="gallery-title">{project.name}</h2>
          <ul className="tech-list" aria-label="Tecnologías utilizadas">
            {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        </div>
        <div>
          <p className="gallery-summary">{project.summary}</p>
          <p className="gallery-description">{project.details}</p>
          {visibleLinks && visibleLinks.length > 0 && (
            <div className="gallery-links">
              {visibleLinks.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                  {link.title} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </header>
      <section ref={gallery} className={`gallery-shots ${view}`} aria-label={`Capturas de ${labels[view].toLowerCase()}`}>
        {project.gallery[view]?.map((shot) => (
          <figure className="gallery-figure" key={shot.src}>
            <Image
              src={shot.src}
              alt={`${project.name} · ${shot.title}`}
              width={shot.width}
              height={shot.height}
              sizes={view === 'web' ? '(max-width: 1200px) 90vw, 1040px' : '(max-width: 350px) 86vw, 315px'}
            />
            <figcaption>{shot.title}</figcaption>
          </figure>
        ))}
      </section>
    </dialog>
  );
}

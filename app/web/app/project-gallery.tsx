'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, Monitor, Smartphone, X } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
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
    trigger.current?.focus();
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
            <button className={`project-card ${project.id}`} key={project.id} type="button"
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
      {active && <GalleryDialog project={active} initialView={filter === 'mobile' ? 'mobile' : 'web'} onClose={close} />}
    </>
  );
}

function GalleryDialog({ project, initialView, onClose }: {
  project: Project;
  initialView: View;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<View>(project.gallery[initialView] ? initialView : 'mobile');
  const [index, setIndex] = useState(0);
  const views = (Object.keys(project.gallery) as View[]);
  const gallery = project.gallery[view]!;
  const shot = gallery[index];

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    document.body.classList.add('gallery-open');
    return () => {
      element?.close();
      document.body.classList.remove('gallery-open');
    };
  }, []);

  function dismiss() {
    dialog.current?.close();
    onClose();
  }

  function advance(step: number) {
    setIndex((current) => (current + step + gallery.length) % gallery.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (gallery.length < 2) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      advance(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <dialog ref={dialog} className="gallery-dialog" aria-labelledby="gallery-title" onCancel={(event) => {
      event.preventDefault();
      dismiss();
    }} onKeyDown={handleKeys} onClick={(event) => { if (event.currentTarget === event.target) dismiss(); }}>
      <div className="gallery-content">
        <header className="gallery-header">
          <div><p className="mono">{project.category}</p><h2 id="gallery-title">{project.name}</h2></div>
          <button type="button" className="icon-button" autoFocus onClick={dismiss} aria-label="Cerrar galería"><X /></button>
        </header>
        <p className="gallery-description">{project.details}</p>
        <ul className="tech-list">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        {project.links && <div className="gallery-links">{project.links.map((link) => (
          <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.title} <ArrowUpRight size={15} aria-hidden="true" /></a>
        ))}</div>}
        <div className="gallery-toolbar">
          <div className="filters" aria-label="Dispositivo">
            {views.map((option) => {
              const Icon = option === 'web' ? Monitor : Smartphone;
              return <button key={option} aria-pressed={view === option} onClick={() => { setView(option); setIndex(0); }} type="button">
                <Icon size={16} aria-hidden="true" /> {labels[option]}
              </button>;
            })}
          </div>
          {gallery.length > 1 && <div className="gallery-nav">
            <button type="button" className="icon-button" onClick={() => advance(-1)} aria-label="Captura anterior"><ArrowLeft size={18} /></button>
            <button type="button" className="icon-button" onClick={() => advance(1)} aria-label="Siguiente captura"><ArrowRight size={18} /></button>
          </div>}
        </div>
        <figure className="gallery-figure">
          <div className={`gallery-stage ${view} ${project.color}`}>
            <Image key={shot.src} src={shot.src} alt={shot.title} fill sizes="(max-width: 860px) 89vw, 800px" />
          </div>
          <figcaption aria-live="polite">{index + 1} / {gallery.length} · {shot.title}</figcaption>
        </figure>
      </div>
    </dialog>
  );
}

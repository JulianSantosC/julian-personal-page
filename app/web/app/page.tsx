import Image from 'next/image';
import { ArrowDown, ArrowUp, ArrowUpRight, Github, MapPin, Plus } from 'lucide-react';
import { ContactForm } from './contact-form';
import { Motion } from './motion';
import { experience } from './portfolio-data';
import { ProjectGallery } from './project-gallery';

const github = 'https://github.com/JulianSantosC';

export default function Home() {
  return (
    <>
      <Motion />
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#inicio" aria-label="Julián Santos, inicio">JS<span>.</span></a>
          <nav aria-label="Navegación principal">
            <a href="#proyectos">Proyectos</a>
            <a href="#experiencia">Experiencia</a>
          </nav>
          <a className="button header-contact" href="#contacto">Contacto <ArrowUpRight aria-hidden="true" size={15} /></a>
        </div>
      </header>
      <main id="contenido">
        <section className="hero shell" id="inicio" aria-labelledby="intro">
          <div className="hero-content">
            <p className="eyebrow mono"><span /> Ingeniero de software full stack</p>
            <h1 id="intro">Julián<br />Santos<span>.</span></h1>
            <p className="hero-intro">Desarrollo plataformas web y aplicaciones móviles. Me gusta llevarlas desde la primera idea hasta que funcionan en producción.</p>
            <div className="hero-actions">
              <a href="#proyectos" className="button primary">Ver proyectos <ArrowDown aria-hidden="true" size={18} /></a>
              <a href={github} className="button social" target="_blank" rel="noreferrer"><Github aria-hidden="true" size={18} /> GitHub <ArrowUpRight aria-hidden="true" size={14} /></a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-art">
              <div className="portrait-grid" aria-hidden="true" />
              <div className="orbit" aria-hidden="true"><span /><span /><span /></div>
              <div className="portrait-photo">
                <Image src="/portfolio/portrait.jpg" alt="Retrato de Julián Santos" fill sizes="(max-width: 720px) 70vw, 410px" preload />
              </div>
              <Plus className="portrait-plus" aria-hidden="true" strokeWidth={1.25} />
              <div className="portrait-code" aria-hidden="true">{'{ }'}</div>
            </div>
            <figcaption className="mono"><MapPin size={13} aria-hidden="true" /> Colombia <span>Desarrollo web y móvil</span></figcaption>
          </figure>
        </section>
        <div className="tech-strip" aria-label="Tecnologías principales">
          <div className="shell strip-inner">
            {['TypeScript', 'React / Next.js', 'NestJS', 'Flutter', 'Laravel', 'AWS'].map((tech) => <span key={tech}>{tech}</span>)}
          </div>
        </div>
        <section className="section shell work" id="proyectos" aria-labelledby="project-heading">
          <div className="section-heading" data-reveal>
            <p className="eyebrow mono"><span /> Portafolio</p>
            <h2 id="project-heading">Proyectos<span>.</span></h2>
            <p>Explora las pantallas y mi aporte a cada proyecto.</p>
          </div>
          <ProjectGallery />
        </section>
        <section className="experience" id="experiencia" aria-labelledby="experience-heading">
          <div className="shell section experience-inner">
            <div className="section-heading" data-reveal>
              <p className="eyebrow mono"><span /> Trayectoria</p>
              <h2 id="experience-heading">Experiencia<span>.</span></h2>
              <p>Desarrollo de producto, infraestructura y soporte en producción.</p>
            </div>
            <div className="timeline">
              {experience.map((job, index) => (
                <details key={job.company} open={index === 0 ? true : undefined} data-reveal>
                  <summary>
                    <span className="job"><span className="mono">{job.dates}</span><strong>{job.company}</strong><span>{job.role}</span></span>
                    <span className="job-toggle"><Plus aria-hidden="true" size={22} /></span>
                  </summary>
                  <div className="job-details"><p>{job.description}</p><ul className="tech-list">{job.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul></div>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="contact section shell" id="contacto" aria-labelledby="contact-heading">
          <div className="section-heading" data-reveal>
            <p className="eyebrow mono"><span /> Contacto</p>
            <h2 id="contact-heading">Hablemos<span>.</span></h2>
            <p>Cuéntame sobre tu proyecto, qué necesitas construir y en qué etapa estás.</p>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="brand" href="#inicio" aria-label="Julián Santos, inicio">JS<span>.</span></a>
          <span>Julián Santos · Ingeniero de software</span>
          <a className="back-top" href="#inicio">Volver arriba <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}

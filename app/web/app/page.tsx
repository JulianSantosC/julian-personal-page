import Image from 'next/image';
import { ArrowDown, ArrowUp, ArrowUpRight, Github, MapPin, Plus } from 'lucide-react';
import { ContactForm } from './contact-form';
import { Motion } from './motion';
import { experience } from './portfolio-data';
import { ProjectGallery } from './project-gallery';

const showContact = false;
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
            <a href="#acerca-de">Acerca de</a>
            <a href="#experiencia">Experiencia</a>
          </nav>
          {showContact && (
            <a className="button header-contact" href="#contacto">Contacto <ArrowUpRight aria-hidden="true" size={15} /></a>
          )}
        </div>
      </header>
      <main id="contenido">
        <section className="hero shell" id="inicio" aria-labelledby="intro">
          <div className="hero-content">
            <p className="eyebrow mono"><span /> Desarrollador de software full stack</p>
            <h1 id="intro">Julián<br />Santos<span>.</span></h1>
            <p className="hero-intro">Desarrollo y mantengo aplicaciones web y móviles para empresas. Trabajo desde la implementación de nuevas funcionalidades hasta el soporte en producción.</p>
            <div className="hero-actions">
              <a href="#proyectos" className="button primary">Ver proyectos <ArrowDown aria-hidden="true" size={18} /></a>
              {showContact && (
                <a href={github} className="button social" target="_blank" rel="noreferrer"><Github aria-hidden="true" size={18} /> GitHub <ArrowUpRight aria-hidden="true" size={14} /></a>
              )}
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
            {['JavaScript', 'Vue.js', 'PHP / Laravel', 'MySQL', 'AWS', 'Flutter / Firebase'].map((tech) => <span key={tech}>{tech}</span>)}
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
        <section className="section shell about" id="acerca-de" aria-labelledby="about-heading">
          <div className="section-heading" data-reveal>
            <h2 id="about-heading">Acerca de mí<span>.</span></h2>
          </div>
          <div className="about-copy" data-reveal>
            <p>Desarrollo, mantengo y doy soporte a aplicaciones empresariales en producción. Trabajo en frontend con JavaScript y Vue.js, en backend con PHP y Laravel, y en la gestión y optimización de bases de datos MySQL. También administro infraestructura en AWS (EC2, RDS, Amplify y Aurora) y desarrollo aplicaciones móviles con Flutter y Firebase.</p>
            <p>He contribuido a proyectos para Nutresa, Castrol y la Oficina de Transferencia de Resultados de Investigación (OTRI) de la Universidad Distrital Francisco José de Caldas. Parte de mi trabajo ha sido implementar funcionalidades, optimizar consultas SQL, administrar bases de datos, resolver incidentes y desplegar aplicaciones en distintos entornos.</p>
            <p>Me gusta aprender, trabajar en equipo y escuchar distintas perspectivas. Me motiva ver que un sistema le facilita el trabajo a quien lo usa. Para construir software eficiente, escalable y confiable, valoro tanto la calidad del código como la colaboración con el equipo, los clientes y los usuarios finales.</p>
          </div>
        </section>
        <section className="experience" id="experiencia" aria-labelledby="experience-heading">
          <div className="shell section experience-inner">
            <div className="section-heading" data-reveal>
              <p className="eyebrow mono"><span /> Trayectoria</p>
              <h2 id="experience-heading">Experiencia<span>.</span></h2>
              <p>Desarrollo y mantenimiento de aplicaciones empresariales, despliegues y soporte en producción.</p>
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
        {showContact && (
          <section className="contact section shell" id="contacto" aria-labelledby="contact-heading">
            <div className="section-heading" data-reveal>
              <p className="eyebrow mono"><span /> Contacto</p>
              <h2 id="contact-heading">Hablemos<span>.</span></h2>
              <p>Cuéntame qué necesitas construir o mejorar y quiénes usarán la solución.</p>
            </div>
            <ContactForm />
          </section>
        )}
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="brand" href="#inicio" aria-label="Julián Santos, inicio">JS<span>.</span></a>
          <span>Julián Santos · Desarrollador de software</span>
          <a className="back-top" href="#inicio">Volver arriba <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import emailjs from '@emailjs/browser';
import { capstoneImage, portrait, resume, professionalExperiences, designTeams, projects } from './data';
import SpaceScene from './SpaceScene';
import './styles.css';

const navigation = ['About', 'Experience', 'Projects', 'Contact'];
const email = 'karthigan2004.work@gmail.com';
const socialLinks = [
  ['GitHub', 'https://github.com/KarthiU'],
  ['LinkedIn', 'https://www.linkedin.com/in/karthiganu2004'],
  ['Instagram', 'https://www.instagram.com/karthigan_u/'],
];

function ThemeIcon({ dark }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></> : <path d="M20.8 13.2A9 9 0 0 1 10.8 3.2 9 9 0 1 0 20.8 13.2Z" />}
  </svg>;
}

function Header() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const menuButton = useRef(null);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#211f19' : '#f4efe4';
  }, [theme]);
  useEffect(() => {
    const preference = matchMedia('(prefers-color-scheme: dark)');
    const syncTheme = e => {
      let saved;
      try { saved = localStorage.getItem('portfolio-theme'); } catch {}
      if (saved !== 'light' && saved !== 'dark') setTheme(e.matches ? 'dark' : 'light');
    };
    preference.addEventListener('change', syncTheme);
    return () => preference.removeEventListener('change', syncTheme);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch {}
  };
  return <header className="site-header">
    <div className="container nav-inner">
      <a className="wordmark" href="#home" aria-label="Karthigan Uthayan, home" onClick={() => setMenuOpen(false)}><span className="monogram" aria-hidden="true">K<span>.</span></span><span>Karthigan <span className="surname">Uthayan</span></span></a>
      <nav id="main-navigation" aria-label="Main navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} onKeyDown={e => { if (e.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus(); } }}>
        {navigation.map(item => <a key={item} href={`#${item.toLowerCase()}`} aria-current={active === item.toLowerCase() ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <a className="resume-nav" href={resume} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Résumé <span aria-hidden="true">↗</span></a>
      </nav>
      <div className="nav-actions">
        <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}><ThemeIcon dark={theme === 'dark'} /></button>
        <button ref={menuButton} className="icon-button menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={menuOpen ? 'M6 6l12 12M6 18L18 6' : 'M4 8h16M4 16h16'} /></svg></button>
      </div>
    </div>
  </header>;
}

function SectionHeading({ eyebrow, children, note }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{children}<span className="accent">.</span></h2></div>{note && <p className="section-note">{note}</p>}</div>;
}

function ExperienceList({ items, id, initialCount, earlierLabel }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, initialCount);
  return <>
    <div className="timeline" id={id}>
      {visible.map(item => <article className="experience-row" key={item.company}>
        <div className="experience-date">{item.date}</div>
        <div className="experience-content"><h3>{item.link ? <a href={item.link} target="_blank" rel="noreferrer">{item.company}</a> : item.company}</h3><p className="role">{item.title}</p><p className="description">{item.description}</p></div>
      </article>)}
    </div>
    {items.length > initialCount && <button className="text-button disclosure-button" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>{expanded ? 'Show less' : `${earlierLabel} (${items.length - initialCount})`}<span aria-hidden="true">{expanded ? '−' : '+'}</span></button>}
  </>;
}

function Experience() {
  return <section id="experience" className="section container">
    <SectionHeading eyebrow="Where I've worked" note="Industry & research.">Professional experience</SectionHeading>
    <ExperienceList items={professionalExperiences} id="professional-experience-list" initialCount={4} earlierLabel="View earlier roles" />
    <div className="design-team-experience" id="design-teams">
      <SectionHeading eyebrow="Beyond the workplace" note="Student teams & technical leadership.">Design teams</SectionHeading>
      <ExperienceList items={designTeams} id="design-team-list" initialCount={2} earlierLabel="View earlier teams" />
    </div>
  </section>;
}

function Projects() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, 3);
  return <section id="projects" className="section section-tinted">
    <div className="container">
      <SectionHeading eyebrow="Selected work" note="From sensing the world to acting in it.">Projects</SectionHeading>
      <article className="featured-project">
        <div className="capstone-visual"><img src={capstoneImage} alt="Concept illustration of two mobile robot arms carrying a couch together" width="450" height="424" loading="lazy" /><span className="image-caption">Cooperative manipulation · Concept visual</span></div>
        <div className="featured-content">
          <p className="eyebrow"><span className="status-label">Capstone · In development</span></p>
          <h3>HOM-E</h3>
          <p className="project-subtitle">Hands-On Mobile Ensemble</p>
          <p>Developing a team of low-cost mobile manipulators that work together to carry and handle objects beyond a single robot’s reach.</p>
          <p className="featured-secondary">Combining onboard perception, coordinated motion, and task-graph execution with recovery when an action fails.</p>
          <ul className="tags" aria-label="Capstone topics"><li>Multi-robot systems</li><li>Motion planning</li><li>Task orchestration</li></ul>
          <details className="project-details"><summary>Explore the project <span aria-hidden="true">+</span></summary><div><p>Waterloo Mechatronics capstone, MTE 481. Independent mobile arms coordinate shared manipulation without a fixed two-arm body or external motion capture.</p><ul><li>Onboard sensing for robot, object, and obstacle awareness.</li><li>Shared object trajectories and compliant control for cooperative transport.</li><li>Dependency-aware task graphs with bounded local repair to preserve valid work after failures.</li></ul><p className="detail-note">The image illustrates the concept; it is not a photograph of the current prototype.</p></div></details>
        </div>
      </article>
      <div className="project-grid" id="project-list">
        {visible.map(project => <article className="project-card" key={project.name}>
          <div className="project-image"><img src={project.image} alt={project.name} loading="lazy" width="640" height="400" /></div>
          <div className="project-body"><h3>{project.name}</h3><p>{project.description}</p><ul className="tags" aria-label={`${project.name} topics`}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>{project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name} code on GitHub`}>View code <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 5-5 5 5 5m8-10 5 5-5 5M12 3 8 17" /></svg></a>}</div>
        </article>)}
      </div>
      <div className="project-controls"><button className="button button-secondary" aria-expanded={expanded} aria-controls="project-list" onClick={() => setExpanded(!expanded)}>{expanded ? 'Show selected projects' : `View all projects (${projects.length + 1})`}<span aria-hidden="true">{expanded ? '−' : '+'}</span></button><p>{expanded ? 'A collection of robotics, perception, and software work.' : 'More robotics builds, vision experiments, and software projects.'}</p></div>
    </div>
  </section>;
}

function Contact() {
  const [status, setStatus] = useState('idle');
  const submit = async event => {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const values = new FormData(form);
    setStatus('sending');
    try {
      await emailjs.send('service_damq46o', 'template_pvkjjuv', {
        from_name: values.get('name'), from_email: values.get('email'),
        to_name: 'Karthigan', to_email: email, message: values.get('message'),
      }, { publicKey: 'qhURh-AV3CfAeFCMi' });
      form.reset(); setStatus('success');
    } catch { setStatus('error'); }
  };
  return <section id="contact" className="section section-tinted">
    <div className="container contact-grid">
      <div><SectionHeading eyebrow="Get in touch">Let's connect</SectionHeading><p className="contact-intro">Working on robotics, autonomy, or embodied AI? I’d love to hear about it.</p><a className="email-link" href={`mailto:${email}`}>{email}</a><div className="social-links">{socialLinks.map(([name,url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}</div></div>
      <form onSubmit={submit} className="contact-form">
        <div className="form-row"><label>Name<input name="name" autoComplete="name" required maxLength="100" placeholder="Your name" /></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength="200" placeholder="you@example.com" /></label></div>
        <label>Message<textarea name="message" rows="4" required maxLength="5000" placeholder="What are you working on?" /></label>
        <div className="form-footer"><button className="button button-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button><p className={`form-status ${status}`} role="status" aria-live="polite">{status === 'success' ? 'Thanks! Your message has been sent.' : status === 'error' ? 'Could not send. Please use the email link instead.' : ''}</p></div>
      </form>
    </div>
  </section>;
}

function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">
    <section id="home" className="hero container">
      <div className="hero-copy"><p className="eyebrow">Mechatronics at Waterloo</p><h1>Hi, I’m<br /><span>Karthigan.</span></h1><p className="hero-lead">Building robots that perceive,<br className="desktop-break" /> learn, and work together.</p><p className="hero-description">Robotics, machine learning, and the systems that connect intelligence to the physical world.</p><div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work</a><a className="button button-secondary" href={resume} target="_blank" rel="noreferrer">View résumé <span aria-hidden="true">↗</span></a></div><div className="hero-links">{socialLinks.slice(0,2).map(([name,url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}<span className="hero-divider" aria-hidden="true" /><span>Perception · Learning · Control</span></div></div>
      <SpaceScene />
    </section>
    <section id="about" className="about-section container section">
      <figure className="about-portrait"><img src={portrait} alt="A robotics team gathered on wooden steps with a humanoid robot" width="627" height="468" loading="lazy" /></figure>
      <div className="about-intro"><p className="eyebrow">Introduction</p><h2>Hey, here’s a bit <br />about me<span className="accent">.</span></h2><div className="about-copy"><p>I’m an ambitious <strong>Mechatronics Engineering student at the University of Waterloo</strong>, fascinated by how things work. My main interests lie where <strong>robotics and software</strong> meet, especially AI and machine learning for robots.</p><p>I’m always looking for a new challenge and a chance to learn and grow. If something here sparks your interest, <a href="#contact">I’d love to connect.</a></p></div></div>
    </section>
    <Experience /><Projects />
    <section id="technology" className="section container"><SectionHeading eyebrow="Tools I work with">Technology</SectionHeading><div className="technology-grid">{[
      ['Robotics & simulation', ['ROS', 'MuJoCo', 'Isaac Sim', 'Isaac Lab', 'OpenCV', 'YOLO']],
      ['Learning & computation', ['Python', 'C++', 'C', 'PyTorch', 'JAX', 'TensorFlow', 'NumPy']],
      ['Systems & software', ['Linux', 'Docker', 'Git', 'AWS', 'GCP', 'React', 'Ruby on Rails']],
    ].map(([title,items]) => <div className="technology-group" key={title}><h3>{title}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div></section>
    <Contact />
  </main><footer className="container site-footer"><p>© {new Date().getFullYear()} Karthigan Uthayan</p><div className="footer-links"><details className="scene-credit"><summary>Artwork credit</summary><p>Adapted from <a href="https://sketchfab.com/3d-models/space-boi-f6a8c6a6727b4f2cb020c8b50bb2ee60" target="_blank" rel="noreferrer">“space boi”</a> by <a href="https://sketchfab.com/silvercrow101" target="_blank" rel="noreferrer">silvercrow101</a>, <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noreferrer">CC BY-NC 4.0</a>. Colors and presentation adapted.</p></details><a href="#home">Back to top</a></div></footer></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);

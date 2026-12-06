import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import emailjs from '@emailjs/browser';
import { capstoneImage, portrait, resume, professionalExperiences, designTeams, projects } from './data';
import SpaceScene from './SpaceScene';
import githubIcon from '../assets/github-3b4e1609.png';
import linkedinIcon from '../assets/linkedin-a0c7b1d8.png';
import './styles.css';

const navigation = ['About', 'Experience', 'Projects', 'Contact'];
const email = 'karthigan2004.work@gmail.com';
const capstoneWebsite = 'https://uwhom-e.github.io/';
const capstoneGitHub = 'https://github.com/uwhom-e';
const socialLinks = [
  ['GitHub', 'https://github.com/KarthiU'],
  ['LinkedIn', 'https://www.linkedin.com/in/karthiganu2004'],
  ['Instagram', 'https://www.instagram.com/karthigan_u/'],
];
const socialIcons = { GitHub: githubIcon, LinkedIn: linkedinIcon };

function SocialLink({ name, url, label = name }) {
  const icon = socialIcons[name];
  return <a className={icon ? 'social-icon-link' : undefined} href={url} target="_blank" rel="noreferrer" aria-label={label} title={label}>{icon ? <span className="social-icon" aria-hidden="true" style={{ maskImage: `url("${icon}")`, WebkitMaskImage: `url("${icon}")` }} /> : name}</a>;
}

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

function SectionHeading({ children }) {
  return <div className="section-heading"><h2>{children}<span className="accent">.</span></h2></div>;
}

function ExperienceList({ items, id, initialCount, earlierLabel }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, initialCount);
  return <>
    <div className="timeline" id={id}>
      {visible.map(item => <article className="experience-row" key={item.company}>
        <div className="experience-date">{item.date}</div>
        <div className="experience-content"><div className="experience-heading"><span className={`experience-icon${item.icon ? '' : ' experience-initials'}`} aria-hidden="true">{item.icon ? <img src={item.icon} alt="" width="32" height="32" loading="lazy" /> : item.initials}</span><div><h3>{item.link ? <a href={item.link} target="_blank" rel="noreferrer">{item.company}</a> : item.company}</h3><p className="role">{item.title}</p></div></div><p className="description">{item.description}</p></div>
      </article>)}
    </div>
    {items.length > initialCount && <button className="text-button disclosure-button" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>{expanded ? 'Show less' : `${earlierLabel} (${items.length - initialCount})`}<span aria-hidden="true">{expanded ? '−' : '+'}</span></button>}
  </>;
}

function Experience() {
  return <section id="experience" className="section container">
    <SectionHeading>Professional experience</SectionHeading>
    <ExperienceList items={professionalExperiences} id="professional-experience-list" initialCount={4} earlierLabel="View earlier roles" />
  </section>;
}

function DesignTeams() {
  return <section id="design-teams" className="section container design-team-experience">
    <SectionHeading>Design teams</SectionHeading>
    <ExperienceList items={designTeams} id="design-team-list" initialCount={2} earlierLabel="View earlier teams" />
  </section>;
}

function Projects() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, 3);
  return <section id="projects" className="section section-tinted">
    <div className="container">
      <SectionHeading>Projects</SectionHeading>
      <article className="featured-project">
        <a className="capstone-visual" href={capstoneWebsite} target="_blank" rel="noreferrer" aria-label="Visit the HOM-E project website"><img src={capstoneImage} alt="Concept illustration of two mobile robot arms carrying a couch together" width="450" height="424" loading="lazy" /><span className="image-caption">Cooperative manipulation · Concept visual</span></a>
        <div className="featured-content">
          <p className="eyebrow"><span className="status-label">Capstone · In development</span></p>
          <h3><a href={capstoneWebsite} target="_blank" rel="noreferrer">HOM-E</a></h3>
          <p className="project-subtitle">Hands-On Mobile Ensemble</p>
          <p>Developing a team of low-cost mobile manipulators that work together to carry and handle objects beyond a single robot’s reach.</p>
          <p className="featured-secondary">Combining onboard perception, coordinated motion, and task-graph execution with recovery when an action fails.</p>
          <ul className="tags" aria-label="Capstone topics"><li>Multi-robot systems</li><li>Motion planning</li><li>Task orchestration</li></ul>
          <div className="capstone-links"><a className="project-link" href={capstoneWebsite} target="_blank" rel="noreferrer">Project website <span aria-hidden="true">↗</span></a><SocialLink name="GitHub" url={capstoneGitHub} label="UW HOM-E on GitHub" /></div>
          <details className="project-details"><summary>Explore the project <span aria-hidden="true">+</span></summary><div><p>Waterloo Mechatronics capstone, MTE 481. Independent mobile arms coordinate shared manipulation without a fixed two-arm body or external motion capture.</p><ul><li>Onboard sensing for robot, object, and obstacle awareness.</li><li>Shared object trajectories and compliant control for cooperative transport.</li><li>Dependency-aware task graphs with bounded local repair to preserve valid work after failures.</li></ul><p className="detail-note">The image illustrates the concept; it is not a photograph of the current prototype.</p></div></details>
        </div>
      </article>
      <div className="project-grid" id="project-list">
        {visible.map(project => <article className="project-card" key={project.name}>
          <div className="project-image"><img src={project.image} alt={project.name} loading="lazy" width="640" height="400" /></div>
          <div className="project-body"><h3>{project.name}</h3><p>{project.description}</p><ul className="tags" aria-label={`${project.name} topics`}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>{project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name} code on GitHub`}>View code <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 5-5 5 5 5m8-10 5 5-5 5M12 3 8 17" /></svg></a>}</div>
        </article>)}
      </div>
      <div className="project-controls"><button className="button button-secondary" aria-expanded={expanded} aria-controls="project-list" onClick={() => setExpanded(!expanded)}>{expanded ? 'Show selected projects' : `View all projects (${projects.length + 1})`}<span aria-hidden="true">{expanded ? '−' : '+'}</span></button></div>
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
  return <section id="contact" className="section">
    <div className="container contact-grid">
      <div><SectionHeading>Let's connect</SectionHeading><a className="email-link" href={`mailto:${email}`}>{email}</a><div className="social-links">{socialLinks.map(([name,url]) => <SocialLink key={name} name={name} url={url} />)}</div></div>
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
      <div className="hero-copy"><p className="eyebrow">Mechatronics at Waterloo · Class of 2027</p><h1>Hi, I’m<br /><span>Karthigan.</span></h1><p className="hero-lead">Helping build the future.</p><div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work</a><a className="button button-secondary" href={resume} target="_blank" rel="noreferrer">View résumé <span aria-hidden="true">↗</span></a></div><div className="hero-links">{socialLinks.slice(0,2).map(([name,url]) => <SocialLink key={name} name={name} url={url} />)}</div></div>
      <SpaceScene />
    </section>
    <section id="about" className="about-section container section">
      <figure className="about-portrait"><img src={portrait} alt="A robotics team gathered on wooden steps with a humanoid robot" width="627" height="468" loading="lazy" /></figure>
      <div className="about-intro"><h2><span className="wave" aria-hidden="true">👋</span> Hey, here’s a bit <br /><span className="about-heading-end">about me<span className="accent">.</span></span></h2><div className="about-copy"><p>I’m an ambitious <strong>Mechatronics Engineering student at the University of Waterloo</strong>, graduating in <strong>summer 2027</strong>. I’m fascinated by how things work, especially where <strong>robotics and software</strong> meet through AI and machine learning.</p><p>I’m always looking for a new challenge and a chance to learn and grow. If something here sparks your interest, <a href="#contact">I’d love to connect.</a></p></div></div>
    </section>
    <Experience /><Projects /><DesignTeams />
    <Contact />
  </main><footer className="container site-footer"><p>© {new Date().getFullYear()} Karthigan Uthayan</p><div className="footer-links"><details className="scene-credit"><summary>Artwork credit</summary><p>Adapted from <a href="https://sketchfab.com/3d-models/space-boi-f6a8c6a6727b4f2cb020c8b50bb2ee60" target="_blank" rel="noreferrer">“space boi”</a> by <a href="https://sketchfab.com/silvercrow101" target="_blank" rel="noreferrer">silvercrow101</a>, <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noreferrer">CC BY-NC 4.0</a>. Colors and presentation adapted.</p></details><a href="#home">Back to top</a></div></footer></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);

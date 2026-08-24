import { useEffect, useState } from 'react'

const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact']
const skills = {
  Programming: ['Java', 'JavaScript', 'Python'],
  Frontend: ['HTML5', 'CSS3', 'React.js'],
  Backend: ['Node.js', 'Express.js', 'REST APIs'],
  Database: ['MongoDB'],
  Tools: ['Git', 'GitHub', 'VS Code'],
  Design: ['Figma', 'Canva'],
}
const projects = [
  { name: 'Pantry Chef AI', type: 'Intelligent Recipe & Kitchen Assistant', text: 'A full-stack web application that turns available pantry ingredients into ranked recipe suggestions, with recipe generation, cost and nutrition estimates, and weekly meal planning.', stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'], live: 'https://monesh149.github.io/pantrychef/', code: 'https://github.com/monesh149' },
  { name: 'StockVision', type: 'Stock Market Analysis Dashboard', text: 'A web dashboard for analyzing stock-market trends with interactive charts, data visualization, Python-based processing, and predictive analytics concepts.', stack: ['React.js', 'Python', 'Flask', 'Chart.js'], live: 'https://monesh149.github.io/stock-vision-dashboard/', code: 'https://github.com/monesh149' },
]

function Icon({ name, size = 18 }) {
  const paths = {
    github: <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.54 1.05 1.54 1.05.9 1.54 2.35 1.1 2.92.84.09-.65.35-1.1.64-1.35-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.4 9.4 0 0 1 12 6.8c.85 0 1.7.12 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.9.68 1.81v2.8c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></>,
    moon: <path d="M20.8 15.2A8.5 8.5 0 0 1 8.8 3.2 8.5 8.5 0 1 0 20.8 15.2Z" />,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    external: <><path d="M14 4h6v6M20 4l-9 9" /><path d="M17 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h5" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Section({ id, eyebrow, title, children, className = '' }) {
  return <section id={id} className={`section reveal ${className}`}><div className="section-head"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{children}</section>
}

function App() {
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll)
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const closeMenu = () => setOpen(false)
  return <>
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}><a className="brand" href="#home" onClick={closeMenu}>MONESH <span>R</span></a>
      <nav className={open ? 'nav-links open' : 'nav-links'}>{navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}</nav>
      <div className="nav-actions"><button className="icon-button" onClick={() => setDark(!dark)} aria-label="Toggle color theme"><Icon name={dark ? 'sun' : 'moon'} /></button><button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu"><Icon name={open ? 'close' : 'menu'} /></button></div>
    </header>
    <main>
      <section id="home" className="hero"><div className="hero-copy"><p className="hero-kicker">Available for internships & opportunities</p><h1>Hi, I'm <span>Monesh R.</span></h1><p className="hero-role">Aspiring Full-Stack / Web Developer</p><p className="hero-text">Computer Science and Design student passionate about building responsive, user-friendly web applications and solving real-world problems through technology.</p><div className="hero-actions"><a className="button primary" href="#projects">View my projects <Icon name="arrow" /></a><a className="button secondary" href="/Monesh-R-Resume.html" download>Download resume <Icon name="download" /></a><a className="icon-link" href="https://github.com/monesh149" target="_blank" rel="noreferrer" aria-label="Visit Monesh's GitHub"><Icon name="github" /></a></div></div><div className="code-window" aria-hidden="true"><div className="window-head"><span></span><span></span><span></span><em>monesh.js</em></div><pre><code><i>const</i> developer = &#123;{`\n`}  name: <b>'Monesh R'</b>,{`\n`}  focus: <b>'web development'</b>,{`\n`}  building: <strong>true</strong>{`\n`}&#125;</code></pre></div></section>
      <Section id="about" eyebrow="01 / About" title="A little about me"><div className="about-grid"><p className="lead">I'm a Computer Science and Design student at SNS College of Engineering, Coimbatore, with a strong interest in web development and software engineering. I enjoy creating practical applications, learning modern technologies, and continuously improving my programming and problem-solving skills.</p><div className="stats">{[['7.83', 'CGPA'], ['2+', 'Projects'], ['2', 'Internship experiences'], ['2027', 'Graduation']].map(([n, l]) => <div className="stat" key={l}><strong>{n}</strong><span>{l}</span></div>)}</div></div></Section>
      <Section id="skills" eyebrow="02 / Skills" title="Tools I work with"><div className="skills-grid">{Object.entries(skills).map(([group, items]) => <article className="skill-group" key={group}><h3>{group}</h3><div>{items.map((skill) => <span className="skill" key={skill}>{skill}</span>)}</div></article>)}</div></Section>
      <Section id="projects" eyebrow="03 / Selected work" title="Projects built to be useful"><div className="project-grid">{projects.map((p, index) => <article className="project" key={p.name}><div className={`project-art art-${index + 1}`}><iframe src={p.live} title={`${p.name} live preview`} loading="lazy" tabIndex="-1" /><div className="preview-label">Live preview</div></div><div className="project-body"><p className="project-type">{p.type}</p><h3>{p.name}</h3><p>{p.text}</p><div className="tags">{p.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} live demo`}>Live demo <Icon name="external" size={15} /></a><a href={p.code} target="_blank" rel="noreferrer">GitHub <Icon name="github" size={15} /></a></div></div></article>)}</div></Section>
      <Section id="experience" eyebrow="04 / Experience" title="Learning by building"><div className="timeline"><article><div className="timeline-top"><p>Jan 2025 - Feb 2025</p><span></span></div><h3>Website Development Intern</h3><h4>Enjinia Resolved Krafts</h4><p>Developed web applications using HTML, CSS, Java, APIs, and backend technologies. Collaborated with the development team while gaining experience in debugging, documentation, and the software development lifecycle.</p></article><article><div className="timeline-top"><p>Jun 2025</p><span></span></div><h3>Java Intern</h3><h4>InternPe</h4><p>Developed Java mini-projects including Tic-Tac-Toe and Connect Four. Improved structured programming skills and gained experience with JDBC database connectivity and project deployment.</p></article></div></Section>
      <Section id="education" eyebrow="05 / Education" title="Academic background"><div className="education"><article><p>2023 - 2027</p><div><h3>B.E. Computer Science and Design</h3><h4>SNS College of Engineering, Coimbatore</h4></div><strong>CGPA 7.83</strong></article><article><p>2022 - 2023</p><div><h3>Higher Secondary Certificate</h3><h4>Maharishi Vidya Mandir Hr. Sec. School</h4></div><strong>67.33%</strong></article><article><p>2020 - 2021</p><div><h3>Secondary School Leaving Certificate</h3><h4>Vailankanni Matric Hr. Sec. School</h4></div></article></div><div className="certifications"><p className="eyebrow">Certifications</p><span>Microsoft Azure AI</span><span>Python Programming</span></div></Section>
      <Section id="contact" eyebrow="06 / Contact" title="Let's build something together" className="contact-section"><div className="contact-grid"><div><p className="lead">I'm currently looking for opportunities to begin my career in software and web development.</p><div className="contact-list"><a href="mailto:moneshravi149@gmail.com"><Icon name="mail" /> moneshravi149@gmail.com</a><a href="https://github.com/monesh149" target="_blank" rel="noreferrer"><Icon name="github" /> github.com/monesh149</a><p>+91 8489787423</p></div></div><form onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset() }}><label>Name<input required name="name" placeholder="Your name" /></label><label>Email<input required type="email" name="email" placeholder="your@email.com" /></label><label>Message<textarea required name="message" placeholder="How can I help?" rows="4" /></label><button className="button primary" type="submit">Send message <Icon name="arrow" /></button></form></div></Section>
    </main><footer><a className="brand" href="#home">MONESH <span>R</span></a><p>Building. Learning. Improving.</p><div><a href="https://github.com/monesh149" target="_blank" rel="noreferrer">GitHub</a><a href="mailto:moneshravi149@gmail.com">Email</a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></div><small>Copyright 2026 Monesh R. All rights reserved.</small></footer>
  </>
}

export default App

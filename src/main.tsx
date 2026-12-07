import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Github, Linkedin, Mail, X, Minus, Square, Folder, FileText, Globe, Monitor, Award, Code2, User, BookOpen, ExternalLink, Wifi } from 'lucide-react';
import './style.css';

// ---- EDIT THESE ----
const EMAIL = 'sanjaykannan0311@gmail.com';
const GITHUB_URL = 'https://github.com/Sanjayykannan3';
const LINKEDIN_URL = 'https://www.linkedin.com/in/sanjay-kannan-357080393';
const SAFEDRIVE_DEMO = 'https://sanjayykannan3.github.io/SafeDrive';
const PHOTO = './sanjay.jpg';
// --------------------

type Section = 'home' | 'about' | 'skills' | 'projects' | 'credentials' | 'resume' | 'contact' | 'guestbook';

const sections: { id: Section; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Home', icon: <Monitor size={15} /> },
  { id: 'about', label: 'About Me', icon: <User size={15} /> },
  { id: 'skills', label: 'My Skills', icon: <Code2 size={15} /> },
  { id: 'projects', label: 'Projects', icon: <Folder size={15} /> },
  { id: 'credentials', label: 'Awards & Certs', icon: <Award size={15} /> },
  { id: 'resume', label: 'Resume', icon: <FileText size={15} /> },
  { id: 'contact', label: 'Contact', icon: <Mail size={15} /> },
  { id: 'guestbook', label: 'Guestbook', icon: <BookOpen size={15} /> },
];

const ROLES = ['SOFTWARE DEVELOPER', 'FULL-STACK BUILDER', 'IoT TINKERER', 'CLOUD & SECURITY NERD'];
const MARQ = '★ FULL STACK DEVELOPMENT　★ INTERNET OF THINGS　★ CLOUD & CYBERSECURITY　★ CREATIVE PROBLEM SOLVING　★ ALWAYS LEARNING　★ ';

function useTypewriter(words: string[]): string {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[wordIndex];
    const fullyTyped = !deleting && text === word;
    const timer = setTimeout(() => {
      if (fullyTyped) { setDeleting(true); return; }
      if (deleting && text === '') { setDeleting(false); setWordIndex((wordIndex + 1) % words.length); return; }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, fullyTyped ? 1400 : deleting ? 40 : 90);
    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, words]);
  return text;
}

function Clock() {
  const [d, setD] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setD(new Date()), 1000); return () => clearInterval(t); }, []);
  return <span>{d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>;
}

function Splash({ onDone }: { onDone: () => void }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t = setTimeout(
      () => (p >= 100 ? onDone() : setP(v => Math.min(100, v + Math.ceil(Math.random() * 9)))),
      p >= 100 ? 350 : 120
    );
    return () => clearTimeout(t);
  }, [p, onDone]);
  return (
    <div className="splash" onClick={onDone}>
      <div className="splash-logo">N</div>
      <div className="splash-title">Netscape Navigator</div>
      <div className="splash-status">{p < 100 ? `Connecting to sanjaykannan.dev... ${p}%` : 'Document: Done.'}</div>
      <div className="splash-bar"><div style={{ width: `${p}%` }} /></div>
      <small>click anywhere to skip</small>
    </div>
  );
}

function SparkleTrail() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) return;
    const colors = ['#ff2e97', '#ffe65c', '#4dfffb', '#b388ff'];
    const glyphs = ['✦', '✧', '★', '♥'];
    let last = 0;
    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - last < 60) return;
      last = now;
      const s = document.createElement('span');
      s.className = 'trail';
      s.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      s.style.color = colors[Math.floor(Math.random() * colors.length)];
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 700);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return null;
}

function SectionHead({ n, title, sub }: { n: string; title: string; sub: string }) {
  return (
    <div className="section-head">
      <div className="eyebrow">{n} / SANJAY'S WEB SPACE</div>
      <h1>{title}</h1>
      <p>{sub}</p>
      <div className="dotted-line" />
    </div>
  );
}

function Home({ open }: { open: (id: Section) => void }) {
  const typed = useTypewriter(ROLES);
  return (
    <>
      <div className="welcome-strip">✦ &nbsp; WELCOME, INTERNET TRAVELLER! &nbsp; ✦ <span>EST. 2026</span></div>
      <div className="hero">
        <div className="hero-copy">
          <div className="tiny-label">YOU'VE REACHED THE HOMEPAGE OF</div>
          <h1>SANJAY<br /><em className="neon">KANNAN</em><span className="cursor">_</span></h1>
          <div className="role"><span>{typed}</span><span className="caret">▌</span> <span>✦</span> IT UNDERGRADUATE</div>
          <p>Hey there! I'm an IT student who loves building practical things with code, connecting software to the real world, and figuring out how things work. Lowkey obsessed, no cap.</p>
          <div className="hero-actions">
            <button className="classic-btn primary" onClick={() => open('about')}>Enter my world →</button>
            <button className="classic-btn" onClick={() => open('projects')}>View my work</button>
          </div>
        </div>
        <div className="pixel-portrait">
          <img className="portrait-img" src={PHOTO} alt="Sanjay Kannan" />
          <div className="portrait-sun">☀</div>
          <div className="portrait-caption">[ DEVELOPER.EXE ]</div>
          <div className="sparkle s1">✦</div>
          <div className="sparkle s2">✧</div>
        </div>
      </div>
      <div className="marquee"><div>{MARQ}{MARQ}</div></div>
      <div className="home-grid">
        <div className="retro-card">
          <div className="card-title">📡 CURRENT STATUS</div>
          <div className="status-line"><span className="online-dot" /> Available for opportunities</div>
          <p>Currently studying B.Tech Information Technology and building projects that solve real-world problems.</p>
          <button className="text-link" onClick={() => open('contact')}>Get in touch →</button>
        </div>
        <div className="retro-card">
          <div className="card-title">🗂 QUICK FACTS</div>
          <div className="fact"><b>01</b><span>Vel Tech · B.Tech IT</span></div>
          <div className="fact"><b>02</b><span>Class of 2028</span></div>
          <div className="fact"><b>03</b><span>CGPA 7.5</span></div>
        </div>
      </div>
      <div className="under-construction">🚧 THIS WEBSITE IS ALWAYS UNDER CONSTRUCTION — JUST LIKE MY SKILLS! 🚧</div>
    </>
  );
}

function About() {
  return (
    <>
      <SectionHead n="01" title="About Me" sub="A little introduction from behind the screen." />
      <div className="retro-card about-card">
        <div className="about-stamp">HELLO<br />WORLD!</div>
        <div className="polaroid"><img src={PHOTO} alt="Sanjay Kannan" /><span>me, in my interview era 💼</span></div>
        <p className="dropcap">I'm Sanjay Kannan, an Information Technology undergraduate at Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering College.</p>
        <p>I'm a passionate software developer who enjoys turning ideas into practical, scalable, and user-friendly applications. I have a strong interest in Full-Stack Development, Software Engineering, and emerging technologies, with hands-on experience building web applications, database-driven systems, and real-world IoT projects.</p>
        <p>I enjoy working across the development lifecycle, from designing intuitive interfaces and developing backend logic to integrating databases, APIs, and hardware components. I'm constantly learning, especially in cloud computing and cybersecurity, and looking for opportunities to build software that creates meaningful impact.</p>
        <div className="stats-row">
          <div><b>2028</b><small>EXPECTED GRADUATION</small></div>
          <div><b>7.5</b><small>CURRENT CGPA</small></div>
          <div><b>∞</b><small>IDEAS TO BUILD</small></div>
        </div>
      </div>
      <h3 className="pixel-heading">EDUCATION HISTORY</h3>
      <div className="timeline">
        <div><b>2024 — 2028</b><strong>Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering College</strong><span>B.Tech, Information Technology · CGPA 7.5</span></div>
        <div><b>2023 — 2024</b><strong>Jaya Matriculation Hr. Sec. School</strong><span>Higher Secondary Certificate · 71.5%</span></div>
        <div><b>2021 — 2022</b><strong>Jaya Matriculation Hr. Sec. School</strong><span>Secondary School Leaving Certificate · 75.8%</span></div>
      </div>
    </>
  );
}

function Skills() {
  const groups: [string, string[]][] = [
    ['LANGUAGES', ['Java', 'Python']],
    ['WEB TECHNOLOGIES', ['HTML', 'CSS', 'JSP', 'Servlet']],
    ['DATABASES', ['MySQL']],
    ['TOOLS & PLATFORMS', ['Git', 'GitHub', 'Arduino', 'Google AI Studio', 'LaTeX']],
    ['DESIGN', ['Figma', 'UI / UX']],
  ];
  return (
    <>
      <SectionHead n="02" title="My Skills" sub="The tools I use to turn coffee and curiosity into code." />
      <div className="skills-grid">
        {groups.map(([name, items], i) => (
          <div className="retro-card skill-card" key={name}>
            <div className="skill-number">0{i + 1}</div>
            <h3>{name}</h3>
            <div className="tag-list">{items.map(x => <span key={x}>{x}</span>)}</div>
          </div>
        ))}
      </div>
      <div className="note-box">💡 <b>Always learning:</b> Exploring cloud computing, cybersecurity, full-stack engineering and connected devices.</div>
    </>
  );
}

function Projects() {
  return (
    <>
      <SectionHead n="03" title="Selected Projects" sub="Things I've made, broken, fixed, and learned from." />
      <div className="project-card">
        <div className="project-top"><span>FEATURED PROJECT · IoT</span><span className="award-pill">🏆 BEST INNOVATION AWARD</span></div>
        <div className="project-art">
          <div className="radar">
            <div className="radar-ring r1" /><div className="radar-ring r2" /><div className="radar-ring r3" /><div className="radar-sweep" />
            <span>GPS SIGNAL<br />DETECTED</span>
          </div>
          <div className="project-art-label">SAFEDRIVE<br /><small>VEHICLE SAFETY SYSTEM</small></div>
        </div>
        <div className="project-body">
          <div className="project-index">PROJECT_001.EXE</div>
          <h2>Real-Time Accident Detection &amp; Alcohol Monitoring</h2>
          <p>An IoT road-safety system built by a team of five. It detects accidents and monitors driver alcohol levels using accelerometer and alcohol sensors, then automatically sends emergency alerts with the vehicle's GPS location to emergency contacts via GSM.</p>
          <div className="tag-list">{['IoT', 'ESP32', 'GPS', 'GSM', 'Accelerometer', 'Alcohol Sensors', 'Embedded Systems', 'Vehicle Safety', 'Team Project'].map(t => <span key={t}>{t}</span>)}</div>
          <div className="project-links">
            <a className="classic-btn primary" href={SAFEDRIVE_DEMO} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Live demo</a>
          </div>
        </div>
      </div>
      <div className="coming-soon">＋ NEXT PROJECT LOADING SOON — CHECK BACK!</div>
    </>
  );
}

function Credentials() {
  return (
    <>
      <SectionHead n="04" title="Awards & Credentials" sub="Little milestones along the learning journey." />
      <div className="credential-list">
        <div className="retro-card credential">
          <div className="credential-icon">☁️</div>
          <div><small>FORAGE · JOB SIMULATION</small><h3>AWS — Solutions Architecture</h3><p>Designed scalable, secure cloud architecture for real business requirements. Applied core AWS compute, storage, networking, and security concepts.</p></div>
          <span className="verified">✓</span>
        </div>
        <div className="retro-card credential">
          <div className="credential-icon">🛡️</div>
          <div><small>FORAGE · JOB SIMULATION</small><h3>TATA — Cybersecurity Analyst</h3><p>Performed risk assessments, identified security vulnerabilities, analyzed incidents and recommended mitigation strategies. Gained exposure to threat analysis and incident response.</p></div>
          <span className="verified">✓</span>
        </div>
        <div className="retro-card credential award">
          <div className="credential-icon">🏆</div>
          <div><small>ACHIEVEMENT</small><h3>Best Innovation Award — Innovation Excellence Awards</h3><p>Awarded for the Real-Time Accident Detection and Alcohol Monitoring System, recognized for integrating GPS, GSM, accelerometer and alcohol sensors into one automated road-safety response.</p></div>
          <span className="verified">★</span>
        </div>
      </div>
    </>
  );
}

function Resume() {
  return (
    <>
      <SectionHead n="05" title="Resume" sub="Want the formal version? Here you go." />
      <div className="resume-paper">
        <div className="paper-top">CURRICULUM VITAE <span>2026 EDITION</span></div>
        <h2>SANJAY KANNAN</h2>
        <h4>SOFTWARE ENGINEER</h4>
        <hr />
        <p>Information Technology undergraduate building practical solutions with full-stack development, databases, APIs, and IoT.</p>
        <div className="paper-columns">
          <div><b>EDUCATION</b><p>B.Tech Information Technology<br />Vel Tech High Tech<br />2024–2028 · CGPA 7.5</p></div>
          <div><b>CORE SKILLS</b><p>Java · Python · HTML · CSS<br />JSP · Servlet · MySQL<br />Git · Arduino · Figma</p></div>
        </div>
        <div className="paper-bottom">SANJAY KANNAN · SOFTWARE DEVELOPER</div>
      </div>
      <a className="classic-btn primary download-btn" href="./resume.pdf" target="_blank" rel="noreferrer"><FileText size={15} /> View / Download Resume</a>
    </>
  );
}

function Contact() {
  return (
    <>
      <SectionHead n="06" title="Let's Build Something Real." sub="Have an idea, an opportunity, or just want to say hello? My inbox is open." />
      <div className="contact-panel">
        <div className="contact-big">✉</div>
        <h2>DROP ME A LINE!</h2>
        <p>Open to internships and entry-level roles in software development and IoT. I reply fast, no cap.</p>
        <a className="contact-link" href={`mailto:${EMAIL}`}><Mail size={18} /> {EMAIL} <ExternalLink size={13} /></a>
        <div className="social-links">
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
        </div>
      </div>
      <div className="note-box">⌁ Thanks for visiting my little corner of the internet. Hope to hear from you soon!</div>
    </>
  );
}

function Guestbook({ guest, setGuest, entries, onSubmit }: { guest: string; setGuest: (v: string) => void; entries: string[]; onSubmit: () => void }) {
  return (
    <>
      <SectionHead n="07" title="Guestbook" sub="Leave a little note on my page." />
      <div className="retro-card">
        <h3>✎ Sign my guestbook!</h3>
        <p>Drop a message, say hello, or tell me what you're building.</p>
        <textarea value={guest} onChange={e => setGuest(e.target.value)} placeholder="Hey Sanjay, great website!" />
        <button className="classic-btn" onClick={onSubmit}>Submit entry</button>
        {entries.map((e, i) => <div className="guest-entry" key={i}><b>Anonymous visitor says:</b><p>{e}</p></div>)}
      </div>
    </>
  );
}

function App() {
  const [booted, setBooted] = useState(false);
  const [active, setActive] = useState<Section>('home');
  const [minimized, setMinimized] = useState(false);
  const [maxed, setMaxed] = useState(false);
  const [startOpen, setStartOpen] = useState(false);
  const [guest, setGuest] = useState('');
  const [entries, setEntries] = useState<string[]>([]);
  const [visits, setVisits] = useState<number>(128);
  useEffect(() => {
    fetch('/api/visits', { method: 'POST' })
      .then(r => r.json())
      .then(d => { if (typeof d.count === 'number') setVisits(d.count); })
      .catch(() => { /* local dev or offline: keep the fallback number */ });
  }, []);
  const open = (id: Section) => { setActive(id); setMinimized(false); setStartOpen(false); };

  if (!booted) return <Splash onDone={() => setBooted(true)} />;

  return (
    <div className="desktop" onClick={() => setStartOpen(false)}>
      <SparkleTrail />
      <div className="desktop-icons">
        <button onClick={() => open('about')}><span className="desk-icon">🧑🏻‍💻</span>About Sanjay</button>
        <button onClick={() => open('projects')}><span className="desk-icon">📁</span>My Projects</button>
        <button onClick={() => open('resume')}><span className="desk-icon">📄</span>Resume.txt</button>
        <button onClick={() => open('guestbook')}><span className="desk-icon">📖</span>Guestbook</button>
      </div>

      <div className={`window-shell${maxed ? ' maxed' : ''}`} style={{ display: minimized ? 'none' : 'flex' }}>
        <header className="titlebar">
          <div className="title-left"><Globe size={17} /><span>Sanjay Kannan's Personal Homepage — Netscape Navigator</span></div>
          <div className="window-controls">
            <button aria-label="Minimize" onClick={() => setMinimized(true)}><Minus size={14} /></button>
            <button aria-label="Maximize" onClick={() => setMaxed(!maxed)}><Square size={12} /></button>
            <button aria-label="Close" onClick={() => setMinimized(true)}><X size={15} /></button>
          </div>
        </header>
        <div className="menubar"><span>File</span><span>Edit</span><span>View</span><span>Go</span><span>Bookmarks</span><span>Options</span><span>Help</span></div>
        <div className="toolbar">
          <button onClick={() => open('home')}>◀ Back</button>
          <button onClick={() => open('home')}>▶ Forward</button>
          <button onClick={() => open('home')}>↻ Reload</button>
          <button onClick={() => open('home')}>⌂ Home</button>
          <div className="address"><span>Location:</span><div>http://www.sanjaykannan.dev/</div></div>
          <button className="go" onClick={() => open('home')}>Go</button>
        </div>
        <div className="bookmarkbar">★ <a onClick={() => open('home')}>Personal Homepage</a>　|　<a onClick={() => open('projects')}>Projects</a>　|　<a onClick={() => open('contact')}>Send me a message</a></div>

        <div className="browser-content">
          <aside className="sidebar">
            <div className="side-logo">SK</div>
            <div className="side-caption">WELCOME TO MY<br />CORNER OF THE WEB!</div>
            <div className="nav-heading">NAVIGATION</div>
            {sections.map(s => (
              <button key={s.id} className={active === s.id ? 'nav-active' : ''} onClick={() => open(s.id)}>{s.icon}{s.label}</button>
            ))}
            <div className="side-badge"><span className="badge-star">✦</span><br />MADE WITH<br />CURIOSITY</div>
            <div className="visitor"><div>YOU ARE VISITOR</div><strong>{String(visits).padStart(6, '0')}</strong></div>
          </aside>
          <main className="page">
            <div key={active} className="page-anim">
              {active === 'home' && <Home open={open} />}
              {active === 'about' && <About />}
              {active === 'skills' && <Skills />}
              {active === 'projects' && <Projects />}
              {active === 'credentials' && <Credentials />}
              {active === 'resume' && <Resume />}
              {active === 'contact' && <Contact />}
              {active === 'guestbook' && (
                <Guestbook
                  guest={guest}
                  setGuest={setGuest}
                  entries={entries}
                  onSubmit={() => { const t = guest.trim(); if (t) { setEntries([t, ...entries]); setGuest(''); } }}
                />
              )}
            </div>
          </main>
        </div>

        <footer className="browser-status">
          <span><Wifi size={12} /> Document: Done</span>
          <span>Best viewed at 800 × 600 · Netscape compatible</span>
        </footer>
      </div>

      {startOpen && (
        <div className="start-menu" onClick={e => e.stopPropagation()}>
          {sections.map(s => <button key={s.id} onClick={() => open(s.id)}>{s.icon}{s.label}</button>)}
          <hr />
          <button onClick={() => { setMinimized(true); setStartOpen(false); }}>⏻ Shut Down...</button>
        </div>
      )}

      <div className="taskbar">
        <button className="start-button" onClick={e => { e.stopPropagation(); setStartOpen(!startOpen); }}>🪟 Start</button>
        <button className="task-open" onClick={() => setMinimized(!minimized)}>🌐 Sanjay's Homepage</button>
        <div className="tray"><span>🔊</span><span>🔌</span><Clock /></div>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Code2, Github, Linkedin,
  Mail, Menu, X, Smartphone, BrainCircuit, Database, Layers3, Sparkles,
  Terminal, Globe2, Send, CheckCircle2
} from "lucide-react";

const email = "benedictmarzo30@gmail.com";

const projects = [
  {
    number: "01",
    type: "AI · MOBILE APPLICATION",
    title: "DogFecalScan",
    description: "An AI-powered Android application that classifies canine fecal conditions and provides dietary recommendations through on-device machine learning.",
    stack: ["Flutter", "Python", "TensorFlow Lite", "MobileNetV3"],
    icon: BrainCircuit,
    accent: "mint",
    note: "Capstone project · 2025–2026"
  },
  {
    number: "02",
    type: "FULL-STACK · CAMPUS OPERATIONS",
    title: "LORMA Colleges Web Application",
    description: "A campus operations platform built to digitize student services and administrative workflows, including device borrowing, AI-assisted Lost & Found, capstone catalog viewing, and community service tracking.",
    stack: ["PHP", "JavaScript", "MySQL", "Responsive UI"],
    icon: Layers3,
    accent: "violet",
    note: "Full-Stack Web Developer Intern · 2026"
  },
  {
    number: "03",
    type: "FULL-STACK · HEALTHCARE",
    title: "Electronic Health Record System",
    description: "A clinic management system supporting appointment scheduling, electronic medical and dental records, inventory management, health analytics, role-based access, and Google authentication.",
    stack: ["PHP", "MySQL", "JavaScript", "Google Auth"],
    icon: Database,
    accent: "blue",
    note: "LORMA Colleges Clinic · 2026"
  }
];

const skills = [
  { name: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"] },
  { name: "Backend & Data", items: ["PHP", "Node.js", "Python", "Java", "MySQL"] },
  { name: "Mobile & AI", items: ["Flutter", "TensorFlow Lite", "MobileNetV3"] },
  { name: "Tools", items: ["Git", "GitHub", "Microsoft Office"] }
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function SectionHeading({ eyebrow, title, detail }) {
  return (
    <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="section-heading">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {detail && <p>{detail}</p>}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [["About", "#about"], ["Projects", "#projects"], ["Skills", "#skills"], ["Contact", "#contact"]];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Benedict Marzo home"><span className="brand-mark">BM</span><span>BENEDICT<span className="brand-muted">.DEV</span></span></a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href={`mailto:${email}`}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
              <div className="availability"><span className="pulse-dot" /> OPEN TO SELECT FREELANCE PROJECTS</div>
              <p className="hero-kicker">FULL-STACK DEVELOPER <span>·</span> PHILIPPINES</p>
              <h1>Building useful<br /><span className="gradient-text">digital experiences.</span></h1>
              <p className="hero-intro">I'm Benedict, an Information Technology graduate focused on full-stack web development, mobile applications, and AI-powered solutions. I turn practical problems into thoughtful software.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="button button-ghost" href={`mailto:${email}`}><Mail size={16} /> Get in touch</a>
              </div>
              <div className="hero-meta"><span><Code2 size={15} /> PHP · JavaScript · Python · Flutter</span><span className="meta-separator">/</span><span>Based in La Union, PH</span></div>
            </motion.div>
          </div>

          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .8, delay: .15 }}>
            <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
            <div className="visual-card">
              <div className="visual-card-top"><span className="window-dots"><i /><i /><i /></span><span className="mono">developer.profile</span><span className="live-indicator">LIVE</span></div>
              <div className="code-content">
                <div className="code-line"><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-blue">developer</span> = {"{"}</div>
                <div className="code-line indent"><span className="code-green">name</span>: <span className="code-yellow">"Benedict Marzo"</span>,</div>
                <div className="code-line indent"><span className="code-green">role</span>: <span className="code-yellow">"Full-Stack Developer"</span>,</div>
                <div className="code-line indent"><span className="code-green">focus</span>: [</div>
                <div className="code-line indent2"><span className="code-yellow">"Web applications"</span>,</div>
                <div className="code-line indent2"><span className="code-yellow">"Mobile development"</span>,</div>
                <div className="code-line indent2"><span className="code-yellow">"Applied AI"</span></div>
                <div className="code-line indent">],</div>
                <div className="code-line indent"><span className="code-green">mindset</span>: <span className="code-yellow">"Build. Learn. Improve."</span></div>
                <div className="code-line">{"}"};</div>
                <div className="code-cursor">▍</div>
              </div>
              <div className="visual-card-bottom"><span><span className="status-dot" /> Available for select projects</span><span className="mono">v1.0.0</span></div>
            </div>
            <div className="floating-chip chip-top"><BrainCircuit size={16} /> Applied AI</div>
            <div className="floating-chip chip-bottom"><Layers3 size={16} /> Full-stack systems</div>
            <div className="hero-orb"><Code2 size={27} /></div>
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={16} /></a>
        </section>

        <section className="about section-wrap" id="about">
          <SectionHeading eyebrow="01 / ABOUT" title={<>Curious by nature.<br /><span className="muted-heading">Developer by craft.</span></>} />
          <div className="about-grid">
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <p className="about-lead">I enjoy creating software that makes everyday processes simpler, clearer, and more efficient.</p>
              <p className="body-copy">I hold a Bachelor of Science in Information Technology from LORMA Colleges. Through academic and internship projects, I've worked across web development, mobile application development, database integration, and on-device machine learning.</p>
              <p className="body-copy">I value clean implementation, practical problem-solving, and continuous learning. I'm interested in collaborating with people and teams who need dependable development support.</p>
              <a className="text-link" href={`mailto:${email}`}>Let's discuss a project <ArrowUpRight size={16} /></a>
            </motion.div>
            <motion.div className="about-facts" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="fact-row"><span className="fact-label">EDUCATION</span><span>B.S. Information Technology</span></div>
              <div className="fact-row"><span className="fact-label">SCHOOL</span><span>LORMA Colleges</span></div>
              <div className="fact-row"><span className="fact-label">LOCATION</span><span>La Union, Philippines</span></div>
              <div className="fact-row"><span className="fact-label">FOCUS</span><span>Web · Mobile · AI</span></div>
              <div className="fact-row"><span className="fact-label">WORK STYLE</span><span>Remote · Project-based</span></div>
            </motion.div>
          </div>
        </section>

        <section className="projects section-wrap" id="projects">
          <SectionHeading eyebrow="02 / SELECTED WORK" title={<>Projects built to<br /><span className="muted-heading">solve real problems.</span></>} detail="A selection of academic and internship work across mobile, web, and applied AI." />
          <div className="project-grid">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return <motion.article className={`project-card ${project.accent}`} key={project.number} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .6, delay: index * .12 }}>
                <div className="project-art">
                  <div className="project-art-grid" />
                  <div className="project-number">{project.number} / 03</div>
                  <div className="project-icon-wrap"><Icon size={38} strokeWidth={1.35} /></div>
                  <div className="project-art-label mono">{project.type}</div>
                  <div className="project-art-glow" />
                </div>
                <div className="project-info">
                  <span className="project-note">{project.note}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                </div>
              </motion.article>;
            })}
          </div>
          <p className="project-disclaimer"><Sparkles size={14} /> Project descriptions reflect my contributions. Detailed demos and source-code links can be added when publicly shareable.</p>
        </section>

        <section className="skills section-wrap" id="skills">
          <SectionHeading eyebrow="03 / TOOLKIT" title={<>Tools I use to<br /><span className="muted-heading">bring ideas to life.</span></>} />
          <div className="skills-grid">
            {skills.map((group, i) => <motion.div className="skill-card" key={group.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}>
              <span className="skill-index">0{i + 1}</span><h3>{group.name}</h3><div className="tag-list">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </motion.div>)}
          </div>
        </section>

        <section className="experience section-wrap">
          <SectionHeading eyebrow="04 / EXPERIENCE" title={<>Learning through<br /><span className="muted-heading">building.</span></>} />
          <motion.div className="experience-item" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <div className="experience-date mono">2026</div>
            <div className="experience-content"><span className="eyebrow">INTERNSHIP</span><h3>Full-Stack Web Developer Intern</h3><p className="experience-company">LORMA Colleges · College of Computer Studies and Engineering</p><p className="body-copy">Contributed to a full-stack web application designed to digitize campus operations and student services. Worked on dashboard analytics, device borrowing, AI-assisted Lost & Found, capstone catalog viewing, community service tracking, user management, and MySQL integration.</p></div>
          </motion.div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <span className="eyebrow"><span className="eyebrow-dot" /> 05 / GET IN TOUCH</span>
              <h2>Have a project<br />in mind<span className="gradient-text">?</span></h2>
              <p>I'm open to discussing freelance development work, collaborations, and opportunities to build useful digital products.</p>
              <a className="button button-primary contact-button" href={`mailto:${email}?subject=Freelance%20Project%20Inquiry`}>Start a conversation <ArrowUpRight size={17} /></a>
            </motion.div>
            <div className="contact-details">
              <span className="fact-label">EMAIL</span><a href={`mailto:${email}`}>{email} <ArrowUpRight size={15} /></a>
              <span className="fact-label social-label">ELSEWHERE</span>
              <div className="social-links">
                <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub profile — replace with your username"><Github /></a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile — replace with your profile"><Linkedin /></a>
              </div>
              <p className="social-hint">Add your personal GitHub and LinkedIn profile URLs before publishing.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">BM</span><span>BENEDICT<span className="brand-muted">.DEV</span></span></a>
        <span>Designed & built with care · © {new Date().getFullYear()} Benedict Marzo</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;

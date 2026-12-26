import React, { useState, useEffect, useRef } from "react";
import { Github, Mail, ArrowUpRight, Activity, Terminal, ChevronRight } from "lucide-react";

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');`;

const SKILLS = [
  {
    group: "Languages",
    items: ["Python", "TypeScript", "SQL"],
  },
  {
    group: "ML / AI",
    items: ["PyTorch", "Transformers", "Reinforcement Learning", "XGBoost / LightGBM", "SHAP"],
  },
  {
    group: "Backend & Data",
    items: ["FastAPI", "PostgreSQL", "Supabase", "Gymnasium"],
  },
  {
    group: "Frontend",
    items: ["React", "TypeScript"],
  },
  {
    group: "Tooling",
    items: ["Git", "Weights & Biases", "Plotly"],
  },
];

const EXPERIENCE = [
  {
    time: "2026",
    org: "Shiv Nadar Foundation — VidyaGyan Schools",
    role: "Software Development Intern",
    detail:
      "Shipped VidyaGyan AI, a full-stack bilingual voice study companion for Class 7–12 students, in a 15-day sprint. Built a Hindi-language detection layer from scratch and caught four critical bugs through structured bilingual testing.",
  },
  {
    time: "2025",
    org: "Samsung PRISM",
    role: "R&D Intern",
    detail:
      "Published deep learning research on fine-grained color classification with a hybrid ViT + EfficientNet-B4 architecture — 89.53% Macro F1 across 148 classes, a 30.8% relative improvement over the weakest baseline.",
  },
  {
    time: "2025",
    org: "HCL Capital",
    role: "Intern",
    detail: "Early exposure to how a financial services technology team ships and operates production systems.",
  },
];

const PROJECTS = [
  {
    status: "shipped",
    name: "VidyaGyan AI",
    tag: "Full-stack · Voice AI",
    desc: "Bilingual voice-enabled study companion for school students. Groq + Llama 3.3 70B, faster-whisper STT, React + FastAPI, Supabase auth with row-level security.",
    stack: ["React", "FastAPI", "Supabase", "Llama 3.3"],
    href: "https://github.com/ArnavVasishtSharma/VidyaGyanAI",
  },
  {
    status: "research",
    name: "Multi-Asset DRL Hedging System",
    tag: "Reinforcement Learning · Quant",
    desc: "A correlation-aware multi-asset DDPG framework with twin critics, an IV-surface-aware transformer policy, and a regime-switching meta-policy spanning TradFi and DeFi hedging environments.",
    stack: ["PyTorch", "Gymnasium", "wandb"],
  },
  {
    status: "shipped",
    name: "Distributed Job Scheduler",
    tag: "Systems · Backend",
    desc: "Atomic job claiming with SELECT ... FOR UPDATE SKIP LOCKED, zero duplicate claims under concurrency, retry policies with jitter, dead-letter queues, and idempotency-key deduplication.",
    stack: ["FastAPI", "PostgreSQL", "React", "TypeScript"],
  },
  {
    status: "research",
    name: "PitchGuard",
    tag: "Sports Analytics · ML",
    desc: "Football injury risk prediction across six European leagues, testing whether artificial turf is a statistically significant predictor of impact injuries. SHAP-explained XGBoost with a live pitch-risk dashboard.",
    stack: ["XGBoost", "SHAP", "React", "FastAPI"],
    href: "https://github.com/ArnavVasishtSharma/pitchguard",
  },
  {
    status: "shipped",
    name: "NFHS-5 Health Atlas",
    tag: "Data Visualization",
    desc: "Exploratory geographic analysis of India's National Family Health Survey — an animated single-page atlas of state-level malnutrition, obesity, and hypertension data.",
    stack: ["JavaScript", "SVG", "Canvas"],
  },
];

function useUptime() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function useTypedText(text, speed = 55, startDelay = 200) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    let interval;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setOut(text.slice(0, i));
        if (i >= text.length) clearInterval(interval);
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, speed, startDelay]);
  return out;
}

function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let particles = [];
    let animationId;
    const mouse = { x: 0, y: 0 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function initParticles() {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const count = Math.min(110, Math.max(50, Math.floor((w * h) / 16000)));
      particles = Array.from({ length: count }).map(() => {
        const depth = Math.random(); // 0 = far, 1 = near
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          depth,
          size: 0.5 + depth * 1.7,
          speed: 0.04 + depth * 0.13,
          angle: Math.random() * Math.PI * 2,
          amber: Math.random() > 0.88,
          opacity: 0.12 + depth * 0.38,
        };
      });
    }

    function resize() {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    }

    function onMouseMove(e) {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    }

    function draw() {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        if (!reduceMotion) {
          p.x += Math.cos(p.angle) * p.speed;
          p.y += Math.sin(p.angle) * p.speed * 0.6 - p.speed * 0.08;
          if (p.x < -12) p.x = w + 12;
          if (p.x > w + 12) p.x = -12;
          if (p.y < -12) p.y = h + 12;
          if (p.y > h + 12) p.y = -12;
        }
        const px = p.x + mouse.x * p.depth * 14;
        const py = p.y + mouse.y * p.depth * 14;
        ctx.beginPath();
        ctx.fillStyle = p.amber
          ? `rgba(242,169,59,${p.opacity})`
          : `rgba(94,234,212,${p.opacity})`;
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      animationId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function StatusBadge({ status }) {
  const isShipped = status === "shipped";
  return (
    <span
      className="status-badge"
      style={{
        color: isShipped ? "var(--cyan)" : "var(--amber)",
        borderColor: isShipped ? "rgba(94,234,212,0.35)" : "rgba(242,169,59,0.35)",
        background: isShipped ? "rgba(94,234,212,0.08)" : "rgba(242,169,59,0.08)",
      }}
    >
      <span className="status-dot" style={{ background: isShipped ? "var(--cyan)" : "var(--amber)" }} />
      {isShipped ? "shipped" : "research"}
    </span>
  );
}

export default function Portfolio() {
  const uptime = useUptime();
  const typed = useTypedText("Arnav Vasisht Sharma");
  const [navOpen, setNavOpen] = useState(false);

  const links = [
    { id: "about", label: "about" },
    { id: "skills", label: "skills" },
    { id: "experience", label: "experience" },
    { id: "projects", label: "projects" },
    { id: "contact", label: "contact" },
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setNavOpen(false);
  };

  return (
    <div className="port-root">
      <style>{`
        ${FONT_IMPORT}
        .port-root {
          --bg: #0B0F14;
          --panel: #121822;
          --panel-border: #212C39;
          --text: #E7EDF3;
          --text-muted: #8B98A8;
          --cyan: #5EEAD4;
          --amber: #F2A93B;
          background: var(--bg);
          color: var(--text);
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: hidden;
        }
        .port-root * { box-sizing: border-box; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .display { font-family: 'Space Grotesk', sans-serif; }

        .particle-canvas {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }

        .grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(94,234,212,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(94,234,212,0.035) 1px, transparent 1px);
          background-size: 42px 42px;
          mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 90%);
          pointer-events: none;
          z-index: 0;
        }

        .nav {
          position: sticky;
          top: 0;
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 28px;
          background: rgba(11,15,20,0.82);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--panel-border);
        }
        .nav-brand { display: flex; align-items: center; gap: 8px; font-size: 14px; letter-spacing: 0.02em; }
        .nav-links { display: flex; gap: 26px; }
        .nav-link {
          background: none; border: none; cursor: pointer;
          color: var(--text-muted); font-size: 13px;
          font-family: 'JetBrains Mono', monospace;
          padding: 4px 0;
          transition: color 0.2s ease;
        }
        .nav-link:hover { color: var(--cyan); }
        .nav-links-mobile { display: none; }

        .section { max-width: 880px; margin: 0 auto; padding: 90px 28px; position: relative; z-index: 1; }
        .eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: var(--cyan);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 14px;
          display: flex; align-items: center; gap: 8px;
        }
        .eyebrow::before { content: ''; width: 16px; height: 1px; background: var(--cyan); display: inline-block; }

        .hero { padding-top: 130px; padding-bottom: 100px; }
        .hero-name {
          font-size: clamp(36px, 6vw, 60px);
          font-weight: 700;
          line-height: 1.08;
          letter-spacing: -0.02em;
        }
        .cursor { display: inline-block; width: 3px; height: 0.9em; background: var(--cyan); margin-left: 4px; vertical-align: -0.1em; animation: blink 1s step-start infinite; }
        @keyframes blink { 50% { opacity: 0; } }
        .hero-role { font-size: 17px; color: var(--text-muted); margin-top: 14px; max-width: 560px; line-height: 1.6; }
        .hero-role b { color: var(--text); font-weight: 500; }
        .hero-cta { display: flex; gap: 14px; margin-top: 34px; flex-wrap: wrap; }
        .btn {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          padding: 11px 20px;
          border-radius: 4px;
          cursor: pointer;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.2s ease;
          text-decoration: none;
        }
        .btn-primary { background: var(--cyan); color: #04211D; border: 1px solid var(--cyan); font-weight: 600; }
        .btn-primary:hover { background: #7EF3E0; }
        .btn-ghost { background: transparent; color: var(--text); border: 1px solid var(--panel-border); }
        .btn-ghost:hover { border-color: var(--cyan); color: var(--cyan); }

        .about-text { font-size: 16px; line-height: 1.85; color: var(--text-muted); max-width: 640px; }
        .about-text b { color: var(--text); font-weight: 500; }

        .facts { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; background: var(--panel-border); border: 1px solid var(--panel-border); border-radius: 8px; overflow: hidden; margin-top: 36px; }
        .fact { background: var(--panel); padding: 18px 20px; }
        .fact-label { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; }
        .fact-value { font-size: 14px; margin-top: 6px; color: var(--text); }

        .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 18px; margin-top: 8px; }
        .skill-group { background: var(--panel); border: 1px solid var(--panel-border); border-radius: 8px; padding: 18px 20px; }
        .skill-group-title { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--amber); margin-bottom: 12px; letter-spacing: 0.04em; }
        .skill-tag { display: inline-block; font-size: 13px; color: var(--text-muted); padding: 5px 0; }
        .skill-tag::before { content: '· '; color: var(--cyan); }
        .skill-list { display: flex; flex-direction: column; }

        .timeline { border-left: 1px solid var(--panel-border); margin-top: 12px; padding-left: 0; }
        .tl-entry { position: relative; padding: 0 0 40px 32px; }
        .tl-entry:last-child { padding-bottom: 0; }
        .tl-dot { position: absolute; left: -5.5px; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: var(--bg); border: 2px solid var(--cyan); }
        .tl-time { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--cyan); }
        .tl-org { font-size: 17px; font-weight: 600; margin-top: 8px; font-family: 'Space Grotesk', sans-serif; }
        .tl-role { font-size: 13px; color: var(--amber); margin-top: 2px; font-family: 'JetBrains Mono', monospace; }
        .tl-detail { font-size: 14.5px; color: var(--text-muted); margin-top: 10px; line-height: 1.7; max-width: 620px; }

        .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; margin-top: 8px; }
        .project-card {
          background: var(--panel); border: 1px solid var(--panel-border); border-radius: 10px;
          padding: 22px; display: flex; flex-direction: column; gap: 12px;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .project-card:hover { border-color: rgba(94,234,212,0.4); transform: translateY(-3px); }
        .project-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
        .project-name { font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 600; }
        .project-tag { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text-muted); margin-top: 3px; }
        .status-badge {
          font-family: 'JetBrains Mono', monospace; font-size: 10.5px; text-transform: uppercase;
          padding: 3px 8px; border-radius: 20px; border: 1px solid; white-space: nowrap;
          display: inline-flex; align-items: center; gap: 5px; letter-spacing: 0.04em;
        }
        .status-dot { width: 6px; height: 6px; border-radius: 50%; }
        .project-desc { font-size: 13.5px; color: var(--text-muted); line-height: 1.65; flex-grow: 1; }
        .project-stack { display: flex; flex-wrap: wrap; gap: 6px; }
        .stack-chip { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; color: var(--text-muted); border: 1px solid var(--panel-border); padding: 3px 8px; border-radius: 4px; }
        .project-link { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--cyan); display: inline-flex; align-items: center; gap: 4px; text-decoration: none; margin-top: 2px; }
        .project-link:hover { text-decoration: underline; }

        .contact-panel { background: var(--panel); border: 1px solid var(--panel-border); border-radius: 10px; padding: 34px; margin-top: 8px; }
        .contact-line { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--text-muted); }
        .contact-links { display: flex; gap: 14px; margin-top: 22px; flex-wrap: wrap; }

        .footer {
          border-top: 1px solid var(--panel-border);
          padding: 20px 28px;
          display: flex; align-items: center; justify-content: space-between;
          font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--text-muted);
          flex-wrap: wrap; gap: 10px;
          position: relative; z-index: 1;
        }
        .footer-status { display: flex; align-items: center; gap: 8px; }
        .pulse-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--cyan); position: relative; }
        .pulse-dot::after {
          content: ''; position: absolute; inset: -4px; border-radius: 50%;
          border: 1px solid var(--cyan); animation: pulse 2s ease-out infinite;
        }
        @keyframes pulse { 0% { transform: scale(0.6); opacity: 0.8; } 100% { transform: scale(2.2); opacity: 0; } }

        @media (max-width: 640px) {
          .nav-links { display: none; }
          .section { padding: 60px 20px; }
          .hero { padding-top: 90px; }
          .facts { grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }

        .port-root a:focus-visible, .port-root button:focus-visible {
          outline: 2px solid var(--cyan); outline-offset: 2px;
        }
      `}</style>

      <ParticleField />
      <div className="grid-bg" />

      <nav className="nav">
        <div className="nav-brand mono">
          <Terminal size={15} color="var(--cyan)" />
          arnav<span style={{ color: "var(--text-muted)" }}>.sys</span>
        </div>
        <div className="nav-links">
          {links.map((l) => (
            <button key={l.id} className="nav-link" onClick={() => scrollTo(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section className="hero section">
        <div className="eyebrow">whoami</div>
        <h1 className="hero-name display">
          {typed}
          <span className="cursor" />
        </h1>
        <p className="hero-role">
          B.Tech CSE (AI/ML) student at SRMIST, building across{" "}
          <b>machine learning research</b>, <b>full-stack systems</b>, and the space where{" "}
          <b>quantitative finance</b> meets reinforcement learning. I like taking things from a
          rough idea to something that actually runs in production.
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary" onClick={() => scrollTo("projects")}>
            View projects <ChevronRight size={14} />
          </button>
          <button className="btn btn-ghost" onClick={() => scrollTo("contact")}>
            Get in touch
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <Reveal>
          <div className="eyebrow">about</div>
          <p className="about-text">
            I'm currently pursuing my <b>B.Tech in Computer Science (AI/ML specialization)</b> at
            SRM Institute of Science and Technology, advised by Dr. Gopinath N. My work spans
            model training and evaluation, distributed backend systems, and researching where
            classical finance techniques meet deep reinforcement learning. Outside of coursework,
            I'm active in SRMIST's tech community, including <b>Aaruush</b>, one of India's
            largest student-run Techno-Management fests.
          </p>
          <div className="facts">
            <div className="fact">
              <div className="fact-label mono">institution</div>
              <div className="fact-value">SRM Institute of Science and Technology</div>
            </div>
            <div className="fact">
              <div className="fact-label mono">focus</div>
              <div className="fact-value">AI/ML, Systems, Quant Research</div>
            </div>
            <div className="fact">
              <div className="fact-label mono">department</div>
              <div className="fact-value">Computational Intelligence</div>
            </div>
            <div className="fact">
              <div className="fact-label mono">github</div>
              <div className="fact-value">github.com/ArnavVasishtSharma</div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <Reveal>
          <div className="eyebrow">skills</div>
          <div className="skills-grid">
            {SKILLS.map((g) => (
              <div key={g.group} className="skill-group">
                <div className="skill-group-title">{g.group}</div>
                <div className="skill-list">
                  {g.items.map((s) => (
                    <span key={s} className="skill-tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <Reveal>
          <div className="eyebrow">experience log</div>
          <div className="timeline">
            {EXPERIENCE.map((e, i) => (
              <div className="tl-entry" key={i}>
                <div className="tl-dot" />
                <div className="tl-time">{e.time}</div>
                <div className="tl-org display">{e.org}</div>
                <div className="tl-role">{e.role}</div>
                <div className="tl-detail">{e.detail}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <Reveal>
          <div className="eyebrow">projects</div>
          <div className="projects-grid">
            {PROJECTS.map((p) => (
              <div className="project-card" key={p.name}>
                <div className="project-top">
                  <div>
                    <div className="project-name">{p.name}</div>
                    <div className="project-tag">{p.tag}</div>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
                <div className="project-desc">{p.desc}</div>
                <div className="project-stack">
                  {p.stack.map((s) => (
                    <span className="stack-chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                {p.href && (
                  <a className="project-link" href={p.href} target="_blank" rel="noreferrer">
                    View repo <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <Reveal>
          <div className="eyebrow">contact</div>
          <div className="contact-panel">
            <div className="contact-line mono">
              <span style={{ color: "var(--cyan)" }}>$</span> connect --with arnav
            </div>
            <p className="about-text" style={{ marginTop: 14 }}>
              Open to SDE and applied ML roles, research collaborations, and interesting systems
              problems. Reach out — happy to talk through any of the projects above in depth.
            </p>
            <div className="contact-links">
              <a
                className="btn btn-primary"
                href="https://github.com/ArnavVasishtSharma"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={14} /> GitHub
              </a>
              <a className="btn btn-ghost" href="mailto:hello@example.com">
                <Mail size={14} /> Email
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="footer">
        <div className="footer-status">
          <span className="pulse-dot" />
          systems nominal
        </div>
        <div className="footer-status">
          <Activity size={13} />
          session uptime {uptime}
        </div>
      </footer>
    </div>
  );
}

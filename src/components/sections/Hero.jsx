import React, { useEffect, useRef, useState, useMemo } from "react";
import { Github, Mail, ArrowDown, Sun, Moon } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";

const ROLES = ["AIML Engineer.", "Software Developer.", "Data Analyst."];

function BlurText({ text, delay = 40, className = "", style }) {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = useMemo(() => text.split(" "), [text]);

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((w, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            filter: inView ? "blur(0px)" : "blur(12px)",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(24px)",
            transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${i * delay}ms`,
          }}
        >
          {w}
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}

// Photo drifts slightly slower than scroll — a lightweight parallax
function useParallax(strength = 0.15) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY;
      el.style.transform = `translateY(${y * strength}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [strength]);
  return ref;
}

function useTypewriterLoop(phrases, { typingSpeed = 70, deletingSpeed = 40, pauseTime = 1400 } = {}) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex % phrases.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pauseTime);
    } else if (deleting && text === "") {
      setDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    } else {
      const next = deleting
        ? current.slice(0, text.length - 1)
        : current.slice(0, text.length + 1);
      timeout = setTimeout(() => setText(next), deleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseTime]);

  return text;
}

export default function Hero() {
  const { isDark, toggleTheme } = useTheme();
  const photoRef = useParallax(0.12);
  const typedRole = useTypewriterLoop(ROLES);
  const leftRef = useRef(null);

  useEffect(() => {
    const el = leftRef.current;
    if (!el) return;

    let rafId = null;

    const handle = () => {
      const rect = el.getBoundingClientRect();
      const fadeDistance = window.innerHeight * 0.6; // distance over which fade/translate happens
      const progress = Math.min(Math.max(-rect.top / fadeDistance, 0), 1);
      const translate = progress * 40; // px to move up
      const opacity = 1 - progress;

      el.style.transform = `translateY(-${translate}px)`;
      el.style.opacity = `${opacity}`;
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handle);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // run once to set initial state
    handle();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [leftRef]);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center px-7 sm:px-12">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="absolute top-6 right-6 sm:top-8 sm:right-10 z-20 flex items-center justify-center w-10 h-10 rounded-full border transition-colors"
        style={{ borderColor: "var(--panel-border)", color: "var(--text)" }}
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </button>

      <div className="max-w-content mx-auto w-full grid grid-cols-1 md:grid-cols-[1.3fr_0.9fr] gap-10 md:gap-16 items-center pt-24">
        {/* Kinetic type — left */}
        <div ref={leftRef}>
          <p
            className="font-mono text-[12px] uppercase tracking-[0.14em] mb-5"
            style={{ color: "var(--hero-accent)" }}
          >

          </p>

          <h1
            className="font-display font-semibold italic tracking-[-0.03em]"
            style={{
              fontSize: "clamp(44px, 7vw, 96px)",
              lineHeight: 0.98,
              color: "var(--text)",
              marginTop: "0.5em",
            }}
          >
            <BlurText text="Hi, I'm" delay={35} className="block" />
            <BlurText text="  Arnav " delay={35} className="block" />
            <BlurText text="   Vasisht" delay={35} className="block" />
            <BlurText text="    Sharma." delay={35} className="block" />
          </h1>

          <div className="mt-8 max-w-[440px]">
            <div
              className="flex items-center justify-center text-[18px] font-bold not-italic w-full text-center"
              style={{ color: "var(--hero-accent)", minHeight: "1.2em", fontStyle: 'normal', fontFamily: 'Arial, sans-serif' }}
            >
              {typedRole}
              <span
                className="inline-block w-[2px] ml-[2px]"
                style={{
                  height: "1.1em",
                  background: "var(--hero-accent)",
                  animation: "blink 1s step-start infinite",
                }}
              />
            </div>
            {/* Bio paragraph removed as requested */}
          </div>

          {/* actions removed */}
        </div>

        {/* Photo — right, drifts on scroll */}
        <div ref={photoRef} className="relative w-full md:mt-2 self-start">
          <div
            className="relative w-full rounded-2xl overflow-hidden border"
            style={{ aspectRatio: "4 / 5", borderColor: "var(--panel-border)", background: "var(--panel)" }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center text-4xl font-semibold"
              style={{ color: "var(--text-muted)", fontFamily: "'JetBrains Mono', monospace" }}
            >
              AS
            </div>
            <img
              src="/profile.jpg"
              alt="Arnav Vasisht Sharma"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="mx-auto mt-16 flex flex-col items-center gap-2 transition-colors"
        style={{ color: "var(--text-muted)" }}
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.1em]">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}

 
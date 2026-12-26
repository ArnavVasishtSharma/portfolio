import {
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

// Two strands of particles spiral down around the timeline's vertical
// line — a continuous helix animation, independent of scroll, that
// wraps around the line rather than sitting flat beside it.
function TimelineParticles({ height }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !height) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const width = 56;
    const centerX = width / 2;
    const amplitude = 15;
    const wavelength = 130; // px of vertical travel per full wave
    const particleCount = Math.max(24, Math.floor(height / 42));

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const strandA = Array.from({ length: particleCount }).map((_, i) => ({
      y: (i / particleCount) * height,
      speed: 0.35 + Math.random() * 0.25,
      size: 1.6 + Math.random() * 1.4,
      phaseOffset: 0,
    }));
    const strandB = Array.from({ length: particleCount }).map((_, i) => ({
      y: (i / particleCount) * height,
      speed: 0.3 + Math.random() * 0.25,
      size: 1.3 + Math.random() * 1.2,
      phaseOffset: Math.PI, // opposite side of the line — creates the helix wrap
    }));

    let animationId;

    function draw() {
      ctx.clearRect(0, 0, width, height);

      const render = (strand, color) => {
        strand.forEach((p) => {
          if (!reduceMotion) {
            p.y += p.speed;
            if (p.y > height) p.y = 0;
          }
          const angle = (p.y / wavelength) * Math.PI * 2 + p.phaseOffset;
          const x = centerX + Math.sin(angle) * amplitude;
          const depth = (Math.cos(angle) + 1) / 2; // 0 = behind the line, 1 = in front
          const opacity = 0.15 + depth * 0.55;
          const size = p.size * (0.6 + depth * 0.6);

          ctx.beginPath();
          ctx.fillStyle = color(opacity);
          ctx.arc(x, p.y, size, 0, Math.PI * 2);
          ctx.fill();
        });
      };

      render(strandA, (o) => `rgba(94,234,212,${o})`); // cyan strand
      render(strandB, (o) => `rgba(242,169,59,${o})`); // amber strand

      animationId = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(animationId);
  }, [height]);

  if (!height) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 pointer-events-none"
      style={{ left: "calc(2rem - 28px)", zIndex: 5 }}
    />
  );
}

export const Timeline = ({ data, hideHeading = false }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="w-full font-sans md:px-10" ref={containerRef} style={{ background: "var(--bg)" }}>
      <div className={`max-w-7xl mx-auto px-4 md:px-8 lg:px-10 ${hideHeading ? "py-6" : "py-20"}`}>
        {!hideHeading && (
          <h2
            className="text-lg md:text-4xl mb-4 max-w-4xl font-display font-semibold italic"
            style={{ color: "var(--text)" }}
          >
            Experience log
          </h2>
        )}
        <p className="text-sm md:text-base max-w-sm" style={{ color: "var(--text-muted)" }}>
          A timeline of where I&apos;ve worked and what I built along the way.
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <div key={index} className="flex justify-start pt-10 md:pt-40 md:gap-10">
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div
                className="h-10 absolute left-3 md:left-3 w-10 rounded-full flex items-center justify-center"
                style={{ background: "var(--bg)" }}
              >
                <div
                  className="h-4 w-4 rounded-full border p-2"
                  style={{ background: "var(--panel)", borderColor: "var(--panel-border)" }}
                />
              </div>
              <h3
                className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold font-display"
                style={{ color: "var(--text-muted)" }}
              >
                {item.title}
              </h3>
            </div>

            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <h3
                className="md:hidden block text-2xl mb-4 text-left font-bold font-display"
                style={{ color: "var(--text-muted)" }}
              >
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}
        <div
          style={{ height: height + "px" }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <div
            className="absolute inset-0 w-[2px]"
            style={{
              background:
                "linear-gradient(to bottom, transparent, var(--panel-border) 10%, transparent 99%)",
            }}
          />
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
              background: "linear-gradient(to top, var(--cyan), var(--amber), transparent)",
            }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full"
          />
        </div>

        <TimelineParticles height={height} />
      </div>
    </div>
  );
};
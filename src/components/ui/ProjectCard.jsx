import React from "react";
import { ArrowRight } from "lucide-react";

const GRADIENTS = [
  "linear-gradient(135deg, rgba(94,234,212,0.18), rgba(94,234,212,0.02))",
  "linear-gradient(135deg, rgba(242,169,59,0.18), rgba(242,169,59,0.02))",
  "linear-gradient(135deg, rgba(94,234,212,0.14), rgba(242,169,59,0.08))",
];

function StatusBadge({ status }) {
  const isShipped = status === "shipped";
  const color = isShipped ? "var(--cyan)" : "var(--amber)";
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] uppercase tracking-wide"
      style={{
        color,
        borderColor: isShipped ? "rgba(94,234,212,0.35)" : "rgba(242,169,59,0.35)",
        background: isShipped ? "rgba(94,234,212,0.08)" : "rgba(242,169,59,0.08)",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
      {status}
    </span>
  );
}

export function ProjectCard({ project, index = 0, imgSrc }) {
  const { name, tag, desc, stack, href, status } = project;
  const gradient = GRADIENTS[index % GRADIENTS.length];

  return (
    <div
      className="group relative flex cursor-default flex-col overflow-hidden rounded-2xl border transition-all duration-500 ease-out hover:-translate-y-2"
      style={{
        borderColor: "var(--panel-border)",
        background: "var(--panel)",
        boxShadow: "0 0 0 rgba(0,0,0,0)",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 20px 40px -20px rgba(94,234,212,0.15)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 0 rgba(0,0,0,0)")}
    >
      {/* Visual header — swap for a real screenshot via imgSrc when you have one */}
      <div className="aspect-video overflow-hidden relative">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div
            className="h-full w-full flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-110"
            style={{ background: gradient }}
          >
            <span
              className="text-5xl font-bold tracking-tight opacity-20"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--text)" }}
            >
              {name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </span>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <StatusBadge status={status} />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3
          className="text-lg font-semibold transition-colors duration-300"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--text)" }}
        >
          {name}
        </h3>
        <p
          className="mt-1 text-[11px] uppercase tracking-wide"
          style={{ fontFamily: "'JetBrains Mono', monospace", color: "var(--text-muted)" }}
        >
          {tag}
        </p>
        <p className="mt-3 flex-1 text-[13.5px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {desc}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((s) => (
            <span
              key={s}
              className="rounded px-2 py-1 text-[10.5px]"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                border: "1px solid var(--panel-border)",
                color: "var(--text-muted)",
              }}
            >
              {s}
            </span>
          ))}
        </div>

        {href && (
          
            <a>
                href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium transition-all duration-300 hover:underline"
            style={{ color: "var(--cyan)", fontFamily: "'JetBrains Mono', monospace" }}

            View repo
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
          </a>
        )}
      </div>
    </div>
  );
}
"use client";

import avatarUrl from "@/assest/image/jpg/avatar.jpg";
import type { LensMode } from "@/components/three/OpticalLensScene";
import { ROUTES } from "@/constants";
import { LIST_PROJECTS } from "@/data";
import { useScrollCraft } from "@/lib/useScrollCraft";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import "./styles.css";

const OpticalLensScene = dynamic(
  () => import("@/components/three/OpticalLensScene"),
  {
    ssr: false,
    loading: () => (
      <div className="optical-loading" aria-hidden="true">
        <div className="optical-loading__ring" />
      </div>
    ),
  },
);

const FEATURED_PROJECTS = LIST_PROJECTS.filter((p) => p.featured).slice(0, 3);

const LENS_MODES: {
  id: LensMode;
  fStop: string;
  label: string;
  accent: string;
  headline: string;
  caption: string;
}[] = [
  {
    id: "ai",
    fStop: "f/1.4",
    label: "AI Systems",
    accent: "#38bdf8",
    headline: "Wide-open LLM & Agent Pipelines",
    caption:
      "LangGraph retrieval, SharePoint enterprise wikis, and solo AI products like luyenviet.io.",
  },
  {
    id: "fullstack",
    fStop: "f/4.0",
    label: "Full-Stack",
    accent: "#34d399",
    headline: "Balanced Architecture at Scale",
    caption:
      "Next.js, React, Node.js, PostgreSQL & Redis powering 20,000+ active users reliably.",
  },
  {
    id: "creative",
    fStop: "f/8.0",
    label: "Creative Craft",
    accent: "#f59e0b",
    headline: "Razor-Sharp Visual Storytelling",
    caption:
      "Photography, video editing, and technical storytelling on YouTube @KhungLongAnCo.",
  },
];

export const Intro: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [lensMode, setLensMode] = useState<LensMode>("ai");
  useScrollCraft(rootRef, []);

  const currentLens =
    LENS_MODES.find((m) => m.id === lensMode) || LENS_MODES[0];

  return (
    <div ref={rootRef} className="home-root">
      {/* Interactive 3D Optical Hero */}
      <section className="home-hero sc-wrap">
        <div className="home-hero__grid">
          <div className="home-hero__copy">
            <div
              className="home-status reveal-up"
              style={{ ["--delay" as string]: "60ms" }}
            >
              <span
                className="home-status__dot"
                style={{ backgroundColor: currentLens.accent }}
                aria-hidden="true"
              />
              <span>Senior Full-Stack &amp; AI Engineer · Hanoi</span>
            </div>

            <h1
              className="sc-display home-hero__title reveal-up"
              style={{ ["--delay" as string]: "140ms" }}
            >
              I&apos;m <span className="home-hero__accent">Luan</span> (Levi),
              <br />
              Web &amp; AI Builder.
            </h1>

            <p
              className="home-hero__lede reveal-up"
              style={{ ["--delay" as string]: "220ms" }}
            >
              Over 6 years crafting production full-stack software and applied
              AI systems since 2019. Engineering enterprise platforms at FPT
              Software AI Center and independent products like Luyện Viết Cùng AI.
            </p>

            {/* Interactive 3D Aperture Mode Dial */}
            <div
              className="home-lens-dial reveal-up"
              style={{ ["--delay" as string]: "280ms" }}
              role="tablist"
              aria-label="Optical lens focus mode"
            >
              {LENS_MODES.map((item) => {
                const active = item.id === lensMode;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setLensMode(item.id)}
                    className={`home-lens-btn ${active ? "is-active" : ""}`}
                    style={
                      active
                        ? ({ ["--lens-accent" as string]: item.accent } as React.CSSProperties)
                        : undefined
                    }
                  >
                    <span className="home-lens-btn__fstop">{item.fStop}</span>
                    <span className="home-lens-btn__label">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              className="home-hero__actions reveal-up"
              style={{ ["--delay" as string]: "340ms" }}
            >
              <Link href={ROUTES.ABOUT} className="cta-primary">
                <span>Explore Interactive Story</span>
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>

              <a
                href="https://luyenviet.io"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-secondary"
              >
                <span>Luyện Viết Cùng AI ↗</span>
              </a>

              <a
                href="https://www.youtube.com/@KhungLongAnCo2000"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-secondary"
              >
                <span>YouTube</span>
              </a>
            </div>
          </div>

          {/* Right Stage: Live Three.js 3D Mechanical Aperture Lens + Portrait Chip */}
          <div
            className="home-hero__stage reveal-scale"
            style={{ ["--delay" as string]: "180ms" }}
          >
            <div className="home-3d-shell surface-panel-elevated">
              <div className="home-3d-hud-top">
                <span className="home-3d-hud-tag">
                  OPTICAL CORE · {currentLens.fStop}
                </span>
                <span
                  className="home-3d-hud-mode"
                  style={{ color: currentLens.accent }}
                >
                  {currentLens.label.toUpperCase()}
                </span>
              </div>

              <div className="home-3d-canvas-wrap">
                <OpticalLensScene mode={lensMode} />
              </div>

              <div className="home-3d-hud-bottom">
                <div className="home-3d-portrait-chip">
                  <Image
                    src={avatarUrl}
                    alt="Nguyen Van Luan portrait"
                    width={44}
                    height={44}
                    priority
                    className="home-3d-portrait-thumb"
                  />
                  <div>
                    <p className="home-3d-focus-title">{currentLens.headline}</p>
                    <p className="home-3d-focus-sub">{currentLens.caption}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Recent Work Strip */}
      <section className="home-selected sc-wrap" data-sc-in data-sc-stagger="60">
        <div className="home-selected__head">
          <div>
            <p className="sc-label">Selected Work</p>
            <h2 className="sc-display sc-display--md mt-2">
              Recent AI &amp; full-stack launches
            </h2>
          </div>
          <Link href={ROUTES.PROJECT} className="home-text-link">
            <span>All {LIST_PROJECTS.length} projects</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="home-selected__grid">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="home-work-item surface-panel"
              data-sc-spotlight
            >
              <div className="home-work-item__top">
                <span className="home-work-item__time">{project.time}</span>
                <span className="home-work-item__cat">{project.category}</span>
              </div>
              <h3 className="home-work-item__title">{project.name}</h3>
              <p className="home-work-item__desc">{project.business}</p>
              <div className="home-work-item__footer">
                <span className="home-work-item__role">{project.role}</span>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-work-item__visit"
                  >
                    Visit ↗
                  </a>
                ) : (
                  <Link href={ROUTES.PROJECT} className="home-work-item__visit">
                    Details →
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

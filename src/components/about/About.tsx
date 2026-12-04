"use client";

import avatarUrl from "@/assest/image/jpg/avatar.jpg";
import type { CoreRenderMode } from "@/components/three/NeuralCoreScene";
import { ROUTES } from "@/constants";
import { EXPERIENCES, PERSONAL_INFOS, VERIFIED_STATS } from "@/data";
import { useScrollCraft } from "@/lib/useScrollCraft";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Skills } from "./_components/Skills";
import "./styles.css";

const NeuralCoreScene = dynamic(
  () => import("@/components/three/NeuralCoreScene"),
  { ssr: false },
);

const CHAPTERS = [
  { id: "about-opening", label: "Intro", year: "Hanoi" },
  { id: "about-dossier", label: "Dossier", year: "Specs" },
  { id: "about-craft", label: "3D Core", year: "Peak" },
  { id: "about-stack", label: "Stack", year: "24+ Tech" },
  { id: "about-timeline", label: "Career", year: "2019-26" },
  { id: "about-close", label: "Brief", year: "Next" },
];

const BRIEF_SCOPES = [
  "AI Agent / RAG Pipeline",
  "Full-Stack Web Product",
  "Next.js Front-End Architecture",
  "Technical Advisory",
];

const RENDER_MODES: { id: CoreRenderMode; label: string }[] = [
  { id: "studio", label: "Studio Rim" },
  { id: "wireframe", label: "Blueprint Wire" },
  { id: "obsidian", label: "Obsidian" },
];

export const About = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const peakActRef = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState<string>("about-opening");
  const [coreMode, setCoreMode] = useState<CoreRenderMode>("studio");
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    "AI Agent / RAG Pipeline",
  ]);
  const [hanoiTime, setHanoiTime] = useState<string>("--:--");

  const scApiRef = useScrollCraft(rootRef, []);

  const handleLayoutChange = useCallback(() => {
    scApiRef.current?.layout();
  }, [scApiRef]);

  // Live Hanoi local clock (GMT+7)
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Ho_Chi_Minh",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setHanoiTime(formatted);
      } catch {
        setHanoiTime("GMT+7");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  // Chapter rail observer
  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean,
    ) as HTMLElement[];
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope],
    );
  };

  const contactHref =
    selectedScopes.length > 0
      ? `${ROUTES.CONTACT}?scope=${encodeURIComponent(selectedScopes.join(", "))}`
      : ROUTES.CONTACT;

  return (
    <div ref={rootRef} className="about-sc-root">
      {/* ScrollCraft top hairline progress bar */}
      <div data-sc-progress aria-hidden="true" />

      {/* Bespoke Signature Move: Right-Edge Chapter Depth Rail (wide viewports) */}
      <aside className="about-depth-rail" aria-label="Chapter navigation">
        {CHAPTERS.map((chapter) => {
          const isActive = activeChapter === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpTo(chapter.id)}
              className={`about-depth-rail__item ${isActive ? "is-active" : ""}`}
              aria-current={isActive ? "location" : undefined}
            >
              <span className="about-depth-rail__text">
                <span className="about-depth-rail__label">{chapter.label}</span>
                <span className="about-depth-rail__year">{chapter.year}</span>
              </span>
              <span className="about-depth-rail__tick" aria-hidden="true" />
            </button>
          );
        })}
      </aside>

      {/* =====================================================================
          ACT 1: DIMENSIONAL HERO WITH BEHIND-SUBJECT MONUMENTAL TYPE
         ===================================================================== */}
      <section
        id="about-opening"
        className="about-dark-stage about-hero-act"
        data-sc-act="pin"
        data-sc-span="2.0"
      >
        <div data-sc-stage className="about-hero-stage">
          {/* Plane 1 (Far): Architectural concrete & misty lake gallery from Google Flow */}
          <div className="about-hero-bg" data-sc-parallax="-0.9">
            <Image
              src="/images/about-hero-studio.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Plane 2 (Monumental Behind-Subject Watermark Typography) */}
          <div
            className="about-hero-monument"
            data-sc-parallax="-0.35"
            aria-hidden="true"
          >
            <span>LEVI</span>
            <span>2026</span>
          </div>

          {/* Directional scrims protecting copy legibility */}
          <div className="sc-scrim sc-scrim--lead" aria-hidden="true" />
          <div className="about-hero-scrim-col" aria-hidden="true" />

          {/* Foreground + Midground Composition */}
          <div className="about-hero-grid sc-wrap">
            {/* Plane 4 (Foreground Copy): Greet cue at p=0, exits cleanly before unpin */}
            <div
              className="about-hero-copy"
              data-sc-cue="0 0.92 0 0.28"
              data-sc-rise="0.6"
            >
              <div
                className="about-availability reveal-up"
                style={{ ["--delay" as string]: "60ms" }}
              >
                <span className="about-availability__dot" aria-hidden="true" />
                <span>Hanoi {hanoiTime} GMT+7 · Available for freelance</span>
              </div>

              <h1
                className="sc-display sc-display--xl about-hero-title reveal-up"
                style={{ ["--delay" as string]: "140ms" }}
              >
                Nguyen Van Luan
                <span className="about-hero-alias"> (Levi)</span>
              </h1>

              <p
                className="about-hero-lede reveal-up"
                style={{ ["--delay" as string]: "220ms" }}
              >
                Senior Full-Stack &amp; AI Engineer. Six years engineering
                high-craft interfaces, scalable web platforms, and production
                LLM agents that hold up beyond the demo.
              </p>

              <div
                className="about-hero-actions reveal-up"
                style={{ ["--delay" as string]: "300ms" }}
              >
                <a
                  href="/pdf/Nguyen-Van-Luan-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Nguyen-Van-Luan-2026.pdf"
                  className="cta-primary"
                >
                  <span>Download CV 2026</span>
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
                    <path d="M12 3v12m0 0-4-4m4 4 4-4" />
                    <path d="M4 19h16" />
                  </svg>
                </a>

                <Link
                  href={ROUTES.PROJECT}
                  className="cta-secondary about-dark-secondary"
                >
                  <span>View 15+ Projects</span>
                </Link>
              </div>
            </div>

            {/* Plane 3 (Midground Subject): Monochrome Portrait gliding over the monumental type */}
            <div className="about-hero-portrait-wrap" data-sc-parallax="0.55">
              <div
                className="about-hero-portrait-frame reveal-clip"
                style={{ ["--delay" as string]: "160ms" }}
                data-sc-tilt="5"
              >
                <Image
                  src={avatarUrl}
                  alt="Nguyen Van Luan holding a Canon camera by West Lake in Hanoi"
                  priority
                  sizes="(max-width: 900px) 80vw, 370px"
                  className="about-hero-portrait-img"
                />
                <div className="about-hero-portrait-caption">
                  <span>HANOI · 21.0285° N</span>
                  <span>FULL-STACK / AI</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-hero-floor" aria-hidden="true" />
        </div>
      </section>

      {/* =====================================================================
          ACT 2: DOSSIER & VERIFIED PROOF (flow + staggered reveal + entry counters)
         ===================================================================== */}
      <section id="about-dossier" className="about-dossier-section">
        <div className="sc-wrap">
          <div className="about-dossier-grid" data-sc-in data-sc-stagger="60">
            <div className="about-dossier-main">
              <p className="sc-label">Personal Dossier</p>
              <h2 className="sc-display sc-display--md mt-2">
                Engineering with product judgment, from first pixel to deployed
                agent.
              </h2>
              <p className="sc-body mt-5">
                Since 2019, I have worked across startup product teams, global
                client engagements, and FPT Software&apos;s AI Center. Whether
                leading a front-end platform serving 20,000+ active users or
                wiring a LangGraph workflow over enterprise SharePoint data, I
                care about software that stays fast, legible, and genuinely
                useful.
              </p>

              <dl className="about-spec-list">
                {PERSONAL_INFOS.map((item) => (
                  <div key={item.label} className="about-spec-row">
                    <dt className="about-spec-label">{item.label}</dt>
                    <dd className="about-spec-value">
                      {item.href ? (
                        <a
                          href={item.href}
                          target={
                            item.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            item.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="about-spec-link"
                        >
                          {item.value}
                        </a>
                      ) : item.accent ? (
                        <span className="about-spec-available">
                          <span
                            className="about-spec-available__dot"
                            aria-hidden="true"
                          />
                          {item.value}
                        </span>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="about-stats-column">
              {VERIFIED_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="about-stat-row surface-panel"
                  data-sc-spotlight
                >
                  <div className="about-stat-number sc-nums">
                    <span
                      data-sc-count={`0 ${stat.target}`}
                      data-sc-count-ms="1350"
                    >
                      {stat.target}
                    </span>
                    <span className="about-stat-suffix">{stat.suffix}</span>
                  </div>
                  <div className="about-stat-meta">
                    <h3 className="about-stat-label">{stat.label}</h3>
                    <p className="about-stat-detail">{stat.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 3 (THE 3D PEAK): SCROLL-DRIVEN THREE.JS ARCHITECTURE SCULPTURE
          UI Planes -> 3x3x3 Distributed Lattice -> Icosahedral AI Gyro Core
         ===================================================================== */}
      <section
        id="about-craft"
        ref={peakActRef}
        className="about-dark-stage about-peak-act"
        data-sc-act="pin"
        data-sc-span="3.2"
      >
        <div data-sc-stage className="about-peak-stage">
          {/* Base architectural ground */}
          <div className="about-peak-ground" aria-hidden="true" />

          {/* Subtle Flow studio still life atmosphere behind the 3D WebGL stage */}
          <figure
            className="about-peak-media"
            data-sc-reveal="up"
            data-sc-reveal-at="0 0.24"
          >
            <Image
              src="/images/about-craft-desk.webp"
              alt=""
              fill
              sizes="100vw"
              className="about-peak-img"
            />
          </figure>

          {/* Directional scrim so left statements + right 3D sculpture both pop */}
          <div className="about-peak-scrim" aria-hidden="true" />

          {/* Real Three.js Scroll-Morphing 3D Architecture Sculpture */}
          <NeuralCoreScene actRef={peakActRef} renderMode={coreMode} />

          {/* Three Overlapping Narrative Statements */}
          <div className="about-peak-copy-layer sc-wrap">
            <div className="about-peak-cue" data-sc-cue="0 0.36 0 0.30">
              <p className="sc-label about-peak-kicker">
                01 / Interface Craft
              </p>
              <h2 className="sc-display sc-display--lg">
                Interfaces built to feel immediate under the hand.
              </h2>
              <p className="about-peak-sub">
                Layered typography, GPU-composited motion, and disciplined React
                and Next.js architecture engineered for zero perceived lag.
              </p>
            </div>

            <div className="about-peak-cue" data-sc-cue="0.30 0.68 0.28 0.28">
              <p className="sc-label about-peak-kicker">
                02 / Distributed Systems
              </p>
              <h2 className="sc-display sc-display--lg">
                Hardened by 20,000+ active users and global teams.
              </h2>
              <p className="about-peak-sub">
                Front-end leadership at VMO-Group, realtime Socket.IO streams,
                OAuth2, and full-stack Node, PostgreSQL, and Redis backends.
              </p>
            </div>

            <div className="about-peak-cue" data-sc-cue="0.62 0.98 0.28 0.22">
              <p className="sc-label about-peak-kicker">03 / Production AI</p>
              <h2 className="sc-display sc-display--lg">
                Autonomous LLM agents built to survive enterprise reality.
              </h2>
              <p className="about-peak-sub">
                LangChain, LangGraph, SharePoint retrieval wikis, automated test
                generation, and independent AI products like luyenviet.io.
              </p>
            </div>
          </div>

          {/* Interactive 3D Render Mode Switcher HUD */}
          <div
            className="about-peak-hud"
            role="group"
            aria-label="3D architecture shader mode"
          >
            <span className="about-peak-hud__label">3D VIEW</span>
            {RENDER_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setCoreMode(m.id)}
                className={`about-peak-hud__btn ${coreMode === m.id ? "is-active" : ""}`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 4: TECHNICAL STACK & OPTIONAL MINDMAP
         ===================================================================== */}
      <section id="about-stack" className="about-stack-section">
        <div className="sc-wrap" data-sc-in>
          <Skills onLayoutChange={handleLayoutChange} />
        </div>
      </section>

      {/* =====================================================================
          ACT 5: HORIZONTAL CAREER TIMELINE RAIL (data-sc-act="pan")
         ===================================================================== */}
      <section
        id="about-timeline"
        className="about-pan-act"
        data-sc-act="pan"
        data-sc-span="3.4"
      >
        <div data-sc-stage className="about-pan-stage">
          <div className="about-pan-rail" data-sc-pan="0.06">
            <div className="about-pan-lead">
              <p className="sc-label">Career Timeline</p>
              <h2 className="sc-display sc-display--lg mt-3">
                Six years across three engineering chapters.
              </h2>
              <p className="sc-body mt-4">
                Each role pushed closer to complete ownership: starting in
                full-stack ad-tech, leading front-end teams on global
                marketplaces, and now shipping AI systems at FPT Software.
              </p>
            </div>

            {EXPERIENCES.map((exp, idx) => (
              <article
                key={exp.id}
                className="about-pan-card surface-panel-elevated"
                style={{ ["--card-i" as string]: idx }}
                data-sc-spotlight
              >
                <span className="about-pan-card__ghost-year" aria-hidden="true">
                  {exp.yearTag.slice(0, 4)}
                </span>

                <div className="about-pan-card__head">
                  <span className="about-pan-card__period">{exp.period}</span>
                  <span className="about-pan-card__loc">{exp.location}</span>
                </div>

                <h3 className="about-pan-card__company">{exp.company}</h3>
                <p className="about-pan-card__role">{exp.role}</p>

                <p className="about-pan-card__overview">{exp.overview}</p>

                <ul className="about-pan-card__list">
                  {exp.highlights.map((hl) => (
                    <li key={hl}>{hl}</li>
                  ))}
                </ul>

                <div className="about-pan-card__stack">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="about-pan-tech">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            <div className="about-pan-end surface-panel">
              <p className="sc-label">Documented Output</p>
              <h3 className="sc-display sc-display--md mt-3">
                15+ shipped case studies &amp; counting.
              </h3>
              <p className="sc-body mt-3">
                Inspect responsibilities, team scales, and live deployments
                across enterprise AI and independent products.
              </p>
              <div className="mt-6">
                <Link href={ROUTES.PROJECT} className="cta-primary">
                  <span>Open Project Archive</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Live Horizontal Rail Progress Track driven by --sc-p */}
          <div className="about-pan-progress" aria-hidden="true">
            <div className="about-pan-progress__fill" />
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 6: INTERACTIVE BRIEF BUILDER & GROUNDED CLOSE
          Selected scope carries straight into /contact?scope=...
         ===================================================================== */}
      <section id="about-close" className="about-close-section">
        <div className="sc-wrap">
          <div
            className="about-close-plate surface-panel-elevated"
            data-sc-spotlight
            data-sc-in
          >
            <div className="about-close-plate__content">
              <p className="sc-label">Next Step · Configure Your Brief</p>
              <h2 className="sc-display sc-display--lg mt-3">
                Have a product or AI workflow worth building right?
              </h2>
              <p className="sc-body mt-4">
                Select what you need below and carry your brief directly into
                our conversation.
              </p>

              <div
                className="about-brief-pills"
                role="group"
                aria-label="Select project focus"
              >
                {BRIEF_SCOPES.map((scope) => {
                  const active = selectedScopes.includes(scope);
                  return (
                    <button
                      key={scope}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleScope(scope)}
                      className={`about-brief-pill ${active ? "is-active" : ""}`}
                    >
                      <span className="about-brief-pill__check" aria-hidden="true">
                        {active ? "✓" : "+"}
                      </span>
                      <span>{scope}</span>
                    </button>
                  );
                })}
              </div>

              <div className="about-close-actions">
                <Link
                  href={contactHref}
                  className="cta-primary"
                  data-sc-magnet="0.24"
                >
                  <span>
                    Start a Conversation
                    {selectedScopes.length > 0
                      ? ` (${selectedScopes.length})`
                      : ""}
                  </span>
                </Link>

                <a
                  href="/pdf/Nguyen-Van-Luan-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-secondary"
                >
                  <span>Read Full Resume (PDF)</span>
                </a>

                <a
                  href="https://luyenviet.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-secondary"
                >
                  <span>Try Luyện Viết Cùng AI ↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

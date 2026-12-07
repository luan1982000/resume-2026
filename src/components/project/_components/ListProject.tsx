"use client";

import { LIST_PROJECTS, ProjectCategory, ProjectItem } from "@/data";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ModalDetail } from "./ModalDetail";
import "./list-project.css";

const CATEGORY_META: {
  id: ProjectCategory;
  label: string;
  accent: string;
  sub: string;
}[] = [
  { id: "All", label: "All Work", accent: "#34d399", sub: "2019 to 2026" },
  { id: "AI & LLM", label: "AI & LLM", accent: "#38bdf8", sub: "Agents & RAG" },
  { id: "Full-Stack", label: "Full-Stack", accent: "#34d399", sub: "End-to-End" },
  { id: "Front-End", label: "Front-End", accent: "#fbbf24", sub: "UI Systems" },
];

const FEATURED_PROJECTS = LIST_PROJECTS.filter((p) => p.featured);

function getCategoryAccent(category: ProjectItem["category"]): string {
  if (category === "AI & LLM") return "#38bdf8";
  if (category === "Full-Stack") return "#34d399";
  return "#fbbf24";
}

function extractYear(time: string): string {
  const match = time.match(/20\d{2}/);
  return match ? match[0] : "2026";
}

/** Architectural minimalist SVG schematics unique per featured project */
const ProjectSchematic = ({
  id,
  accent,
}: {
  id: string;
  accent: string;
}) => {
  if (id === "pas-brain-ai") {
    return (
      <svg viewBox="0 0 360 120" fill="none" className="proj-schematic" aria-hidden="true">
        <line x1="24" y1="60" x2="336" y2="60" stroke="currentColor" strokeOpacity="0.1" />
        <path d="M52 60 H132 L164 32 H242 L274 60 H314" stroke={accent} strokeWidth="1.6" />
        <path d="M132 60 L164 88 H242 L274 60" stroke={accent} strokeOpacity="0.45" strokeWidth="1.3" />
        <circle cx="52" cy="60" r="5" fill={accent} />
        <circle cx="164" cy="32" r="4" fill="#f2f4f7" />
        <circle cx="242" cy="32" r="4" fill="#f2f4f7" />
        <circle cx="164" cy="88" r="3.5" fill={accent} />
        <circle cx="242" cy="88" r="3.5" fill={accent} />
        <circle cx="314" cy="60" r="6" stroke={accent} strokeWidth="1.6" />
        <text x="38" y="44" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="monospace">SHAREPOINT</text>
        <text x="172" y="22" fill={accent} fontSize="9" fontFamily="monospace">LANGGRAPH</text>
        <text x="284" y="44" fill="currentColor" fillOpacity="0.7" fontSize="9" fontFamily="monospace">WIKI AI</text>
      </svg>
    );
  }
  if (id === "luyen-viet-with-ai") {
    return (
      <svg viewBox="0 0 360 120" fill="none" className="proj-schematic" aria-hidden="true">
        <rect x="40" y="24" width="128" height="72" rx="8" stroke="currentColor" strokeOpacity="0.18" />
        <line x1="56" y1="44" x2="144" y2="44" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
        <line x1="56" y1="58" x2="128" y2="58" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2" />
        <line x1="56" y1="72" x2="136" y2="72" stroke={accent} strokeWidth="2" />
        <path d="M168 60 H218" stroke={accent} strokeWidth="1.6" strokeDasharray="4 4" />
        <circle cx="268" cy="60" r="30" stroke={accent} strokeWidth="1.5" strokeOpacity="0.6" />
        <circle cx="268" cy="60" r="16" stroke={accent} strokeWidth="1.5" />
        <circle cx="268" cy="60" r="4" fill={accent} />
        <text x="234" y="106" fill={accent} fontSize="9" fontFamily="monospace">LUYENVIET.IO</text>
      </svg>
    );
  }
  if (id === "code-vista") {
    return (
      <svg viewBox="0 0 360 120" fill="none" className="proj-schematic" aria-hidden="true">
        <path d="M74 38 L46 60 L74 82" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M120 38 L148 60 L120 82" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="104" y1="34" x2="90" y2="86" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.6" />
        <rect x="184" y="28" width="136" height="64" rx="8" stroke={accent} strokeOpacity="0.45" />
        <line x1="200" y1="48" x2="294" y2="48" stroke={accent} strokeWidth="1.8" />
        <line x1="200" y1="62" x2="268" y2="62" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.8" />
        <line x1="200" y1="76" x2="282" y2="76" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 120" fill="none" className="proj-schematic" aria-hidden="true">
      <rect x="38" y="34" width="68" height="52" rx="6" stroke="currentColor" strokeOpacity="0.22" />
      <rect x="146" y="24" width="68" height="72" rx="6" stroke={accent} strokeWidth="1.6" />
      <rect x="254" y="34" width="68" height="52" rx="6" stroke="currentColor" strokeOpacity="0.22" />
      <line x1="106" y1="60" x2="146" y2="60" stroke={accent} strokeWidth="1.5" />
      <line x1="214" y1="60" x2="254" y2="60" stroke={accent} strokeWidth="1.5" />
      <circle cx="180" cy="60" r="6" fill={accent} />
      <text x="158" y="108" fill={accent} fontSize="9" fontFamily="monospace">JIRA SYNC</text>
    </svg>
  );
};

interface ListProjectProps {
  onFilterChange?: () => void;
}

export const ListProject = ({ onFilterChange }: ListProjectProps) => {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Sliding filter pill measurement
  const filterBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillPos, setPillPos] = useState({ left: 0, width: 0, ready: false });

  const filteredProjects =
    selectedCategory === "All"
      ? LIST_PROJECTS
      : LIST_PROJECTS.filter((p) => p.category === selectedCategory);

  const activeFilterIdx = Math.max(
    0,
    CATEGORY_META.findIndex((c) => c.id === selectedCategory),
  );
  const activeAccent = CATEGORY_META[activeFilterIdx]?.accent || "#34d399";

  const selectedIndex = selectedId
    ? filteredProjects.findIndex((p) => p.id === selectedId)
    : -1;
  const projectSelected =
    selectedIndex >= 0
      ? filteredProjects[selectedIndex]
      : selectedId
        ? LIST_PROJECTS.find((p) => p.id === selectedId) || null
        : null;

  const measurePill = useCallback(() => {
    const el = filterBtnRefs.current[activeFilterIdx];
    if (!el) return;
    setPillPos({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
  }, [activeFilterIdx]);

  useLayoutEffect(() => {
    measurePill();
  }, [measurePill]);

  useEffect(() => {
    window.addEventListener("resize", measurePill, { passive: true });
    return () => window.removeEventListener("resize", measurePill);
  }, [measurePill]);

  const handleCategoryClick = (cat: ProjectCategory) => {
    setSelectedCategory(cat);
    window.setTimeout(() => onFilterChange?.(), 60);
  };

  const handleStepModal = useCallback(
    (delta: number) => {
      if (!selectedId) return;
      const list = selectedIndex >= 0 ? filteredProjects : LIST_PROJECTS;
      const curr = list.findIndex((p) => p.id === selectedId);
      if (curr < 0) return;
      const next = (curr + delta + list.length) % list.length;
      setSelectedId(list[next].id);
    },
    [selectedId, selectedIndex, filteredProjects],
  );

  return (
    <div className="projects-studio">
      {/* =====================================================================
          SECTION 1: ASYMMETRIC STUDIO HEADER + CLICKABLE DOMAIN MONOLITHS
         ===================================================================== */}
      <header className="proj-hero">
        <div>
          <p
            className="sc-label proj-hero__eyebrow reveal-up"
            style={{ ["--delay" as string]: "40ms" }}
          >
            Engineering Portfolio · 2019 to 2026
          </p>
          <h1
            className="sc-display sc-display--lg proj-hero__title reveal-up"
            style={{ ["--delay" as string]: "110ms" }}
          >
            Shipped <span className="text-primary">Systems</span> &amp; AI
            Products.
          </h1>
          <p
            className="sc-body proj-hero__sub reveal-up"
            style={{ ["--delay" as string]: "180ms" }}
          >
            {LIST_PROJECTS.length} documented engagements across enterprise AI platforms, solo SaaS
            launches, and high-traffic global marketplaces.
          </p>
        </div>

        <div
          className="proj-domain-strip reveal-up"
          style={{ ["--delay" as string]: "220ms" }}
        >
          {CATEGORY_META.slice(1).map((cat) => {
            const count = LIST_PROJECTS.filter(
              (p) => p.category === cat.id,
            ).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(active ? "All" : cat.id)}
                className={`proj-domain-card surface-panel ${active ? "is-active" : ""}`}
                style={
                  { ["--dom-accent" as string]: cat.accent } as React.CSSProperties
                }
              >
                <div className="proj-domain-card__top">
                  <span
                    className="proj-domain-card__dot"
                    style={{ backgroundColor: cat.accent }}
                    aria-hidden="true"
                  />
                  <span className="proj-domain-card__num sc-nums">
                    {String(count).padStart(2, "0")}
                  </span>
                </div>
                <span className="proj-domain-card__name">{cat.label}</span>
                <span className="proj-domain-card__sub">{cat.sub}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* =====================================================================
          SECTION 2: FLAGSHIP 2x2 CASE-STUDY BENTO (Shown on "All" view)
         ===================================================================== */}
      {selectedCategory === "All" ? (
        <section
          className="proj-featured-section reveal-scale"
          style={{ ["--delay" as string]: "220ms" }}
          aria-label="Featured flagship projects"
        >
          <div className="proj-section-head">
            <div>
              <p className="sc-label">Flagship Builds</p>
              <h2 className="sc-display sc-display--md mt-1">
                Highlighted AI &amp; Product Architecture
              </h2>
            </div>
          </div>

          <div className="proj-bento">
            {FEATURED_PROJECTS.map((project) => {
              const accent = getCategoryAccent(project.category);
              return (
                <article
                  key={project.id}
                  className="proj-bento-card surface-panel-elevated"
                  style={{ ["--card-accent" as string]: accent } as React.CSSProperties}
                  data-sc-spotlight
                  onClick={() => setSelectedId(project.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect case study ${project.name}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(project.id);
                    }
                  }}
                >
                  <div className="proj-bento-card__visual">
                    <ProjectSchematic id={project.id} accent={accent} />
                    <div className="proj-bento-card__badges">
                      <span
                        className="proj-bento-badge"
                        style={{ color: accent }}
                      >
                        {project.category}
                      </span>
                      {project.country ? (
                        <span className="proj-bento-badge is-muted">
                          {project.country}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="proj-bento-card__content">
                    <div className="proj-bento-card__meta">
                      <span>{project.time}</span>
                      <span>Team: {project.size}</span>
                    </div>

                    <h3 className="proj-bento-card__title">{project.name}</h3>
                    <p className="proj-bento-card__desc">{project.business}</p>

                    <div className="proj-bento-card__techs">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="project-tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="proj-bento-card__foot">
                      <span className="proj-bento-card__role">
                        {project.role}
                      </span>
                      <div className="proj-bento-card__actions">
                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-visit-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>Live</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                        <span
                          className="project-detail-cue"
                          style={{ color: accent }}
                        >
                          Case Study →
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* =====================================================================
          SECTION 3: COMPLETE CHRONOLOGICAL TIMELINE LEDGER + SLIDING FILTER
         ===================================================================== */}
      <section className="proj-ledger-section">
        <div className="proj-ledger-head">
          <div>
            <p className="sc-label">Chronological Index</p>
            <h2 className="sc-display sc-display--md mt-1">
              Complete Delivery Archive
            </h2>
          </div>

          <div
            className="proj-filter-dock"
            role="tablist"
            aria-label="Filter projects by category"
            style={
              { ["--filter-accent" as string]: activeAccent } as React.CSSProperties
            }
          >
            <span
              className={`proj-filter-slider ${pillPos.ready ? "is-ready" : ""}`}
              style={{
                transform: `translate3d(${pillPos.left}px, 0, 0)`,
                width: `${pillPos.width}px`,
              }}
              aria-hidden="true"
            />
            {CATEGORY_META.map((cat, idx) => {
              const count =
                cat.id === "All"
                  ? LIST_PROJECTS.length
                  : LIST_PROJECTS.filter((p) => p.category === cat.id).length;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  ref={(node) => {
                    filterBtnRefs.current[idx] = node;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`proj-filter-tab ${active ? "is-active" : ""}`}
                >
                  <span>{cat.id === "All" ? "All" : cat.label}</span>
                  <span className="proj-filter-tab__count sc-nums">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-timeline-wrap">
          {filteredProjects.map((project, index) => {
            const accent = getCategoryAccent(project.category);
            const year = extractYear(project.time);
            const prevYear =
              index > 0 ? extractYear(filteredProjects[index - 1].time) : null;
            const showYearMarker = year !== prevYear;

            return (
              <div key={project.id} className="proj-timeline-entry">
                <div className="proj-timeline-rail" aria-hidden="true">
                  {showYearMarker ? (
                    <span className="proj-timeline-year sc-nums">{year}</span>
                  ) : (
                    <span className="proj-timeline-dot" />
                  )}
                </div>

                <article
                  className="project-row surface-panel reveal-up"
                  style={
                    {
                      ["--delay" as string]: `${Math.min(index * 35, 240)}ms`,
                      ["--row-accent" as string]: accent,
                    } as React.CSSProperties
                  }
                  data-sc-spotlight
                  onClick={() => setSelectedId(project.id)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect details for ${project.name}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(project.id);
                    }
                  }}
                >
                  <div className="project-row__meta">
                    <span className="project-row__index sc-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="project-row__time">{project.time}</span>
                    <span
                      className="project-row__category"
                      style={{ color: accent }}
                    >
                      {project.category}
                    </span>
                  </div>

                  <div className="project-row__body">
                    <div className="project-row__title-bar">
                      <h3 className="project-row__title">{project.name}</h3>
                      {project.country ? (
                        <span className="project-row__country">
                          {project.country}
                        </span>
                      ) : null}
                    </div>

                    <p className="project-row__desc">{project.business}</p>

                    <div className="project-row__tags">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="project-tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="project-row__side">
                    <div className="project-row__role-group">
                      <span className="project-row__role">{project.role}</span>
                      <span className="project-row__team">
                        Team: {project.size}
                      </span>
                    </div>

                    <div className="project-row__actions">
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-visit-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>Visit</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}

                      <span
                        className="project-detail-cue"
                        style={{ color: accent }}
                      >
                        Inspect →
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      <ModalDetail
        isOpen={Boolean(projectSelected)}
        projectSelected={projectSelected}
        onClose={() => setSelectedId(null)}
        onPrev={() => handleStepModal(-1)}
        onNext={() => handleStepModal(1)}
      />
    </div>
  );
};

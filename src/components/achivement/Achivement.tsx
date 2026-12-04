"use client";

import {
  certiAiEnBa,
  certiAiEnDev,
  certificateClaudeCode,
  reward1,
  reward2,
  reward3,
  reward4,
  reward5,
} from "@/assest/image/jpg";
import { useScrollCraft } from "@/lib/useScrollCraft";
import Image, { StaticImageData } from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import "./styles.css";

type IssuerFilter = "All" | "Anthropic" | "NVIDIA" | "FPT Software" | "VMO-Group";

interface CredentialItem {
  id: string;
  title: string;
  issuer: Exclude<IssuerFilter, "All">;
  type: string;
  date: string;
  summary: string;
  accent: string;
  image?: StaticImageData;
  pdfUrl?: string;
  verifyUrl?: string;
  paperBg?: string;
  wide?: boolean;
  flagship?: boolean;
}

const CREDENTIALS: CredentialItem[] = [
  {
    id: "claude-code-in-action",
    title: "Claude Code in Action",
    issuer: "Anthropic",
    type: "AI Engineering Certification",
    date: "Feb 23, 2026",
    summary:
      "Official Anthropic certification covering agentic coding workflows, tool orchestration, and production software delivery with Claude Code.",
    accent: "#728a5d",
    image: certificateClaudeCode,
    verifyUrl: "https://verify.skilljar.com/c/4nx3rfxxmcqo",
    wide: true,
    flagship: true,
  },
  {
    id: "nvidia-realtime-video-ai",
    title: "Building Real-Time Video AI Applications",
    issuer: "NVIDIA",
    type: "Certificate of Competency",
    date: "Feb 13, 2024",
    summary:
      "NVIDIA Deep Learning Institute competency in low-latency video inference pipelines and hardware-accelerated computer vision.",
    accent: "#76b900",
    image: reward5,
    flagship: true,
  },
  {
    id: "fpt-ai-dev",
    title: "AI Augmented Engineer for Developer (v1.1)",
    issuer: "FPT Software",
    type: "Enterprise AI Certification",
    date: "Sep 25, 2025",
    summary:
      "FPT Software LevelUp certification recognizing mastery of AI-assisted architecture, code generation, and enterprise engineering workflows.",
    accent: "#38bdf8",
    image: certiAiEnDev,
    flagship: true,
  },
  {
    id: "vmo-representative-award",
    title: "Representative Award — Certificate of Achievement",
    issuer: "VMO-Group",
    type: "Honorary Award",
    date: "Jan 19, 2022",
    summary:
      "Presented by Software Department Center 2 for ceaseless dedication, front-end tech leadership, and impact across global client deliveries.",
    accent: "#f59e0b",
    image: reward2,
    wide: true,
    flagship: true,
  },
  {
    id: "nvidia-jetson-nano",
    title: "Getting Started with AI on Jetson Nano",
    issuer: "NVIDIA",
    type: "Certificate of Competency",
    date: "Feb 07, 2024",
    summary:
      "Hands-on edge AI deployment and neural network inference competency awarded by NVIDIA.",
    accent: "#76b900",
    image: reward4,
  },
  {
    id: "fpt-ai-ba",
    title: "AI Augmented Engineer for BA (v1.1)",
    issuer: "FPT Software",
    type: "Enterprise AI Certification",
    date: "Dec 05, 2025",
    summary:
      "AI-augmented specification analysis, product discovery, and technical requirement modeling.",
    accent: "#38bdf8",
    image: certiAiEnBa,
  },
  {
    id: "anthropic-mcp-advanced",
    title: "Model Context Protocol: Advanced Topics",
    issuer: "Anthropic",
    type: "Anthropic Academy",
    date: "2026",
    summary:
      "Deep-dive into production MCP server design, context routing, security boundaries, and multi-tool agent protocols.",
    accent: "#a5b4fc",
    paperBg: "#c4c4d8",
    pdfUrl: "/pdf/certificate-jjsh5s5ht2rz-1781596406.pdf",
  },
  {
    id: "anthropic-api",
    title: "Claude with the Anthropic API",
    issuer: "Anthropic",
    type: "Anthropic Academy",
    date: "2026",
    summary:
      "End-to-end engineering with Claude APIs: structured outputs, tool use, streaming, and prompt evaluation.",
    accent: "#60a5fa",
    paperBg: "#6c98c6",
    pdfUrl: "/pdf/certificate-ssophb6qxvzx-1781595049.pdf",
  },
  {
    id: "anthropic-subagents",
    title: "Introduction to Subagents",
    issuer: "Anthropic",
    type: "Anthropic Academy",
    date: "2026",
    summary:
      "Architecting parallel multi-agent delegation, isolated execution contexts, and supervisor patterns.",
    accent: "#6ee7b7",
    paperBg: "#b6cec8",
    pdfUrl: "/pdf/certificate-wtvau9f445ah-1781596568.pdf",
  },
  {
    id: "anthropic-agent-skills",
    title: "Introduction to Agent Skills",
    issuer: "Anthropic",
    type: "Anthropic Academy",
    date: "2026",
    summary:
      "Designing reusable procedural skills and tool instructions for reliable autonomous coding agents.",
    accent: "#60a5fa",
    paperBg: "#6c98c6",
    pdfUrl: "/pdf/certificate-jxmaawtdbdd3-1781596495.pdf",
  },
  {
    id: "vmo-honors-stage",
    title: "VMO Annual Honors Ceremony",
    issuer: "VMO-Group",
    type: "Team Recognition",
    date: "2022",
    summary:
      "Recognized on stage among top-performing engineers of Division 2 at VMO-Group.",
    accent: "#f59e0b",
    image: reward1,
    wide: true,
  },
  {
    id: "anthropic-mcp-intro",
    title: "Introduction to Model Context Protocol",
    issuer: "Anthropic",
    type: "Anthropic Academy",
    date: "2026",
    summary:
      "Core MCP primitives: resources, prompts, tools, and standardized client-server integrations.",
    accent: "#6ee7b7",
    paperBg: "#b6cec8",
    pdfUrl: "/pdf/certificate-zqjg8pyak7ot-1781596090.pdf",
  },
  {
    id: "anthropic-claude-cowork",
    title: "Introduction to Claude Cowork",
    issuer: "Anthropic",
    type: "Anthropic Academy",
    date: "2026",
    summary:
      "Collaborative agentic workflows bridging engineering and daily knowledge operations.",
    accent: "#a5b4fc",
    paperBg: "#c4c4d8",
    pdfUrl: "/pdf/certificate-n9t3tuziumj5-1781596780.pdf",
  },
  {
    id: "vmo-outstanding-employee",
    title: "Outstanding Employee Honor (NV Xuất Sắc)",
    issuer: "VMO-Group",
    type: "Performance Award",
    date: "2021",
    summary:
      "Awarded quarterly Outstanding Employee recognition at VMOdev for consistent delivery excellence.",
    accent: "#f59e0b",
    image: reward3,
  },
];

const ISSUER_META: {
  id: IssuerFilter;
  label: string;
  accent: string;
  tag: string;
}[] = [
  { id: "All", label: "All Credentials", accent: "#fbbf24", tag: "Archive" },
  { id: "Anthropic", label: "Anthropic", accent: "#a5b4fc", tag: "Claude & MCP" },
  { id: "NVIDIA", label: "NVIDIA", accent: "#76b900", tag: "Edge & Video AI" },
  { id: "FPT Software", label: "FPT Software", accent: "#38bdf8", tag: "AI Center" },
  { id: "VMO-Group", label: "VMO-Group", accent: "#f59e0b", tag: "Merit Awards" },
];

const FLAGSHIP_ITEMS = CREDENTIALS.filter((c) => c.flagship);

/** Authentic miniature certificate plaque matching Anthropic's real PDF aesthetic */
const AnthropicPlaque = ({ item }: { item: CredentialItem }) => (
  <div
    className="ach-plaque"
    style={{ backgroundColor: item.paperBg || "#b6cec8" }}
  >
    <div className="ach-plaque__inner">
      <div className="ach-plaque__pill">
        <span className="ach-plaque__check" aria-hidden="true">
          ✓
        </span>
        <span>CERTIFICATE OF COMPLETION</span>
      </div>

      <div className="ach-plaque__center">
        <span className="ach-plaque__recipient">Luan Nguyen</span>
        <span className="ach-plaque__sub">has completed</span>
        <h3 className="ach-plaque__course">{item.title}</h3>
      </div>

      <div className="ach-plaque__brand">ANTHROP\C</div>
    </div>
  </div>
);

export const Achievement = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [issuer, setIssuer] = useState<IssuerFilter>("All");
  const [spotlightIdx, setSpotlightIdx] = useState<number>(0);
  const [previewId, setPreviewId] = useState<string | null>(null);

  // Sliding filter pill state
  const filterBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillPos, setPillPos] = useState({ left: 0, width: 0, ready: false });

  const scApiRef = useScrollCraft(rootRef, []);

  const filtered =
    issuer === "All"
      ? CREDENTIALS
      : CREDENTIALS.filter((c) => c.issuer === issuer);

  const activeFilterIdx = Math.max(
    0,
    ISSUER_META.findIndex((m) => m.id === issuer),
  );
  const activeFilterAccent = ISSUER_META[activeFilterIdx]?.accent || "#fbbf24";

  const spotlightItem = FLAGSHIP_ITEMS[spotlightIdx] || FLAGSHIP_ITEMS[0];

  const previewIndex = previewId
    ? filtered.findIndex((item) => item.id === previewId)
    : -1;
  const previewItem =
    previewIndex >= 0
      ? filtered[previewIndex]
      : previewId
        ? CREDENTIALS.find((c) => c.id === previewId) || null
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

  const closePreview = useCallback(() => setPreviewId(null), []);

  const stepPreview = useCallback(
    (delta: number) => {
      if (!previewId) return;
      const list = previewIndex >= 0 ? filtered : CREDENTIALS;
      const curr = list.findIndex((c) => c.id === previewId);
      if (curr < 0) return;
      const next = (curr + delta + list.length) % list.length;
      setPreviewId(list[next].id);
    },
    [previewId, previewIndex, filtered],
  );

  useEffect(() => {
    if (!previewId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePreview();
      if (e.key === "ArrowLeft") stepPreview(-1);
      if (e.key === "ArrowRight") stepPreview(1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewId, closePreview, stepPreview]);

  return (
    <div ref={rootRef} className="ach-page">
      <div data-sc-progress aria-hidden="true" />

      <div className="sc-wrap pb-24">
        {/* ===================================================================
            SECTION 1: EDITORIAL HEADER + INTERACTIVE ISSUER MONOLITH STRIP
           =================================================================== */}
        <header className="ach-hero">
          <div className="ach-hero__left">
            <p
              className="sc-label ach-hero__eyebrow reveal-up"
              style={{ ["--delay" as string]: "40ms" }}
            >
              Hall of Credentials · 2021 to 2026
            </p>
            <h1
              className="sc-display sc-display--lg ach-hero__title reveal-up"
              style={{ ["--delay" as string]: "110ms" }}
            >
              Honors, AI <span className="text-primary">Certifications</span> &amp;
              Awards.
            </h1>
            <p
              className="sc-body ach-hero__sub reveal-up"
              style={{ ["--delay" as string]: "180ms" }}
            >
              14 verified milestones across Anthropic Academy, NVIDIA Deep
              Learning Institute, FPT Software AI Center, and VMO-Group
              engineering honors.
            </p>
          </div>

          <div
            className="ach-issuer-grid reveal-up"
            style={{ ["--delay" as string]: "220ms" }}
          >
            {ISSUER_META.slice(1).map((meta) => {
              const count = CREDENTIALS.filter(
                (c) => c.issuer === meta.id,
              ).length;
              const isSelected = issuer === meta.id;
              return (
                <button
                  key={meta.id}
                  type="button"
                  onClick={() => {
                    setIssuer(isSelected ? "All" : meta.id);
                    window.setTimeout(() => scApiRef.current?.layout(), 60);
                  }}
                  className={`ach-issuer-card surface-panel ${isSelected ? "is-selected" : ""}`}
                  style={
                    { ["--issuer-accent" as string]: meta.accent } as React.CSSProperties
                  }
                >
                  <div className="ach-issuer-card__top">
                    <span
                      className="ach-issuer-card__dot"
                      style={{ backgroundColor: meta.accent }}
                      aria-hidden="true"
                    />
                    <span className="ach-issuer-card__count sc-nums">
                      {String(count).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="ach-issuer-card__name">{meta.label}</span>
                  <span className="ach-issuer-card__tag">{meta.tag}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* ===================================================================
            SECTION 2: INTERACTIVE FLAGSHIP SPOTLIGHT STAGE (3D Tilt Pedestal)
           =================================================================== */}
        <section
          className="ach-spotlight surface-panel-elevated reveal-scale"
          style={
            {
              ["--delay" as string]: "240ms",
              ["--spot-accent" as string]: spotlightItem.accent,
            } as React.CSSProperties
          }
          data-sc-spotlight
          aria-label="Featured credentials spotlight"
        >
          <div className="ach-spotlight__stage">
            <div
              key={spotlightItem.id}
              className="ach-spotlight__frame"
              data-sc-tilt="5"
              onClick={() => setPreviewId(spotlightItem.id)}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${spotlightItem.title}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setPreviewId(spotlightItem.id);
                }
              }}
            >
              {spotlightItem.image ? (
                <Image
                  src={spotlightItem.image}
                  alt={spotlightItem.title}
                  priority
                  placeholder="blur"
                  sizes="(max-width: 900px) 100vw, 560px"
                  className="ach-spotlight__img"
                />
              ) : (
                <AnthropicPlaque item={spotlightItem} />
              )}
              <span className="ach-spotlight__zoom">Click to inspect ↗</span>
            </div>
          </div>

          <div className="ach-spotlight__info">
            <div className="ach-spotlight__meta">
              <span
                className="ach-spotlight__badge"
                style={{ color: spotlightItem.accent }}
              >
                {spotlightItem.issuer}
              </span>
              <span className="ach-spotlight__date">{spotlightItem.date}</span>
            </div>

            <h2 className="sc-display sc-display--md ach-spotlight__title">
              {spotlightItem.title}
            </h2>
            <p className="ach-spotlight__desc">{spotlightItem.summary}</p>

            <div className="ach-spotlight__actions">
              <button
                type="button"
                onClick={() => setPreviewId(spotlightItem.id)}
                className="cta-primary"
              >
                <span>Open Full View</span>
              </button>
              {spotlightItem.verifyUrl ? (
                <a
                  href={spotlightItem.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-secondary"
                >
                  <span>Verify on Skilljar ↗</span>
                </a>
              ) : null}
            </div>

            {/* Flagship Selector Dock */}
            <div
              className="ach-spotlight__switcher"
              role="tablist"
              aria-label="Select featured achievement"
            >
              {FLAGSHIP_ITEMS.map((item, idx) => {
                const active = idx === spotlightIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSpotlightIdx(idx)}
                    className={`ach-switch-row ${active ? "is-active" : ""}`}
                    style={
                      { ["--row-accent" as string]: item.accent } as React.CSSProperties
                    }
                  >
                    <span className="ach-switch-row__num sc-nums">
                      0{idx + 1}
                    </span>
                    <span className="ach-switch-row__text">
                      <span className="ach-switch-row__name">{item.title}</span>
                      <span className="ach-switch-row__issuer">
                        {item.issuer} · {item.date}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 3: CURATED EXHIBITION WALL WITH LIQUID SLIDING FILTER
           =================================================================== */}
        <section className="ach-wall">
          <div className="ach-wall__header">
            <div>
              <p className="sc-label">Complete Archive</p>
              <h2 className="sc-display sc-display--md mt-1">
                Exhibition Wall
              </h2>
            </div>

            <div
              className="ach-filter-dock"
              role="tablist"
              aria-label="Filter credentials by issuer"
              style={
                { ["--filter-accent" as string]: activeFilterAccent } as React.CSSProperties
              }
            >
              <span
                className={`ach-filter-slider ${pillPos.ready ? "is-ready" : ""}`}
                style={{
                  transform: `translate3d(${pillPos.left}px, 0, 0)`,
                  width: `${pillPos.width}px`,
                }}
                aria-hidden="true"
              />
              {ISSUER_META.map((meta, idx) => {
                const count =
                  meta.id === "All"
                    ? CREDENTIALS.length
                    : CREDENTIALS.filter((c) => c.issuer === meta.id).length;
                const active = issuer === meta.id;
                return (
                  <button
                    key={meta.id}
                    ref={(node) => {
                      filterBtnRefs.current[idx] = node;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setIssuer(meta.id);
                      window.setTimeout(() => scApiRef.current?.layout(), 60);
                    }}
                    className={`ach-filter-tab ${active ? "is-active" : ""}`}
                  >
                    <span>{meta.id === "All" ? "All" : meta.label}</span>
                    <span className="ach-filter-tab__count sc-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ach-bento-grid">
            {filtered.map((item, idx) => {
              const isWide = issuer === "All" && item.wide;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPreviewId(item.id)}
                  className={`ach-card surface-panel reveal-up ${isWide ? "is-wide" : ""}`}
                  style={
                    {
                      ["--delay" as string]: `${Math.min(idx * 40, 280)}ms`,
                      ["--card-accent" as string]: item.accent,
                    } as React.CSSProperties
                  }
                  data-sc-spotlight
                >
                  <div className="ach-card__media">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.title}
                        placeholder="blur"
                        sizes={
                          isWide
                            ? "(max-width: 768px) 100vw, 66vw"
                            : "(max-width: 768px) 100vw, 33vw"
                        }
                        className="ach-card__img"
                      />
                    ) : (
                      <AnthropicPlaque item={item} />
                    )}

                    <div className="ach-card__overlay">
                      <span className="ach-card__inspect">
                        {item.pdfUrl ? "Open PDF ↗" : "Inspect ↗"}
                      </span>
                    </div>
                  </div>

                  <div className="ach-card__body">
                    <div className="ach-card__meta">
                      <span
                        className="ach-card__issuer"
                        style={{ color: item.accent }}
                      >
                        {item.issuer}
                      </span>
                      <span className="ach-card__date">{item.date}</span>
                    </div>
                    <h3 className="ach-card__title">{item.title}</h3>
                    <p className="ach-card__summary">{item.summary}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* ===================================================================
          PORTAL LIGHTBOX PREVIEW (Keyboard: Left / Right / Escape)
         =================================================================== */}
      {previewItem && typeof document !== "undefined"
        ? createPortal(
            <div
              className="ach-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={previewItem.title}
              onClick={closePreview}
            >
              <div
                className="ach-lightbox__panel surface-panel-elevated"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="ach-lightbox__bar">
                  <div>
                    <div className="ach-lightbox__kicker">
                      <span style={{ color: previewItem.accent }}>
                        {previewItem.issuer}
                      </span>
                      <span>·</span>
                      <span>{previewItem.date}</span>
                      <span>·</span>
                      <span>{previewItem.type}</span>
                    </div>
                    <h2 className="ach-lightbox__title">{previewItem.title}</h2>
                  </div>

                  <div className="ach-lightbox__controls">
                    {previewItem.verifyUrl ? (
                      <a
                        href={previewItem.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ach-lightbox__btn"
                      >
                        Verify ↗
                      </a>
                    ) : null}
                    {previewItem.pdfUrl ? (
                      <a
                        href={previewItem.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ach-lightbox__btn"
                      >
                        Open PDF ↗
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => stepPreview(-1)}
                      className="ach-lightbox__icon-btn"
                      aria-label="Previous credential"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => stepPreview(1)}
                      className="ach-lightbox__icon-btn"
                      aria-label="Next credential"
                    >
                      →
                    </button>
                    <button
                      type="button"
                      onClick={closePreview}
                      className="ach-lightbox__icon-btn"
                      aria-label="Close preview"
                    >
                      ×
                    </button>
                  </div>
                </div>

                <div className="ach-lightbox__body">
                  {previewItem.pdfUrl ? (
                    <iframe
                      src={previewItem.pdfUrl}
                      title={previewItem.title}
                      className="ach-lightbox__iframe"
                    />
                  ) : previewItem.image ? (
                    <Image
                      src={previewItem.image}
                      alt={previewItem.title}
                      placeholder="blur"
                      className="ach-lightbox__img"
                    />
                  ) : null}
                </div>

                <div className="ach-lightbox__foot">
                  <p>{previewItem.summary}</p>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
};

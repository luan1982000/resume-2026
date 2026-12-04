"use client";

import { OTHER_SKILLS, SOFTWARE_SKILLS } from "@/data";
import dynamic from "next/dynamic";
import { useState } from "react";

const SkillsMindmap = dynamic(() => import("./SkillsMindmap"), {
  ssr: false,
  loading: () => (
    <div className="about-mindmap-loading">Loading interactive skill tree...</div>
  ),
});

interface SkillsProps {
  onLayoutChange?: () => void;
}

export const Skills = ({ onLayoutChange }: SkillsProps) => {
  const [viewMode, setViewMode] = useState<"matrix" | "mindmap">("matrix");
  const [activeDomain, setActiveDomain] = useState<string>("ALL");

  const handleToggleView = (mode: "matrix" | "mindmap") => {
    setViewMode(mode);
    window.setTimeout(() => onLayoutChange?.(), 80);
  };

  const visibleCategories =
    activeDomain === "ALL"
      ? SOFTWARE_SKILLS
      : SOFTWARE_SKILLS.filter((cat) => cat.name === activeDomain);

  return (
    <div className="about-skills">
      <div className="about-skills__header">
        <div>
          <p className="sc-label">Capabilities</p>
          <h2 className="sc-display sc-display--md mt-2">
            Technical architecture across the stack
          </h2>
        </div>

        <div className="about-skills__controls">
          <div className="about-segmented" role="tablist" aria-label="Skill view mode">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "matrix"}
              onClick={() => handleToggleView("matrix")}
              className={`about-segmented__btn ${viewMode === "matrix" ? "is-active" : ""}`}
            >
              Architecture Grid
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "mindmap"}
              onClick={() => handleToggleView("mindmap")}
              className={`about-segmented__btn ${viewMode === "mindmap" ? "is-active" : ""}`}
            >
              Mindmap Tree
            </button>
          </div>
        </div>
      </div>

      {viewMode === "matrix" ? (
        <>
          <div className="about-domain-filters" role="group" aria-label="Filter skill domain">
            {["ALL", ...SOFTWARE_SKILLS.map((c) => c.name)].map((domain) => (
              <button
                key={domain}
                type="button"
                onClick={() => {
                  setActiveDomain(domain);
                  window.setTimeout(() => onLayoutChange?.(), 50);
                }}
                className={`about-filter-pill ${activeDomain === domain ? "is-active" : ""}`}
              >
                {domain}
              </button>
            ))}
          </div>

          <div className="about-skills-grid">
            {visibleCategories.map((category) => (
              <article key={category.name} className="about-skill-group surface-panel">
                <div className="about-skill-group__top">
                  <span
                    className="about-skill-group__dot"
                    style={{ backgroundColor: category.color }}
                    aria-hidden="true"
                  />
                  <h3 className="about-skill-group__title">{category.name}</h3>
                  <span className="about-skill-group__count">
                    {category.skills.length}
                  </span>
                </div>
                <p className="about-skill-group__tagline">{category.tagline}</p>
                <ul className="about-skill-tags">
                  {category.skills.map((skill) => (
                    <li key={skill} className="about-skill-tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="about-creative-strip surface-panel">
            <div className="about-creative-strip__left">
              <span className="sc-label">Creative Craft</span>
              <p className="about-creative-strip__desc">
                Outside engineering, I shoot photography, cut video stories, and share dev workflows with a Vietnamese tech audience.
              </p>
            </div>
            <div className="about-creative-strip__tags">
              {OTHER_SKILLS.map((item) => (
                <span key={item} className="about-creative-pill">
                  {item}
                </span>
              ))}
              <span className="about-creative-pill">Photography</span>
            </div>
          </div>
        </>
      ) : (
        <div className="about-mindmap-shell surface-panel">
          <SkillsMindmap />
        </div>
      )}
    </div>
  );
};

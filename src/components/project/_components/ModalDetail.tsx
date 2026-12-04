"use client";

import { ProjectItem } from "@/data";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import "./list-project.css";

interface ModalDetailProps {
  isOpen?: boolean;
  projectSelected?: ProjectItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export const ModalDetail: React.FC<ModalDetailProps> = ({
  isOpen,
  projectSelected,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !projectSelected || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="project-modal surface-panel-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="project-modal__header">
          <div>
            <p className="project-modal__time">{projectSelected.time}</p>
            <h2 id="project-modal-title" className="project-modal__title">
              {projectSelected.name}
            </h2>
            <div className="project-modal__badges">
              <span className="project-modal__badge">
                {projectSelected.role}
              </span>
              <span className="project-modal__badge is-muted">
                {projectSelected.category}
              </span>
              {projectSelected.country ? (
                <span className="project-modal__badge is-muted">
                  {projectSelected.country}
                </span>
              ) : null}
            </div>
          </div>

          <div className="project-modal__nav">
            {onPrev ? (
              <button
                type="button"
                onClick={onPrev}
                className="project-modal__close"
                aria-label="Previous project"
              >
                ←
              </button>
            ) : null}
            {onNext ? (
              <button
                type="button"
                onClick={onNext}
                className="project-modal__close"
                aria-label="Next project"
              >
                →
              </button>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="project-modal__close"
              aria-label="Close project details"
            >
              ×
            </button>
          </div>
        </div>

        <div className="project-modal__body">
          <section className="project-modal__section">
            <h3 className="sc-label">Business Overview</h3>
            <p className="project-modal__text">{projectSelected.business}</p>
          </section>

          <section className="project-modal__section">
            <h3 className="sc-label">Key Responsibilities</h3>
            <ul className="project-modal__list">
              {projectSelected.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="project-modal__section">
            <h3 className="sc-label">Technologies Used</h3>
            <div className="project-modal__techs">
              {projectSelected.technologies.map((tech) => (
                <span key={tech} className="project-tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <div className="project-modal__footer">
            <div>
              <span className="sc-label">Team Size</span>
              <p className="project-modal__stat">{projectSelected.size}</p>
            </div>

            {projectSelected.link ? (
              <a
                href={projectSelected.link}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary"
              >
                <span>Visit Live Project</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="project-modal__private">
                Private / Enterprise Deployment
              </span>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

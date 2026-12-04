"use client";

import { useState } from "react";
import { Title } from "../title";
import { FeedbackForm } from "./FeedbackForm";
import "./styles.css";

const SOCIALS = [
  {
    name: "GitHub",
    handle: "@KhungLongAnCo",
    href: "https://github.com/KhungLongAnCo",
  },
  {
    name: "LinkedIn",
    handle: "Luan Nguyen",
    href: "https://www.linkedin.com/in/lu%C3%A2n-nguy%E1%BB%85n-7266b1224",
  },
  {
    name: "YouTube",
    handle: "@KhungLongAnCo2000",
    href: "https://www.youtube.com/@KhungLongAnCo2000",
  },
  {
    name: "Facebook",
    handle: "luanluan",
    href: "https://www.facebook.com/luan.nguyenvanluan.393/",
  },
  {
    name: "Instagram",
    handle: "@yuull_1908",
    href: "https://www.instagram.com/yuull_1908/",
  },
  {
    name: "TikTok",
    handle: "@khunglonganco1908",
    href: "https://www.tiktok.com/@khunglonganco1908",
  },
];

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const email = "luan1982000@gmail.com";
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="contact-page sc-wrap pb-24">
      <Title
        eyebrow="Direct Line · Hanoi (GMT+7)"
        subtitle="Open for freelance web products, Next.js front-end leadership, and applied AI engineering projects."
      >
        Get in <span className="text-primary">Touch</span>
      </Title>

      <div className="contact-grid">
        {/* Left: Direct Channels & Social Ledger */}
        <div className="contact-info-col">
          <div className="contact-direct surface-panel">
            <p className="sc-label">Direct Contact</p>
            <h2 className="contact-direct__heading">
              Tell me about what you are building.
            </h2>
            <p className="sc-body mt-3">
              Prefer email or a quick call? Reach me directly and I usually
              respond within 24 hours.
            </p>

            <div className="contact-direct__rows">
              <div className="contact-direct__row">
                <span className="sc-label">Email</span>
                <div className="contact-direct__value-wrap">
                  <a
                    href="mailto:luan1982000@gmail.com"
                    className="contact-direct__link"
                  >
                    luan1982000@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="contact-copy-btn"
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="contact-direct__row">
                <span className="sc-label">Phone / Zalo</span>
                <a href="tel:+84367031442" className="contact-direct__link">
                  +84 367 031 442
                </a>
              </div>

              <div className="contact-direct__row">
                <span className="sc-label">Location</span>
                <span className="contact-direct__text">Hanoi, Vietnam</span>
              </div>
            </div>
          </div>

          <div className="contact-socials surface-panel">
            <p className="sc-label">Social Profiles</p>
            <div className="contact-socials__grid">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-item"
                >
                  <span className="contact-social-item__name">{social.name}</span>
                  <span className="contact-social-item__handle">
                    {social.handle} ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Clean Native Inquiry Form */}
        <FeedbackForm />
      </div>
    </div>
  );
};

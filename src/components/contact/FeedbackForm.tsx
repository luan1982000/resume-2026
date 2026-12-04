"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  budget: string;
  description: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  budget: "",
  description: "",
};

function FeedbackFormInner() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  // Carry over selected brief scope from /about closing CTA
  useEffect(() => {
    const scope = searchParams.get("scope");
    if (scope) {
      setForm((prev) =>
        prev.description
          ? prev
          : {
              ...prev,
              description: `Interested in: ${scope}.\n\nProject details: `,
            },
      );
    }
  }, [searchParams]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Your inquiry has been sent. I will get back to you soon.",
        });
        setForm(INITIAL_FORM);
      } else {
        setStatus({
          type: "error",
          message:
            "Unable to send right now. Please try again or email luan1982000@gmail.com directly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error occurred. Please check your connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="contact-form-panel surface-panel-elevated reveal-up"
      style={{ ["--delay" as string]: "160ms" }}
      noValidate={false}
    >
      <p className="sc-label">Project Inquiry</p>
      <h2 className="contact-direct__heading">Send a brief</h2>

      <div className="contact-form-fields">
        <div className="contact-field">
          <label htmlFor="contact-name" className="contact-field__label">
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="contact-input"
          />
        </div>

        <div className="contact-field-pair">
          <div className="contact-field">
            <label htmlFor="contact-email" className="contact-field__label">
              Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@company.com"
              className="contact-input"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-phone" className="contact-field__label">
              Phone / WhatsApp
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+84 ..."
              className="contact-input"
            />
          </div>
        </div>

        <div className="contact-field">
          <label htmlFor="contact-budget" className="contact-field__label">
            Estimated Budget
          </label>
          <input
            id="contact-budget"
            name="budget"
            type="text"
            required
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            placeholder="e.g. $2,000 - $5,000 or Monthly Retainer"
            className="contact-input"
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-description" className="contact-field__label">
            Project Scope
          </label>
          <textarea
            id="contact-description"
            name="description"
            rows={4}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Goals, timeline, and key features you want to ship..."
            className="contact-input contact-textarea"
          />
        </div>

        {status.type !== "idle" ? (
          <div
            role="status"
            className={`contact-status ${
              status.type === "success" ? "is-success" : "is-error"
            }`}
          >
            {status.message}
          </div>
        ) : null}

        <div className="pt-1">
          <button
            type="submit"
            disabled={loading}
            className="cta-primary w-full sm:w-auto disabled:opacity-60"
          >
            <span>{loading ? "Sending..." : "Send Inquiry"}</span>
            {!loading ? <span aria-hidden="true">→</span> : null}
          </button>
        </div>
      </div>
    </form>
  );
}

export const FeedbackForm: React.FC = () => (
  <Suspense
    fallback={
      <div className="contact-form-panel surface-panel-elevated">
        Loading form...
      </div>
    }
  >
    <FeedbackFormInner />
  </Suspense>
);

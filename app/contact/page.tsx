"use client";

import Link from "next/link";

export default function Contact() {
  return (
    <section className="home-section">
      <h1 className="home-section-title">Get In Touch</h1>
      <div className="home-skills-container" style={{ maxWidth: "600px", margin: "0 auto" }}>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--home-text)", marginBottom: "2.5rem", textAlign: "center" }}>
          Have an exciting project, illustration request, or just want to say hello? Drop me a message and I'll get back to you!
        </p>

        <form style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="name" style={{ fontWeight: "600", fontSize: "0.95rem", color: "var(--home-text-dark)", textAlign: "left" }}>Name</label>
            <input
              type="text"
              id="name"
              placeholder="Your name"
              style={{
                width: "100%",
                padding: "0.85rem 1rem",
                borderRadius: "12px",
                border: "1px solid var(--home-card-border)",
                background: "var(--home-bg)",
                color: "var(--home-text-dark)",
                fontSize: "1rem",
                outline: "none"
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="email" style={{ fontWeight: "600", fontSize: "0.95rem", color: "var(--home-text-dark)", textAlign: "left" }}>Email</label>
            <input
              type="email"
              id="email"
              placeholder="your.email@example.com"
              style={{
                width: "100%",
                padding: "0.85rem 1rem",
                borderRadius: "12px",
                border: "1px solid var(--home-card-border)",
                background: "var(--home-bg)",
                color: "var(--home-text-dark)",
                fontSize: "1rem",
                outline: "none"
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="message" style={{ fontWeight: "600", fontSize: "0.95rem", color: "var(--home-text-dark)", textAlign: "left" }}>Message</label>
            <textarea
              id="message"
              rows={5}
              placeholder="Tell me about your idea..."
              style={{
                width: "100%",
                padding: "0.85rem 1rem",
                borderRadius: "12px",
                border: "1px solid var(--home-card-border)",
                background: "var(--home-bg)",
                color: "var(--home-text-dark)",
                fontSize: "1rem",
                outline: "none",
                resize: "vertical"
              }}
            />
          </div>

          <button
            type="submit"
            className="home-btn-pill-black"
            style={{ marginTop: "1rem", cursor: "pointer", alignSelf: "center", border: "none" }}
            onClick={(e) => e.preventDefault()}
          >
            Send Message
          </button>
        </form>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "2.5rem" }}>
          <Link href="/" className="home-btn-pill" style={{ background: "var(--home-soft)", color: "var(--home-deep)", border: "2px solid var(--home-accent)" }}>Back to Home</Link>
        </div>
      </div>
    </section>
  );
}

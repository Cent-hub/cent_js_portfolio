import Link from "next/link";

export default function About() {
  return (
    <section className="home-section">
      <h1 className="home-section-title">About Me</h1>
      <div className="home-skills-container" style={{ textAlign: "left", maxWidth: "800px", margin: "0 auto" }}>
        <p style={{ fontSize: "1.15rem", lineHeight: "1.8", color: "var(--home-text)", marginBottom: "1.5rem" }}>
          Hi! I'm Cent, a creative IT professional, designer, and illustrator. I love turning imaginative ideas into beautiful, functional digital realities.
        </p>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--home-text)", marginBottom: "1.5rem" }}>
          My work combines technical problem-solving with artistic sensitivity. Whether it's crafting clean interfaces, illustrating vibrant characters, or designing cohesive branding assets, I focus on delivering engaging user experiences with visual precision.
        </p>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--home-text)", marginBottom: "2.5rem" }}>
          I am always open to discussing new projects, creative collaborations, or design opportunities. Let's build something beautiful together!
        </p>
        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center" }}>
          <Link href="/contact" className="home-btn-pill-black">Get In Touch</Link>
          <Link href="/" className="home-btn-pill" style={{ background: "var(--home-soft)", color: "var(--home-deep)", border: "2px solid var(--home-accent)" }}>Back to Home</Link>
        </div>
      </div>
    </section>
  );
}


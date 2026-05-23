import Link from "next/link";

export default function Resume() {
  return (
    <section className="home-section">
      <h1 className="home-section-title">My Resume</h1>
      <div className="home-skills-container" style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--home-text)", marginBottom: "2.5rem" }}>
          You can view my summary of experience, education, and technical capabilities, or download a printable PDF copy of my resume below.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem", textAlign: "left", marginBottom: "3rem" }}>
          <div>
            <h3 style={{ borderBottom: "2px solid var(--home-pink)", paddingBottom: "0.5rem", marginBottom: "1rem" }}>Creative Experience</h3>
            <div style={{ marginBottom: "1.5rem" }}>
              <h4 style={{ margin: 0 }}>Freelance Designer & Illustrator</h4>
              <span style={{ fontSize: "0.85rem", color: "var(--home-pink)", fontWeight: "bold" }}>2022 - PRESENT</span>
              <p style={{ marginTop: "0.5rem" }}>Creating custom digital illustrations, branding identity systems, logos, and UI assets for a diverse range of local clients.</p>
            </div>
          </div>

          <div>
            <h3 style={{ borderBottom: "2px solid var(--home-pink)", paddingBottom: "0.5rem", marginBottom: "1rem" }}>Technical Capabilities</h3>
            <p><strong>Design Tools:</strong> Procreate, Adobe Photoshop, Adobe Illustrator, Figma, Canva Premium</p>
            <p style={{ marginTop: "0.5rem" }}><strong>Web Development:</strong> HTML5, CSS3, JavaScript, React.js, Next.js, Git & GitHub</p>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem" }}>
          <a href="/resume.pdf" download className="home-btn-pill-black">Download Resume (PDF)</a>
          <Link href="/" className="home-btn-pill" style={{ background: "var(--home-soft)", color: "var(--home-deep)", border: "2px solid var(--home-accent)" }}>Back to Home</Link>
        </div>
      </div>
    </section>
  );
}

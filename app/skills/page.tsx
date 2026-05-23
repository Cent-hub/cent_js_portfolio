import Link from "next/link";

export default function Skills() {
  const tools = [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Procreate",
    "Figma",
    "Adobe InDesign",
    "Canva Premium",
    "HTML5 & CSS3",
    "JavaScript ES6+",
    "React.js",
    "Next.js",
    "Node.js & Express",
    "Git & GitHub"
  ];

  return (
    <section className="home-section">
      <h1 className="home-section-title">My Skills</h1>
      <div className="home-skills-container" style={{ maxWidth: "800px", margin: "0 auto" }}>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--home-text)", marginBottom: "2.5rem", textAlign: "center" }}>
          Here are the design tools, creative software, and front-end technologies I specialize in to bring projects to life.
        </p>
        <div className="home-skills-cloud" style={{ marginBottom: "3rem" }}>
          {tools.map((tool) => (
            <span key={tool} className="home-skill-pill">
              {tool}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem" }}>
          <Link href="/projects" className="home-btn-pill-black">View My Projects</Link>
          <Link href="/" className="home-btn-pill" style={{ background: "var(--home-soft)", color: "var(--home-deep)", border: "2px solid var(--home-accent)" }}>Back to Home</Link>
        </div>
      </div>
    </section>
  );
}


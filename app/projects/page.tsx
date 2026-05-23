import Link from "next/link";

export default function Projects() {
  const projectList = [
    {
      title: "Chibi Character Series",
      category: "Digital Illustration & Character Design",
      description: "A series of custom chibi characters, blending vibrant digital painting styles with expressive character design elements.",
      tags: ["Procreate", "Photoshop", "Character Design"]
    },
    {
      title: "Flora Identity & Logos",
      category: "Corporate Branding & Graphic Design",
      description: "A modern visual identity design for a boutique plant shop, featuring elegant leaf-inspired iconography and corporate asset layouts.",
      tags: ["Illustrator", "Branding", "Vector Art"]
    },
    {
      title: "Coffee Co. Web Assets",
      category: "UI Design & Vector Components",
      description: "A high-fidelity website layout design in Figma with a full suite of custom vector icons and buttons tailored for an artisan coffee brand.",
      tags: ["Figma", "UI/UX", "Icon Design"]
    }
  ];

  return (
    <section className="home-section">
      <h1 className="home-section-title">My Projects</h1>
      <div className="home-skills-container" style={{ marginBottom: "3rem" }}>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--home-text)", maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          Explore some of my creative design and development projects, ranging from custom illustration work to branding systems and UI layouts.
        </p>
      </div>

      <div className="home-specialties-grid">
        {projectList.map((project) => (
          <div key={project.title} className="home-specialty-card" style={{ width: "100%" }}>
            <span style={{ fontSize: "0.85rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "var(--home-pink)" }}>
              {project.category}
            </span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "auto" }}>
              {project.tags.map((tag) => (
                <span key={tag} className="home-skill-pill" style={{ fontSize: "0.8rem", padding: "0.4rem 1rem" }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", marginTop: "2rem" }}>
        <Link href="/gallery" className="home-btn-pill-black">View Gallery</Link>
        <Link href="/" className="home-btn-pill" style={{ background: "var(--home-soft)", color: "var(--home-deep)", border: "2px solid var(--home-accent)" }}>Back to Home</Link>
      </div>
    </section>
  );
}

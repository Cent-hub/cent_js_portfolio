import Link from "next/link";

export default function Education() {
  const educationList = [
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "Pamantasan ng Lungsod ng San Pablo",
      period: "2020 - 2024",
      description: "Focused on human-computer interaction, web technologies, database management systems, and digital design fundamentals."
    },
    {
      degree: "Senior High School - ICT Track",
      institution: "Technological High School",
      period: "2018 - 2020",
      description: "Acquired early training in fundamental computer programming, basic web page design (HTML/CSS), and graphic designing."
    }
  ];

  return (
    <section className="home-section">
      <h1 className="home-section-title">Education</h1>
      <div className="home-skills-container" style={{ marginBottom: "3rem" }}>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--home-text)", maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          My academic foundation in Information Technology and early focus on digital communication systems.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "2rem", maxWidth: "800px", margin: "0 auto", width: "100%" }}>
        {educationList.map((edu) => (
          <div key={edu.degree} className="home-specialty-card" style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <span style={{ fontSize: "0.85rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "var(--home-pink)" }}>
              {edu.period}
            </span>
            <h3>{edu.degree}</h3>
            <h4 style={{ fontSize: "1.1rem", color: "var(--home-text)", fontFamily: "inherit", fontWeight: "600", margin: "0" }}>{edu.institution}</h4>
            <p style={{ marginTop: "0.5rem" }}>{edu.description}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
        <Link href="/" className="home-btn-pill" style={{ background: "var(--home-soft)", color: "var(--home-deep)", border: "2px solid var(--home-accent)" }}>Back to Home</Link>
      </div>
    </section>
  );
}

import Link from "next/link";

export default function Awards() {
  const awardsList = [
    {
      title: "Outstanding IT Student of the Year",
      issuer: "Creative State University",
      date: "2024",
      description: "Recognized for maintaining academic excellence and making significant design contributions to campus projects."
    },
    {
      title: "Best UI/UX Design - Capstone Project",
      issuer: "College of Information Technology",
      date: "2023",
      description: "Awarded for the interface design and user experience research of the team's mobile-based community service application."
    },
    {
      title: "Digital Illustration Contest - 1st Place",
      issuer: "Arts & Design Guild",
      date: "2022",
      description: "Won first prize for a character design series conveying mental health awareness through whimsical, storytelling chibi art."
    }
  ];

  return (
    <section className="home-section">
      <h1 className="home-section-title">Awards & Honors</h1>
      <div className="home-skills-container" style={{ marginBottom: "3rem" }}>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--home-text)", maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          Key milestones, achievements, and design recognitions I have received throughout my academic and creative path.
        </p>
      </div>

      <div className="home-specialties-grid">
        {awardsList.map((award) => (
          <div key={award.title} className="home-specialty-card" style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <span style={{ fontSize: "0.85rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "var(--home-pink)" }}>
              {award.date}
            </span>
            <h3>{award.title}</h3>
            <h4 style={{ fontSize: "1.05rem", color: "var(--home-text)", fontFamily: "inherit", fontWeight: "600", margin: "0" }}>{award.issuer}</h4>
            <p style={{ marginTop: "0.5rem" }}>{award.description}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
        <Link href="/" className="home-btn-pill" style={{ background: "var(--home-soft)", color: "var(--home-deep)", border: "2px solid var(--home-accent)" }}>Back to Home</Link>
      </div>
    </section>
  );
}

import Link from "next/link";

export default function Hobbies() {
  const hobbyList = [
    {
      title: "Digital Illustration & Sketching",
      description: "Spending hours drawing on Procreate, experimenting with different brush textures, shading, and cartoon styles."
    },
    {
      title: "Exploring Creative Layouts",
      description: "Mocking up beautiful interfaces, analyzing web layouts, and finding inspiration from typography and branding systems."
    },
    {
      title: "Gaming & Pop Culture",
      description: "Diving into stylized games, appreciating pixel art, character designs, and anime/chibi culture."
    }
  ];

  return (
    <section className="home-section">
      <h1 className="home-section-title">My Hobbies</h1>
      <div className="home-skills-container" style={{ marginBottom: "3rem" }}>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--home-text)", maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          Outside of coding and design projects, here are the hobbies and interests that keep me inspired and creative.
        </p>
      </div>

      <div className="home-specialties-grid">
        {hobbyList.map((hobby) => (
          <div key={hobby.title} className="home-specialty-card" style={{ width: "100%" }}>
            <h3>{hobby.title}</h3>
            <p>{hobby.description}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
        <Link href="/" className="home-btn-pill" style={{ background: "var(--home-soft)", color: "var(--home-deep)", border: "2px solid var(--home-accent)" }}>Back to Home</Link>
      </div>
    </section>
  );
}

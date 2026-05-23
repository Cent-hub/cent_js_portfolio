import Link from "next/link";
import Image from "next/image";

export default function Gallery() {
  const galleryItems = [
    {
      src: "/assets/images/gallery_placeholder.png",
      alt: "Creative Illustration Showcase",
      title: "Illustration Showcase",
      desc: "Vibrant and whimsical digital artwork collection."
    },
    {
      src: "/assets/images/bg_dark_pink.png",
      alt: "Aesthetic Abstract Background",
      title: "Color & Mood Explorations",
      desc: "Abstract gradients exploring soft and bold pink hues."
    },
    {
      src: "/assets/images/skills_placeholder.png",
      alt: "Design Process & Tools",
      title: "Process & Compositions",
      desc: "Visual layouts created during software training sessions."
    }
  ];

  return (
    <section className="home-section">
      <h1 className="home-section-title">Gallery</h1>
      <div className="home-skills-container" style={{ marginBottom: "3rem" }}>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--home-text)", maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          A visual collection of my illustrations, designs, digital sketches, and abstract layout experiments.
        </p>
      </div>

      <div className="home-specialties-grid">
        {galleryItems.map((item) => (
          <div key={item.title} className="home-specialty-card" style={{ width: "100%", padding: "1.5rem" }}>
            <div style={{ position: "relative", width: "100%", height: "220px", borderRadius: "12px", overflow: "hidden", marginBottom: "1.2rem", background: "var(--home-soft)" }}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <h3 style={{ fontSize: "1.3rem", marginBottom: "0.25rem" }}>{item.title}</h3>
            <p style={{ fontSize: "0.9rem" }}>{item.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
        <Link href="/" className="home-btn-pill" style={{ background: "var(--home-soft)", color: "var(--home-deep)", border: "2px solid var(--home-accent)" }}>Back to Home</Link>
      </div>
    </section>
  );
}


import Script from "next/script";
import Link from "next/link";
import "@/public/assets/css/home.css";

export default function Home() {
  return (
    <div className="home-container">
      {/* Dynamic Theme Script */}
      <Script src="/assets/js/theme.js" strategy="lazyOnload" />

      {/* Scrollable Layout Content */}
      <main className="home-main-scroll">
        
        {/* HERO SECTION */}
        <section className="home-hero-new">
          <div className="home-hero-bg-text">CENT</div>
          
          <div className="home-hero-content-layer">
            <div className="home-hero-top-tagline">
              PASSIONATE IT FOR CREATIVE IDEAS
            </div>
            
            <div className="home-hero-main-layout">
              <div className="home-hero-left">
                
              
              </div>
              

            </div>
          </div>
        </section>

        {/* SPECIALTIES SECTION */}
        <section className="home-section">
          <h2 className="home-section-title">Creative Specialties</h2>
          <div className="home-specialties-grid">
            
            <div className="home-specialty-card">

              <h3>Digital Illustration</h3>
              <p>Character concepts, customized digital portraits, and storybook-style art. Combining hand-drawn sensitivity with professional digital mediums to convey depth and emotion.</p>
            </div>

            <div className="home-specialty-card">

              <h3>Brand & Graphic Design</h3>
              <p>Designing modern logo layouts, elegant typography systems, corporate assets, and cohesive visual identities that make brands stand out in print and digital formats.</p>
            </div>

            <div className="home-specialty-card">

              <h3>UI/UX & Visual Assets</h3>
              <p>Crafting wireframes, designing high-fidelity layouts in Figma, and creating custom icons and interface assets centered around fluid, beautiful user experiences.</p>
            </div>

          </div>
        </section>

        {/* SKILLS CLOUD SECTION */}
        <section className="home-section">
          <h2 className="home-section-title">Tools & Software</h2>
          <div className="home-skills-container">
            <div className="home-skills-cloud">
              <span className="home-skill-pill">Adobe Photoshop</span>
              <span className="home-skill-pill">Adobe Illustrator</span>
              <span className="home-skill-pill">Procreate</span>
              <span className="home-skill-pill">Figma</span>
              <span className="home-skill-pill">Adobe InDesign</span>
              <span className="home-skill-pill">Canva Premium</span>
              <span className="home-skill-pill">HTML5 & CSS3</span>
              <span className="home-skill-pill">JavaScript ES6+</span>
            </div>
          </div>
        </section>

        {/* CALL TO ACTION BLOCK */}
        <section className="home-cta-block">
          <h2>Let's build something beautiful together.</h2>
          <p>Whether you have a fully formed concept or just the spark of an idea, I can help bring it to life with custom visuals and layouts.</p>
          <Link href="/contact" className="home-btn-pill">Get In Touch</Link>
        </section>

      </main>

      
    </div>
  );
}

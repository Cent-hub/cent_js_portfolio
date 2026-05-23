import Link from "next/link";
import Image from "next/image";
import "@/public/assets/css/home.css";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="home-container">


{/* Header Navigation */}
<header className="home-header">
  <Link href="/" className="home-logo">Cent</Link>
  <nav className="home-nav">
    <Link href="/">Home</Link>
    <Link href="/about">About Me</Link>
    <Link href="/skills">Skills</Link>
    <Link href="/projects">Projects</Link>
    <Link href="/hobbies">Hobbies</Link>
    <Link href="/education">Education</Link>
    <Link href="/awards">Awards</Link>
    <Link href="/resume">Resume</Link>
    <Link href="/gallery">Gallery</Link>
  </nav>
  <div className="home-header-right">
    <button className="theme-toggle">Theme</button>
    <Link href="/contact" className="home-mail-btn" title="Contact Me">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    </Link>
  </div>
</header>

      {/* Page Content */}
      <main className="home-main-scroll">
        {children}
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <div className="home-footer-links">
          <Link href="/about">About Me</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/hobbies">Hobbies</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <p className="home-footer-copyright">
          &copy; {new Date().getFullYear()} Cent Portfolio. All rights reserved. Crafted with passion.
        </p>
      </footer>
    </div>
  );
}

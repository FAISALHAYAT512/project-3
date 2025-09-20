import Link from "next/link";

export default function HomePage() {
  return (
    <main className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Welcome to Project 3</h1>
          <h2>By <span className="highlight">Faisal Hayat</span></h2>
          <p>
            A modern Next.js project designed with clean UI, 
            connecting <b>Home</b>, <b>About</b>, and <b>Contact</b> pages.
          </p>

          <div className="hero-buttons">
            <Link href="/about" className="btn about-btn">About Me</Link>
            <Link href="/contact" className="btn contact-btn">Contact Me</Link>
          </div>
        </div>

        <div className="hero-image">
          <img src="/faisal.jpg" alt="Faisal Hayat" />
        </div>
      </section>
    </main>
  );
}

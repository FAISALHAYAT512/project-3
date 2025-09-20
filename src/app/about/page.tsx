export default function AboutPage() {
  return (
    <main>
      <section className="about-hero">
        <h1>About Me</h1>
        <p>Discover who I am and what I do.</p>
      </section>

      <section className="about-content">
        <div className="profile-pic">
          <img src="/faisal.jpg" alt="Faisal Hayat" />
        </div>
        <div className="bio">
          <h2>Hi, I’m Faisal Hayat 👋</h2>
          <p>
            I am a passionate student of <strong>International Relations</strong> 
            and a tech enthusiast who is learning <strong>Next.js</strong> and modern web development.  
            My goal is to become a <strong>top AI website & app developer</strong> from Pakistan 🌍.
          </p>
          <p>
            Alongside academics, I also manage my family’s agricultural business and 
            aim to merge <em>tradition with technology</em> to create innovative solutions.
          </p>
        </div>
      </section>

      <section className="about-stats">
        <h2>Quick Facts</h2>
        <div className="stats-grid">
          <div className="stat-box">
            <h3>🎓</h3>
            <p>BS International Relations</p>
          </div>
          <div className="stat-box">
            <h3>💻</h3>
            <p>Next.js & AI Learner</p>
          </div>
          <div className="stat-box">
            <h3>🌾</h3>
            <p>Landlord & Farmer</p>
          </div>
          <div className="stat-box">
            <h3>🚀</h3>
            <p>Future Global Innovator</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ContactPage() {
  return (
    <main>
      <section className="contact-hero">
        <h1>Contact Me</h1>
        <p>Get in touch with me through email, phone, or WhatsApp 📩</p>
      </section>

      <section className="contact-info">
        <div className="info-box">
          <h3>📧 Email</h3>
          <a href="mailto:faisalhayath98@gmail.com">faisalhayath98@gmail.com</a>
        </div>
        <div className="info-box">
          <h3>📞 Phone</h3>
          <a href="tel:+923411094193">0341-1094193</a>
        </div>
        <div className="info-box">
          <h3>💬 WhatsApp</h3>
          <a
            href="https://wa.me/923411094193"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>

      <section className="contact-form">
        <h2>Send Me a Message</h2>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows={5} required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
    </main>
  );
}

import { useState } from "react";

export default function Contact() {
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setTimeout(() => {
      e.target.reset();
      alert("Message sent successfully!");
      setSending(false);
    }, 500);
  };

  return (
    <section id="contact" className="section section-contact">
      <div className="panel contact-panel" data-reveal="zoom">
        <div className="section-head centered" data-reveal="up">
          <p className="eyebrow">Contact</p>
          <h2>
            Let&apos;s <span>Connect</span>
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="contact-form" data-reveal="left" data-delay="80">
          <input name="name" placeholder="Your Name" required data-reveal="right" data-delay="120" />
          <input name="email" type="email" placeholder="Your Email" required data-reveal="left" data-delay="170" />
          <textarea name="message" rows="4" placeholder="Your Message" required data-reveal="clip" data-delay="220" />
          <button type="submit" className="btn btn-block" disabled={sending} data-reveal="pop" data-delay="260">
            {sending ? "Sending..." : "Send Message"}
          </button>
        </form>

        <p className="contact-note" data-reveal="up" data-delay="300">
          Open to Full Stack Developer opportunities
        </p>
      </div>
    </section>
  );
}

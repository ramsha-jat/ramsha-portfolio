"use client";
import { useState } from "react";
import FadeIn from "./FadeIn";
import { portfolioData } from "../data/portfolio";
import { ShieldCheck } from "lucide-react";

export default function Contact() {
  const { email, linkedin, github, ieee } = portfolioData;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Secure Transmission from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nPayload:\n${form.message}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" style={{ padding: "100px 5%", background: "var(--bg)" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.8rem)", fontWeight: 700, letterSpacing: -1, color: "#ffffff", marginBottom: "1rem" }}>
            Let&apos;s build intelligent systems that scale.
          </h2>
          <p style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--green)", fontFamily: "var(--font-mono, monospace)", fontSize: "0.85rem", letterSpacing: 1 }}>
            <ShieldCheck size={14} /> Secure, encrypted channel to my professional inbox
          </p>
        </div>
      </FadeIn>

      {/* Quick Links (No Phone) */}
      <div className="contact-info-row">
        <a href={`mailto:${email}`} className="contact-info-tag">EMAIL</a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="contact-info-tag">LINKEDIN</a>
        <a href={github} target="_blank" rel="noopener noreferrer" className="contact-info-tag">GITHUB</a>
        <a href={ieee} target="_blank" rel="noopener noreferrer" className="contact-info-tag">IEEE</a>
      </div>

      <FadeIn delay={0.2}>
        <div className="contact-terminal">
          {/* Terminal Top Bar */}
          <div className="terminal-top-bar">
            <div className="terminal-dot" style={{ background: "#ff5f57" }}></div>
            <div className="terminal-dot" style={{ background: "#ffbd2e" }}></div>
            <div className="terminal-dot" style={{ background: "#28c840" }}></div>
            <span style={{ marginLeft: "1rem", fontFamily: "var(--font-mono, monospace)", fontSize: "0.75rem", color: "var(--muted)" }}>
              sys.contact_form — secure_channel
            </span>
          </div>

          {/* Terminal Body / Form */}
          <div className="terminal-body">
            <form onSubmit={handleSubmit}>
              <div className="term-input-group">
                <label className="term-label">&gt; sys.name (Identification)</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="term-input"
                  placeholder="Enter your name..."
                />
              </div>

              <div className="term-input-group">
                <label className="term-label">&gt; sys.email (Routing Address)</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="term-input"
                  placeholder="Enter your email..."
                />
              </div>

              <div className="term-input-group">
                <label className="term-label">&gt; sys.payload (Data Transmission)</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  className="term-textarea"
                  placeholder="Initialize highly secure data transmission..."
                />
              </div>

              <button type="submit" className="term-btn">
                {sent ? "TRANSMISSION SENT ✓" : "INITIATE SECURE TRANSMISSION"}
              </button>
            </form>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
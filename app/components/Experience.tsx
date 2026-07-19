"use client";
import FadeIn from "./FadeIn";
import { portfolioData } from "../data/portfolio";

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" style={{ padding: "100px 5%", background: "var(--bg)" }}>
      <FadeIn>
        {/* Centered Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.8rem)", fontWeight: 700, letterSpacing: -1, color: "#ffffff", marginBottom: "0.75rem" }}>
            Professional <span style={{ color: "var(--green)" }}>Path</span>
          </h2>
          <p style={{ color: "var(--muted)", fontFamily: "var(--font-mono, monospace)", fontSize: "0.85rem", letterSpacing: 1 }}>
            My career journey and technical roles
          </p>
        </div>
      </FadeIn>

      {/* Timeline Container */}
      <div className="timeline-container">
        {/* Vertical Line */}
        <div className="timeline-line" />
        
        {experience.map((item, i) => (
          <FadeIn key={`${item.company}-${i}`} delay={i * 0.1}>
            <div className="timeline-item">
              {/* Dot */}
              <div className="timeline-dot" />
              
              {/* Card */}
              <div className="timeline-card">
                <span className="timeline-date">{item.date}</span>
                <h3 className="timeline-role">{item.role}</h3>
                <span className="timeline-company">{item.company}</span>
                
                <ul className="timeline-points">
                  {item.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
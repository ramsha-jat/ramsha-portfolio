"use client";
import FadeIn from "./FadeIn";
import { GraduationCap, HeartHandshake } from "lucide-react";

export default function Education() {
  const education = [
    {
      degree: "Masters in Computer Science (CGPA 3.88/4)",
      school: "Fast National University Karachi",
      date: "2025-2027",
      coursework: "Relevant Coursework: Theory of Computation, Agentic AI, Advance Algorithm Analysis, Theory of Programming Languages, Natural Language Processing, Research Methodology"
    },
    {
      degree: "Bachelor of Science in Computer Science (CGPA 3.3/4)",
      school: "Sukkur Institute of Business Administration",
      date: "2019-2023",
      coursework: "Relevant Coursework: Machine Learning, Data Science, NLP, Image Processing, Artificial Intelligence, Leadership And Management"
    }
  ];

  const volunteering = [
    {
      role: "Volunteer at Women’s Empowerment promoting Girls Education",
      org: "Mentoring & Advocacy",
      desc: "Engaged in mentoring and advocacy efforts to empower young women to pursue their educational goals and break barriers. Contributed to workshops, fundraisers, and outreach programs to raise awareness and support for girls’ education initiatives."
    },
    {
      role: "Active Member of Human Rights Watch Advocacy and Protection",
      org: "Campaigns & Awareness",
      desc: "Actively engaged in campaigns, events, and awareness initiatives to amplify the voices of those impacted by injustice and drive meaningful change. Collaborated with a diverse team of professionals to further the organization’s mission of protecting and advancing human rights."
    },
    {
      role: "MS Office Trainer",
      org: "Professional Development",
      desc: "Developed and delivered comprehensive training materials on various Word functionalities, from formatting and document management to advanced features. Empowered learners with practical skills and tips to boost productivity and efficiency in using Microsoft Word for professional and personal tasks."
    }
  ];

  return (
    <section id="education" style={{ padding: "100px 5%", background: "var(--bg)" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.8rem)", fontWeight: 700, letterSpacing: -1, color: "#ffffff", marginBottom: "0.75rem" }}>
            Education & <span style={{ color: "var(--green)" }}>Volunteering</span>
          </h2>
          <p style={{ color: "var(--muted)", fontFamily: "var(--font-mono, monospace)", fontSize: "0.85rem", letterSpacing: 1 }}>
            Academic background and community leadership
          </p>
        </div>
      </FadeIn>

      <div className="edu-volunteer-grid">
        {/* Education Column */}
        <FadeIn delay={0.1}>
          <div>
            <h3 className="grid-section-title">
              <GraduationCap size={20} color="var(--green)" /> Education
            </h3>
            {education.map((edu, i) => (
              <div key={i} className="info-card">
                <div className="card-header">{edu.degree}</div>
                <div className="card-subheader">{edu.school}</div>
                <span className="card-date">{edu.date}</span>
                <p className="card-details">{edu.coursework}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Volunteering Column */}
        <FadeIn delay={0.2}>
          <div>
            <h3 className="grid-section-title">
              <HeartHandshake size={20} color="var(--cyan)" /> Volunteering & Leadership
            </h3>
            {volunteering.map((vol, i) => (
              <div key={i} className="info-card">
                <div className="card-header">{vol.role}</div>
                <div className="card-subheader">{vol.org}</div>
                <p className="card-details" style={{ marginTop: "0.5rem" }}>{vol.desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
"use client";
import FadeIn from "./FadeIn";
import { portfolioData } from "../data/portfolio";
import Link from "next/link";
import { Terminal, ArrowUpRight } from "lucide-react";

interface Project {
  title: string;
  slug: string;
  desc: string;
  tags: string[];
}

export default function Projects() {
  const { projects } = portfolioData as { projects: Project[] };

  return (
    <section id="projects" style={{ padding: "100px 5%", background: "var(--bg2)" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.8rem)", fontWeight: 700, color: "#ffffff", letterSpacing: -1, marginBottom: "0.75rem" }}>
            Featured <span style={{ color: "var(--green)" }}>Projects</span>
          </h2>
          <p style={{ color: "var(--muted)", fontFamily: "var(--font-mono, monospace)", fontSize: "0.85rem", letterSpacing: 1 }}>
            Recent work in AI and System Architecture
          </p>
        </div>
      </FadeIn>

      {/* 3-Column Grid Layout */}
      <div className="projects-grid">
        {projects.map((project, i) => (
          <FadeIn key={project.title} delay={i * 0.1}>
            {/* Wrapper to force height stretch */}
            <div className="grid-item-stretch">
              <Link href={`/projects/${project.slug}`} className="project-card-link">
                <div className="project-card">
                  <div>
                    {/* Top Icon Row */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                      <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: "rgba(0,255,136,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Terminal size={20} color="var(--green)" />
                      </div>
                      <ArrowUpRight size={20} color="var(--muted)" />
                    </div>

                    {/* Content */}
                    <h3 style={{ fontSize: "1.2rem", fontWeight: 600, color: "var(--text)", marginBottom: "0.75rem" }}>{project.title}</h3>
                    <p style={{ fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.6, marginBottom: "1.5rem" }}>{project.desc}</p>
                  </div>
                  
                  {/* Tags Pinned to Bottom */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "auto" }}>
                    {project.tags.map((tag) => (
                      <span key={tag} style={{ 
                        fontFamily: "var(--font-mono, monospace)", 
                        fontSize: "0.65rem", 
                        color: "var(--cyan)", 
                        background: "rgba(0,212,255,0.08)", 
                        padding: "0.3rem 0.6rem", 
                        borderRadius: "4px", 
                        letterSpacing: 1,
                        border: "1px solid rgba(0,212,255,0.15)"
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
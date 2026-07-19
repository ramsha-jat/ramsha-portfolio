"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { portfolioData } from "../../data/portfolio";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default function ProjectDetail() {
  const params = useParams();
  const slug = params.slug as string;
  
  const project = portfolioData.projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div style={{ padding: "100px 5%", textAlign: "center" }}>
        <h1 style={{ color: "var(--text)" }}>Project not found</h1>
        <Link href="/#projects" style={{ color: "var(--green)", marginTop: "1rem", display: "inline-block" }}>
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", paddingTop: "120px", paddingBottom: "60px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 5%" }}>
        
        {/* Back Link */}
        <Link 
          href="/#projects" 
          style={{ 
            display: "inline-flex", 
            alignItems: "center", 
            gap: "0.5rem", 
            color: "var(--muted)", 
            fontFamily: "var(--font-mono, monospace)", 
            fontSize: "0.85rem", 
            marginBottom: "3rem",
            textDecoration: "none"
          }}
        >
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        {/* Header Section */}
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, color: "#ffffff", lineHeight: 1.2, marginBottom: "1.5rem" }}>
            {project.title}
          </h1>
          
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.5rem" }}>
            {project.tags.map((tag) => (
              <span key={tag} style={{ 
                fontFamily: "var(--font-mono, monospace)", 
                fontSize: "0.75rem", 
                color: "var(--green)", 
                background: "rgba(0,255,136,0.08)", 
                padding: "0.5rem 1rem", 
                borderRadius: "4px", 
                border: "1px solid rgba(0,255,136,0.2)"
              }}>
                {tag}
              </span>
            ))}
          </div>

          <p style={{ fontSize: "1.1rem", color: "var(--muted)", lineHeight: 1.8 }}>
            {project.desc}
          </p>
        </div>

        <div style={{ height: "1px", background: "var(--border)", margin: "3rem 0" }} />

        {/* Problem & Solution Section */}
        <div style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--text)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ color: "var(--green)", fontFamily: "var(--font-mono, monospace)", fontSize: "1rem" }}>01.</span> 
            The Problem & Solution
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "1rem" }}>
            {project.problem || "Details about the problem and solution will go here. Update your data file to include a 'problem' field."}
          </p>
        </div>

        {/* Architecture Section */}
        <div style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--text)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ color: "var(--cyan)", fontFamily: "var(--font-mono, monospace)", fontSize: "1rem" }}>02.</span> 
            Architecture
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "1rem" }}>
            {project.architecture || "Details about the architecture and technical implementation will go here. Update your data file to include an 'architecture' field."}
          </p>
        </div>

        {/* Source Link */}
        {project.link && (
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ 
              display: "inline-flex", 
              alignItems: "center", 
              gap: "0.5rem", 
              color: "#000000", 
              background: "var(--green)",
              fontFamily: "var(--font-mono, monospace)", 
              fontSize: "0.9rem",
              fontWeight: 700,
              textDecoration: "none",
              padding: "0.85rem 1.5rem",
              borderRadius: "6px",
              transition: "all 0.2s"
            }}
          >
            View Source <ExternalLink size={16} />
          </a>
        )}
      </div>
    </div>
  );
}
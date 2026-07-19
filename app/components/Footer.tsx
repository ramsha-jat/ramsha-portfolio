"use client";
import { portfolioData } from "../data/portfolio";

export default function Footer() {
  const { email, linkedin, github, ieee } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)" }}>
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          RAMSHA JAT
        </div>
        
        {/* Links */}
        <div className="footer-links">
          <a href={`mailto:${email}`} className="footer-link">Email</a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
          <a href={github} target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
          <a href={ieee} target="_blank" rel="noopener noreferrer" className="footer-link">IEEE</a>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        © {year} Ramsha Jat · Designed & Built with Next.js · All Rights Reserved
      </div>
    </footer>
  );
}
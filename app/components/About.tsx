"use client";
import FadeIn from "./FadeIn";
import { ArrowDownRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" style={{ padding: "100px 5%", background: "var(--bg2)" }}>
      {/* Bio Card Moved Here from Hero */}
      <FadeIn delay={0.1}>
        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <div className="bio-card">
            <div className="bio-card-text">
              I’m an AI Engineer and Full-Stack AI Developer focused on building scalable, production-ready AI systems that solve real-world problems. With a Master’s degree in Computing Science (Multimedia) from the University of Alberta (GPA 3.8/4.0), I specialize in Artificial Intelligence, Computer Vision, and Human-Centered Systems.
              <br /><br />
              My mission is to build AI-driven systems and scalable products that bridge innovation with real-world impact.
            </div>
            <div style={{ textAlign: "center" }}>
              <a href="#experience" onClick={(e) => { e.preventDefault(); document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-learn-more">
                Learn more about me <ArrowDownRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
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
              I’m an AI Engineer and Full-Stack AI Developer specializing in Generative AI, Large Language Models (LLMs), Computer Vision, and intelligent automation. Currently pursuing a Master's in Computer Science (CGPA: 3.88/4.0) at FAST National University Karachi, I build scalable, production-ready AI solutions that combine cutting-edge research with real-world impact. My expertise spans Retrieval-Augmented Generation (RAG), AI agents, conversational AI, NLP, deep learning, and cloud-native applications, with a passion for creating intelligent systems that are secure, efficient, and user-centric.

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
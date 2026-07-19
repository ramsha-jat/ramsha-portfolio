"use client";
import FadeIn from "./FadeIn";
import { portfolioData } from "../data/portfolio";

// Import only stable, verified icons from react-icons
import { 
  SiPython, SiTensorflow, SiFastapi, SiScikitlearn, SiOpencv, 
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiPytorch, 
  SiDocker, SiKubernetes
} from "react-icons/si";

// Import fallback icons from lucide-react for tools not in Si
import { Code, Cloud, FileJson, Link2, Sparkles } from "lucide-react";

// --- Official Tech Logo Mapping ---
const techIconMap: { [key: string]: any } = {
  "Python": SiPython,
  "TensorFlow": SiTensorflow,
  "FastAPI": SiFastapi,
  "Scikit-Learn": SiScikitlearn,
  "OpenCV": SiOpencv,
  "React": SiReact,
  "Next.js": SiNextdotjs,
  "TypeScript": SiTypescript,
  "JavaScript": SiJavascript,
  "PyTorch": SiPytorch,
  "Docker": SiDocker,
  "Kubernetes": SiKubernetes,
  "OpenAI": Sparkles,
  // Fallbacks for missing Si icons
  "AWS": Cloud, 
  "OpenAPI": FileJson,
  "LangChain": Link2,
};

export default function Expertise() {
  const { expertise, techs } = portfolioData;
  
  // Split techs into two halves for opposite rows
  const midIndex = Math.ceil(techs.length / 2);
  const row1Techs = [...techs.slice(0, midIndex), ...techs.slice(0, midIndex)]; 
  const row2TechsOriginal = techs.slice(midIndex).reverse();
  const row2Techs = [...row2TechsOriginal, ...row2TechsOriginal]; 

  return (
    <section id="expertise" style={{ padding: "100px 5%", background: "var(--bg)" }}>
      <FadeIn>
        <h2 style={{ textAlign: "center", fontSize: "clamp(1.8rem,3vw,2.8rem)", fontWeight: 700, letterSpacing: -1, color: "#ffffff", marginBottom: "3rem" }}>
          Core <span style={{ color: "#ffffff" }}>Expertise</span>
        </h2>
      </FadeIn>

      {/* Centered Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", marginBottom: "4rem", maxWidth: "1000px", margin: "0 auto 4rem auto" }}>
        {expertise.map((item, i) => (
          <FadeIn key={item.title} delay={i * 0.07}>
            <ExpertiseCard title={item.title} desc={item.desc} />
          </FadeIn>
        ))}
      </div>

      {/* Two-Row Opposite Direction Marquee */}
      <div className="marquee-container">
        {/* Row 1: Moving Left */}
        <div className="marquee-row marquee-row-1">
          {row1Techs.map((tech, i) => {
            const Icon = techIconMap[tech] || Code; // Fallback to generic code icon if not in map
            return (
              <div key={`r1-${i}`} className="tech-box">
                <div className="tech-icon-wrapper" style={{ color: "var(--green)" }}>
                  <Icon size={24} />
                </div>
                <span className="tech-name">{tech}</span>
              </div>
            );
          })}
        </div>

        {/* Row 2: Moving Right */}
        <div className="marquee-row marquee-row-2">
          {row2Techs.map((tech, i) => {
            const Icon = techIconMap[tech] || Code;
            return (
              <div key={`r2-${i}`} className="tech-box">
                <div className="tech-icon-wrapper" style={{ color: "var(--cyan)" }}>
                  <Icon size={24} />
                </div>
                <span className="tech-name">{tech}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ExpertiseCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div
      style={{
        background: "var(--surface)", 
        border: "1px solid var(--border)",
        padding: "2rem",
        transition: "all 0.3s",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        borderRadius: "16px", 
        height: "100%",
        boxSizing: "border-box",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(0,255,136,0.3)";
        el.style.transform = "translateY(-4px)";
        (el.querySelector(".exp-bar") as HTMLElement).style.transform = "scaleX(1)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--border)";
        el.style.transform = "translateY(0)";
        (el.querySelector(".exp-bar") as HTMLElement).style.transform = "scaleX(0)";
      }}
    >
      <div className="exp-bar" style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: "linear-gradient(90deg, var(--green), var(--cyan))",
        transform: "scaleX(0)", transformOrigin: "left", transition: "transform 0.3s",
      }} />
      
      <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem" }}>
        {title}
      </div>
      <div style={{ fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.7 }}>{desc}</div>
    </div>
  );
}
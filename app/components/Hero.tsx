"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolio";
import { ArrowRight, Briefcase } from "lucide-react";
import Image from "next/image";

// --- Counter Component for Stats ---
function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !animated.current) {
          animated.current = true;
          let cur = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const iv = setInterval(() => {
            cur = Math.min(cur + step, target);
            setVal(cur);
            if (cur >= target) clearInterval(iv);
          }, 40);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="stat-number">
      {val}<span className="stat-suffix">{suffix}</span>
    </span>
  );
}

// --- Hero Component ---
export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const charIdx = useRef(0);
  const heroRef = useRef<HTMLElement>(null);
  const { roles: typingRoles } = portfolioData;

  const roleChips = ["AI Engineer", "Researcher Bioinformatics", "AI Systems Builder"];
  
  const stats = [
    { value: 2, suffix: "+", label: "YEARS EXP" },
    { value: 8, suffix: "+", label: "PROJECTS" },
    { value: 1, suffix: "", label: "PUBLICATIONS" },
  ];

  useEffect(() => {
    const current = typingRoles[roleIdx];
    let timer: ReturnType<typeof setTimeout>;
    if (!deleting && charIdx.current < current.length) {
      timer = setTimeout(() => { charIdx.current++; setDisplayText(current.slice(0, charIdx.current)); }, 80);
    } else if (!deleting && charIdx.current === current.length) {
      timer = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx.current > 0) {
      timer = setTimeout(() => { charIdx.current--; setDisplayText(current.slice(0, charIdx.current)); }, 40);
    } else {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % typingRoles.length);
    }
    return () => clearTimeout(timer);
  }, [displayText, deleting, roleIdx, typingRoles]);

  useEffect(() => {
    const heroElement = heroRef.current;
    if (!heroElement) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = heroElement.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      heroElement.style.setProperty('--torch-x', `${x}px`);
      heroElement.style.setProperty('--torch-y', `${y}px`);
    };

    heroElement.addEventListener("mousemove", handleMouseMove);
    return () => heroElement.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className="hero-section"
    >
      <div className="hero-torch" />

      <div className="hero-centered" style={{ position: "relative", zIndex: 2 }}>
        
        {/* Circular Avatar Image */}
                <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="hero-avatar-circle"
        >
          <Image 
            src="/profile.png" // Make sure this matches your filename in the public folder
            alt="Ramsha Jat" 
            width={150} 
            height={150} 
            style={{ objectFit: 'cover' }} 
            priority // Loads the image faster since it's at the top of the page
          />
        </motion.div>
        {/* Professional Profile Capsule */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.1 }}
          className="tagline-capsule"
        >
          <span className="breathing-dot" />
          PROFESSIONAL PROFILE
        </motion.div>

        {/* Name */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.3 }}
          style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)", fontWeight: 700, color: "#ffffff", lineHeight: 1.05, margin: 0 }}
        >
          Ramsha Jat
        </motion.h1>

        {/* Role Chips */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.5 }}
          className="role-chips-wrapper"
        >
          {roleChips.map((role) => (
            <span key={role} className="role-chip">{role}</span>
          ))}
        </motion.div>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.6 }}
          style={{ color: "var(--muted)", fontSize: "1.05rem", lineHeight: 1.8, maxWidth: "600px", marginTop: 0, marginBottom: 0 }}
        >
          I build production-ready AI systems, intelligent automation platforms, and scalable full-stack applications that transform complex ideas into real-world impact.
        </motion.p>

        {/* Typing Subtext */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.7 }}
          style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "0.9rem", color: "var(--cyan)", minHeight: "1.5em", marginTop: "1rem" }}
        >
          {displayText}
          <span className="animate-blink" style={{ display: "inline-block", width: 2, height: "1em", background: "var(--green)", verticalAlign: "middle", marginLeft: 3 }} />
        </motion.div>

        {/* Primary CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.9 }}
          className="hero-buttons"
        >
          <div className="btn-cta-primary-wrapper">
            <a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-cta-primary">
              View Projects <ArrowRight size={16} />
            </a>
          </div>

          <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-cta-secondary">
            Book a Meeting
          </a>
        </motion.div>

        {/* View Professional Profile Capsule */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
        >
          <a href="#experience" onClick={(e) => { e.preventDefault(); document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" }); }} className="view-profile-capsule">
            <Briefcase size={12} /> VIEW PROFESSIONAL PROFILE
          </a>
        </motion.div>

        {/* Animated Stats Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="hero-stats"
        >
          {stats.map((s) => (
            <div key={s.label} className="hero-stat-item">
              <Counter target={s.value} suffix={s.suffix} />
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
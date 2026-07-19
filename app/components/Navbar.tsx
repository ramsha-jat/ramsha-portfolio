"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Terminal } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

interface NavbarProps {
  toggleTerminal: () => void;
}

export default function Navbar({ toggleTerminal }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("#hero");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 100;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const section = document.querySelector(NAV_LINKS[i].href);
        if (section && (section as HTMLElement).offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].href);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* FIX: Added x: "-50%" to Framer Motion to prevent centering override clash */}
      <motion.nav
        initial={{ y: -80, x: "-50%" }}
        animate={{ y: 0, x: "-50%" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="nav-capsule"
      >
        <button 
          onClick={() => handleNavClick("#hero")} 
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center" }}
          aria-label="Go to Home"
        >
          <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "1rem", color: "var(--green)", fontWeight: 700, letterSpacing: 1 }}>
            R<span style={{ color: "var(--cyan)" }}>.J</span>
          </span>
        </button>

        <div className="nav-divider" />

        {NAV_LINKS.map((link) => (
          <button
            key={link.href}
            onClick={() => handleNavClick(link.href)}
            className={`nav-pill ${activeSection === link.href ? "active" : ""}`}
          >
            {link.label}
          </button>
        ))}

        <div className="nav-divider" />

        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <button onClick={toggleTerminal} className="nav-pill" aria-label="Open Terminal" style={{ padding: "0.4rem", display: "flex", alignItems: "center" }}>
            <Terminal size={16} />
          </button>

          {mounted && (
            <button onClick={toggleTheme} className="nav-pill" aria-label="Toggle Theme" style={{ padding: "0.4rem", display: "flex", alignItems: "center" }}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}
        </div>
      </motion.nav>
    </>
  );
}
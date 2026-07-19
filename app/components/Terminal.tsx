"use client";
import { useState } from "react";
import { X } from "lucide-react";

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Terminal({ isOpen, onClose }: TerminalProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["Welcome to sys.console. Type 'help' for commands."]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    let response = "";
    switch (input.toLowerCase().trim()) {
      case "help":
        response = "Available commands: help, about, contact, clear";
        break;
      case "about":
        response = "AI Engineer from Karachi, Pakistan.";
        break;
      case "contact":
        response = "Email: ramshajat3@gmail.com";
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      default:
        response = `Command not found: ${input}`;
    }

    setHistory([...history, `> ${input}`, response]);
    setInput("");
  };

  if (!isOpen) return null;

  return (
    <div className="terminal-overlay">
      <div className="terminal-header">
        <span>sys.console — [REMOTE_CHANNEL]</span>
        <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer" }} aria-label="Close Terminal">
          <X size={18} />
        </button>
      </div>
      <div style={{ flex: 1, overflowY: "auto", marginBottom: "1rem", fontSize: "0.85rem", lineHeight: 1.6 }}>
        {history.map((line, i) => (
          <div key={i} style={{ color: line.startsWith(">") ? "var(--green)" : "var(--text)", whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
            {line}
          </div>
        ))}
      </div>
      <form onSubmit={handleCommand} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <span style={{ color: "var(--cyan)" }}>❯</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
          style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "var(--text)", fontFamily: "var(--font-mono, monospace)", fontSize: "0.85rem" }}
        />
      </form>
    </div>
  );
}
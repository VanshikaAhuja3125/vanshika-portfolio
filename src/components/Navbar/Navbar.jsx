import { useState, useEffect } from "react";
import { useC } from "../../theme/ThemeContext";
import { scrollTo } from "../../utils/scrollTo";

const LINKS = ["Work", "Skills", "Experience", "Contact"];

export default function Navbar({ dark, setDark }) {
  const C = useC();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 48px",
      background: scrolled
        ? (dark ? "rgba(8,8,8,.94)" : "rgba(250,250,248,.94)")
        : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom:   scrolled ? `1px solid ${C.border}` : "none",
      transition: "all .3s",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: 64,
    }}>
      <span style={{ fontSize: 18, fontWeight: 900, color: C.white, letterSpacing: -1 }}>
        VA<span style={{ color: C.lav }}>.</span>
      </span>

      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {LINKS.map(l => (
          <a key={l} onClick={() => scrollTo(l.toLowerCase())}
            style={{ fontSize: 13, color: C.muted, textDecoration: "none", fontWeight: 500, transition: "color .2s", cursor: "pointer" }}
            onMouseEnter={e => e.target.style.color = C.white}
            onMouseLeave={e => e.target.style.color = C.muted}>{l}</a>
        ))}

        {/* Dark / Light toggle */}
        <button onClick={() => setDark(d => !d)} style={{
          width: 44, height: 24, borderRadius: 99,
          background: dark ? "#1e1e2e" : "#ede9fe",
          border: `1px solid ${C.border}`,
          cursor: "pointer", display: "flex", alignItems: "center",
          padding: "2px 3px", transition: "background .3s",
        }}>
          <div style={{
            width: 18, height: 18, borderRadius: "50%", background: C.lav,
            transform: dark ? "translateX(0)" : "translateX(20px)",
            transition: "transform .3s",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10,
          }}>{dark ? "🌙" : "☀️"}</div>
        </button>
      </div>
    </nav>
  );
}
import { useState } from "react";
import { useC } from "../../theme/ThemeContext";

export function HL({ children, color = "#a78bfa", bg, style = {} }) {
  return (
    <span style={{
      background: bg || `${color}22`,
      color, padding: "2px 8px",
      borderRadius: 6, fontWeight: 600, ...style,
    }}>{children}</span>
  );
}

export function UL({ children, color = "#a78bfa" }) {
  return (
    <span style={{ position: "relative", display: "inline" }}>
      {children}
      <span style={{
        position: "absolute", bottom: -2, left: 0, right: 0,
        height: 2, background: color, borderRadius: 99,
      }} />
    </span>
  );
}

export function CodeSpan({ children }) {
  const C = useC();
  return (
    <span style={{
      fontFamily: "monospace", background: C.pill,
      color: C.lav, padding: "2px 8px", borderRadius: 5,
      fontSize: "0.9em", border: `1px solid ${C.lavBorder}`,
    }}>{children}</span>
  );
}

export function Circled({ children, color = "#f59e0b", onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <span onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position: "relative", display: "inline-block",
        padding: "2px 10px", color, cursor: "pointer",
        transform: hov ? "scale(1.12)" : "scale(1)",
        transition: "transform .2s cubic-bezier(.16,1,.3,1)",
      }}>

      {hov && (<>
        <span style={{ position:"absolute", top:-28, left:"50%", transform:"translateX(-50%)", fontSize:16, animation:"bounceDown .5s ease infinite alternate" }}>👇</span>
        <span style={{ position:"absolute", bottom:-28, left:"50%", transform:"translateX(-50%)", fontSize:16, animation:"bounceUp .5s ease infinite alternate" }}>👆</span>
        <span style={{ position:"absolute", top:"50%", left:-32, transform:"translateY(-50%)", fontSize:16, animation:"bounceRight .5s ease infinite alternate" }}>👉</span>
        <span style={{ position:"absolute", top:"50%", right:-32, transform:"translateY(-50%)", fontSize:16, animation:"bounceLeft .5s ease infinite alternate" }}>👈</span>
      </>)}

      <svg style={{ position:"absolute", top:0, left:0, width:"100%", height:"100%", overflow:"visible" }}
        viewBox="0 0 100 30" preserveAspectRatio="none">
        <ellipse cx="50" cy="15" rx="48" ry="13" fill="none"
          stroke={color} strokeWidth={hov ? "2.5" : "2"}
          strokeDasharray="300" strokeDashoffset="0"
          style={{ animation:"drawCircle 1.5s ease forwards", transition:"stroke-width .2s" }}/>
      </svg>
      {children}

      {hov && (
        <span style={{
          position: "absolute", bottom: "130%", left: "50%",
          transform: "translateX(-50%)",
          background: "#1a1a2e", color: "#f8f8f8",
          fontSize: 11, fontWeight: 600, padding: "5px 10px",
          borderRadius: 6, whiteSpace: "nowrap",
          border: "1px solid #2a2a3a", pointerEvents: "none",
          animation: "popIn .2s ease",
        }}>Go on, click it...🥺</span>
      )}
    </span>
  );
}
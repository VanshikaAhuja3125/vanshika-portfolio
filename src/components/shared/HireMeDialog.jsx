import { useState, useEffect } from "react";
import { useC } from "../../theme/ThemeContext";

const LINKEDIN = "https://www.linkedin.com/in/vanshika-ahuja-901165191/";

export default function HireMeDialog({ open, onClose }) {
  const C = useC();
  const [count, setCount] = useState(3);
  const [gone,  setGone]  = useState(false);

  useEffect(() => {
    if (!open) { setCount(3); setGone(false); return; }
    const interval = setInterval(() => {
      setCount(c => {
        if (c <= 1) {
          clearInterval(interval);
          setGone(true);
          setTimeout(() => window.open(LINKEDIN, "_blank"), 200);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [open]);

  const goNow = () => {
    setGone(true);
    window.open(LINKEDIN, "_blank");
    setTimeout(onClose, 400);
  };

  if (!open) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,.6)", backdropFilter: "blur(8px)",
    }}>
      <div style={{
        background: C.card, border: `1px solid ${C.lavBorder}`,
        borderRadius: 20, padding: "40px 44px",
        maxWidth: 420, width: "90%", textAlign: "center",
        boxShadow: `0 0 60px ${C.lavDim}`,
        animation: "popIn .35s cubic-bezier(.16,1,.3,1)",
      }}>
        <div style={{ fontSize: 52, marginBottom: 12 }}>🎯</div>

        <h2 style={{ fontSize: 26, fontWeight: 900, color: C.white, letterSpacing: -1, marginBottom: 10 }}>
          Excellent taste!
        </h2>

        <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.7, marginBottom: 28 }}>
          You're one step away from your best hire.<br />
          Redirecting you to LinkedIn in
        </p>

        {/* Countdown ring */}
        <div style={{
          width: 72, height: 72, borderRadius: "50%",
          border: `3px solid ${C.lavBorder}`,
          background: C.lavDim,
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 28px", position: "relative",
        }}>
          <svg style={{ position: "absolute", inset: 0 }} width="72" height="72" viewBox="0 0 72 72">
            <circle cx="36" cy="36" r="33" fill="none"
              stroke={C.lav} strokeWidth="3"
              strokeDasharray={`${(count / 3) * 207} 207`}
              strokeLinecap="round"
              style={{ transform: "rotate(-90deg)", transformOrigin: "center", transition: "stroke-dasharray 1s linear" }}/>
          </svg>
          <span style={{ fontSize: gone ? 20 : 28, fontWeight: 900, color: C.lav, transition: "font-size .2s" }}>
            {gone ? "🚀" : count}
          </span>
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={goNow} style={{
            background: `linear-gradient(135deg,${C.lav},#7c3aed)`,
            color: "#fff", border: "none", padding: "12px 24px",
            borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer",
            boxShadow: `0 4px 20px ${C.lavBorder}`,
          }}>Let's Go 👉</button>
          <button onClick={onClose} style={{
            background: "transparent", color: C.muted,
            border: `1px solid ${C.border}`, padding: "12px 20px",
            borderRadius: 8, fontWeight: 500, fontSize: 14, cursor: "pointer",
          }}>Just kidding 😅</button>
        </div>
      </div>
    </div>
  );
}
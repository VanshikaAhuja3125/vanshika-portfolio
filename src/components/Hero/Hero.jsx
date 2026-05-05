import { useState } from "react";
import { useC } from "../../theme/ThemeContext";
import { DATA } from "../../data";
import { scrollTo } from "../../utils/scrollTo";
import Reveal from "../shared/Reveal";
import Confetti from "../shared/Confetti";
import HireMeDialog from "../shared/HireMeDialog";
import { HL, UL, CodeSpan, Circled } from "../shared/Highlights";

export default function Hero() {
  const C = useC();
  const [showDialog,   setShowDialog]   = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleHireMe = () => {
    setShowConfetti(true);
    setShowDialog(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  const handleClose = () => {
    setShowDialog(false);
    setShowConfetti(false);
  };

  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: "100px 48px 40px",
      maxWidth: 1100, margin: "0 auto",
    }}>
      <Reveal>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
          <div style={{ width: 28, height: 1, background: C.lav }} />
          <span style={{ fontSize: 11, color: C.lav, letterSpacing: 4, textTransform: "uppercase", fontWeight: 700 }}>
            Available for opportunities
          </span>
        </div>
      </Reveal>

      <Reveal delay={60}>
        <h1 style={{ fontSize: "clamp(44px,6.5vw,84px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: -2, color: C.white, marginBottom: 0 }}>
          Hola! I'm{" "}
          <HL color="#a78bfa" bg="#a78bfa20" style={{ borderRadius: 8, padding: "2px 12px", fontSize: "inherit", fontWeight: 900 }}>Vanshika,</HL>
        </h1>
      </Reveal>

      <Reveal delay={100}>
        <h1 style={{ fontSize: "clamp(44px,6.5vw,84px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: -2, color: C.white, marginBottom: 0 }}>
          a <UL color={C.lav}>frontend engineer</UL>
        </h1>
      </Reveal>

      <Reveal delay={140}>
        <h1 style={{ fontSize: "clamp(44px,6.5vw,84px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: -2, marginBottom: 36 }}>
          <span style={{ WebkitTextStroke: `1.5px ${C.dim}`, color: "transparent" }}>based in India.</span>
        </h1>
      </Reveal>

      <Reveal delay={180}>
        <div style={{ maxWidth: 680, fontSize: "clamp(15px,1.4vw,18px)", lineHeight: 1.9, color: C.muted, marginBottom: 14 }}>
          I love building interfaces that are{" "}
          <HL color="#f472b6" bg="#f472b618">user-friendly,</HL>{" "}
          <HL color="#34d399" bg="#34d39918">performant</HL> and{" "}
          <HL color="#38bdf8" bg="#38bdf818">delightful.</HL>
        </div>
      </Reveal>

      <Reveal delay={210}>
        <div style={{ maxWidth: 680, fontSize: "clamp(15px,1.4vw,18px)", lineHeight: 1.9, color: C.muted, marginBottom: 14 }}>
          I'm a Senior Software Engineer at{" "}
          <span style={{ color: C.white, fontWeight: 600 }}>Leadsquared,</span>{" "}
          where I develop scalable BFSI applications using{" "}
          <CodeSpan>React</CodeSpan> and <CodeSpan>Redux Toolkit.</CodeSpan>
        </div>
      </Reveal>

      <Reveal delay={240}>
        <div style={{ maxWidth: 680, fontSize: "clamp(15px,1.4vw,18px)", lineHeight: 1.9, color: C.muted, marginBottom: 32 }}>
          I've built a <HL color="#a78bfa" bg="#a78bfa18">Loan Origination System</HL> from scratch, led{" "}
          <HL color="#f59e0b" bg="#f59e0b18">BFSI integrations</HL> for major NBFCs, and shipped{" "}
          <HL color="#34d399" bg="#34d39918">production dashboards</HL>{" "}
          used by financial institutions across India.{" "}
          <Circled color="#f59e0b" onClick={handleHireMe}>Hire me?</Circled>
        </div>
      </Reveal>

      <Reveal delay={280}>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 56 }}>
          <a onClick={() => scrollTo("work")} style={{ background: C.lav, color: "#fff", padding: "13px 28px", borderRadius: 8, fontWeight: 700, fontSize: 14, textDecoration: "none", letterSpacing: .3, cursor: "pointer" }}>
            View My Work ↓
          </a>
          <a href={`mailto:${DATA.email}`} style={{ border: `1px solid ${C.border}`, color: C.white, padding: "13px 28px", borderRadius: 8, fontWeight: 600, fontSize: 14, textDecoration: "none", background: "transparent" }}>
            Get In Touch →
          </a>
        </div>
      </Reveal>

      <Reveal delay={320}>
        <div style={{ display: "flex", borderTop: `1px solid ${C.border}`, paddingTop: 36 }}>
          {[["3+","Years of Experience"],["5+","Projects Shipped"],["6","NBFC Clients"],["6Cr+","ARR Impact"]].map(([n,l],i) => (
            <div key={l} style={{ flex: 1, borderRight: i < 3 ? `1px solid ${C.border}` : "none", paddingRight: 28, marginRight: 28 }}>
              <div style={{ fontSize: "clamp(26px,3.5vw,42px)", fontWeight: 900, color: C.white, lineHeight: 1, letterSpacing: -1 }}>{n}</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 5, letterSpacing: .5 }}>{l}</div>
            </div>
          ))}
        </div>
      </Reveal>

      <Confetti active={showConfetti} />
      <HireMeDialog open={showDialog} onClose={handleClose} />
    </section>
  );
}
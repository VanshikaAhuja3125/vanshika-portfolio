import { useC } from "../../theme/ThemeContext";
import { DATA } from "../../data";
import Reveal from "../shared/Reveal";

export default function Contact() {
  const C = useC();
  return (
    <section id="contact" style={{ padding:"100px 48px 80px", borderTop:`1px solid ${C.border}` }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>

        <Reveal>
          <p style={{ fontSize:11, color:C.lav, letterSpacing:4, textTransform:"uppercase", marginBottom:24, fontWeight:700, textAlign:"center" }}>Get In Touch</p>
        </Reveal>

        <Reveal delay={60}>
          <div style={{ textAlign:"center", marginBottom:12 }}>
            <span style={{ fontSize:"clamp(40px,7vw,90px)", fontWeight:900, color:C.white, letterSpacing:-3, lineHeight:.95 }}>Let's </span>
            <span style={{ fontSize:"clamp(40px,7vw,90px)", fontWeight:900, letterSpacing:-3, lineHeight:.95, background:`linear-gradient(135deg,${C.lav},#f472b6,#38bdf8)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>build</span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div style={{ textAlign:"center", marginBottom:12 }}>
            <span style={{ fontSize:"clamp(40px,7vw,90px)", fontWeight:900, letterSpacing:-3, lineHeight:.95, WebkitTextStroke:`1.5px ${C.dim}`, color:"transparent" }}>something</span>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <span style={{ fontSize:"clamp(40px,7vw,90px)", fontWeight:900, color:C.white, letterSpacing:-3, lineHeight:.95 }}>extraordinary</span>
            <span style={{ fontSize:"clamp(40px,7vw,90px)", fontWeight:900, color:C.lav, letterSpacing:-3 }}>.</span>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <p style={{ fontSize:17, color:C.muted, maxWidth:460, lineHeight:1.8, margin:"0 auto 44px", textAlign:"center" }}>
            Open to new opportunities. I reply fast. Let's make something great together.
          </p>
        </Reveal>

        <Reveal delay={220}>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap", marginBottom:64 }}>
            <a href={`mailto:${DATA.email}`} style={{ background:`linear-gradient(135deg,${C.lav},#7c3aed)`, color:"#fff", padding:"16px 40px", borderRadius:10, fontWeight:700, fontSize:16, textDecoration:"none", boxShadow:`0 8px 32px ${C.lavBorder}` }}>
              Say Hello 👋
            </a>
            <a href={DATA.linkedin} target="_blank" rel="noreferrer" style={{ border:`1px solid ${C.border}`, color:C.white, padding:"16px 36px", borderRadius:10, fontWeight:600, fontSize:16, textDecoration:"none", background:"transparent" }}>
              LinkedIn →
            </a>
          </div>
        </Reveal>

        <Reveal delay={260}>
          <div style={{ display:"flex", gap:32, justifyContent:"center", borderTop:`1px solid ${C.border}`, paddingTop:32, flexWrap:"wrap" }}>
            {[["📧", DATA.email], ["📱", DATA.phone], ["📍", DATA.location]].map(([icon, val]) => (
              <div key={val} style={{ display:"flex", gap:8, alignItems:"center" }}>
                <span style={{ fontSize:14 }}>{icon}</span>
                <span style={{ fontSize:13, color:C.muted }}>{val}</span>
              </div>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
}
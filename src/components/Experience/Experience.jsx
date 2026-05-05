import { useC } from "../../theme/ThemeContext";
import { DATA } from "../../data";
import Reveal from "../shared/Reveal";
import Tilt from "../shared/Tilt";

export default function Experience() {
  const C = useC();
  return (
    <section id="experience" style={{ padding:"80px 48px", borderTop:`1px solid ${C.border}`, maxWidth:1100, margin:"0 auto" }}>
      <Reveal>
        <p style={{ fontSize:11, color:C.lav, letterSpacing:4, textTransform:"uppercase", marginBottom:10, fontWeight:700 }}>Career</p>
        <h2 style={{ fontSize:"clamp(30px,4vw,52px)", fontWeight:900, color:C.white, letterSpacing:-1, marginBottom:48, lineHeight:1.1 }}>Where I've<br/>worked</h2>
      </Reveal>

      <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
        {DATA.experience.map(({ date, role, co, desc }, i) => (
          <Reveal key={role} delay={i * 100}>
            <Tilt style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:"26px 30px", display:"grid", gridTemplateColumns:"170px 1fr 1fr", gap:22, alignItems:"center", marginBottom:2 }}>
              <div>
                <div style={{ fontSize:11, color:C.muted, marginBottom:4 }}>{date}</div>
                <div style={{ fontSize:13, color:C.lav, fontWeight:700 }}>{co}</div>
              </div>
              <div style={{ fontSize:15, fontWeight:700, color:C.white }}>{role}</div>
              <div style={{ fontSize:13, color:C.muted, lineHeight:1.7 }}>{desc}</div>
            </Tilt>
          </Reveal>
        ))}

        <Reveal delay={200}>
          <Tilt style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:"26px 30px", display:"grid", gridTemplateColumns:"170px 1fr 1fr", gap:22, alignItems:"center" }}>
            <div>
              <div style={{ fontSize:11, color:C.muted, marginBottom:4 }}>2019 — 2023</div>
              <div style={{ fontSize:13, color:C.lav, fontWeight:700 }}>LPU</div>
            </div>
            <div style={{ fontSize:15, fontWeight:700, color:C.white }}>B.Tech — Computer Science</div>
            <div style={{ fontSize:13, color:C.muted, lineHeight:1.7 }}>Lovely Professional University · CGPA 8.8/10</div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
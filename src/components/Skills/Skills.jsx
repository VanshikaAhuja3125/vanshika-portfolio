import { useC } from "../../theme/ThemeContext";
import { DATA } from "../../data";
import Reveal from "../shared/Reveal";
import Tilt from "../shared/Tilt";

export default function Skills() {
  const C = useC();
  return (
    <section id="skills" style={{ padding:"80px 48px", borderTop:`1px solid ${C.border}`, maxWidth:1100, margin:"0 auto" }}>
      <Reveal>
        <p style={{ fontSize:11, color:C.lav, letterSpacing:4, textTransform:"uppercase", marginBottom:10, fontWeight:700 }}>Capabilities</p>
        <h2 style={{ fontSize:"clamp(30px,4vw,52px)", fontWeight:900, color:C.white, letterSpacing:-1, marginBottom:48, lineHeight:1.1 }}>What I work<br/>with daily</h2>
      </Reveal>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:14 }}>
        {DATA.skills.map(({ cat, items }, i) => (
          <Reveal key={cat} delay={i * 80}>
            <Tilt style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:24, height:"100%" }}>
              <p style={{ fontSize:11, color:C.lav, letterSpacing:2, textTransform:"uppercase", fontWeight:700, marginBottom:18 }}>{cat}</p>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {items.map(item => (
                  <div key={item} style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:4, height:4, borderRadius:"50%", background:C.lav, flexShrink:0 }}/>
                    <span style={{ fontSize:14, color:C.white, fontWeight:500 }}>{item}</span>
                  </div>
                ))}
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
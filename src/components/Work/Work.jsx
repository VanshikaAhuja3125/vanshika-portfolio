import { useC } from "../../theme/ThemeContext";
import { DATA } from "../../data";
import Reveal from "../shared/Reveal";
import Tilt from "../shared/Tilt";
import ProjectVisual from "../mocks/ProjectVisual";

export default function Work() {
  const C = useC();
  return (
    <section id="work" style={{ padding:"80px 48px", maxWidth:1100, margin:"0 auto" }}>
      <Reveal>
        <div style={{ display:"flex", alignItems:"baseline", justifyContent:"space-between", marginBottom:56 }}>
          <div>
            <p style={{ fontSize:11, color:C.lav, letterSpacing:4, textTransform:"uppercase", marginBottom:10, fontWeight:700 }}>Selected Work</p>
            <h2 style={{ fontSize:"clamp(30px,4vw,52px)", fontWeight:900, color:C.white, letterSpacing:-1, lineHeight:1.1 }}>Projects that<br/>made an impact</h2>
          </div>
          <span style={{ fontSize:64, fontWeight:900, color:C.dim, letterSpacing:-4, lineHeight:1 }}>04</span>
        </div>
      </Reveal>

      {DATA.projects.map(({ num, title, subtitle, tags, year, impact, color }, i) => (
        <Reveal key={title} delay={i * 60}>
          <Tilt style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:20, padding:32, marginBottom:20, overflow:"hidden", position:"relative" }}>
            <div style={{ position:"absolute", top:-80, right:-80, width:200, height:200, background:`${color}08`, borderRadius:"50%", filter:"blur(40px)", pointerEvents:"none" }}/>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1.1fr", gap:36, alignItems:"center" }}>
              <div>
                <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:16 }}>
                  <span style={{ fontSize:12, color, fontWeight:700, letterSpacing:2 }}>{num}</span>
                  <span style={{ fontSize:11, color:C.muted, background:C.pill, padding:"3px 10px", borderRadius:99, border:`1px solid ${C.border}` }}>{year}</span>
                </div>
                <h3 style={{ fontSize:"clamp(18px,2.2vw,26px)", fontWeight:800, color:C.white, marginBottom:5, letterSpacing:-.5, lineHeight:1.2 }}>{title}</h3>
                <p style={{ fontSize:13, color, marginBottom:14, fontWeight:500 }}>{subtitle}</p>
                <div style={{ display:"flex", gap:7, flexWrap:"wrap", marginBottom:16 }}>
                  {tags.map(t => <span key={t} style={{ fontSize:11, color:C.muted, background:C.pill, padding:"3px 9px", borderRadius:6, border:`1px solid ${C.border}` }}>{t}</span>)}
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                  <div style={{ width:5, height:5, borderRadius:"50%", background:color }}/>
                  <span style={{ fontSize:12, color, fontWeight:600 }}>{impact}</span>
                </div>
              </div>
              <ProjectVisual index={i} />
            </div>
          </Tilt>
        </Reveal>
      ))}
    </section>
  );
}
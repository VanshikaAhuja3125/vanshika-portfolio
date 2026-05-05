import { useState } from "react";
import { ThemeCtx } from "./theme/ThemeContext";
import { DARK, LIGHT } from "./theme";
import Spotlight  from "./components/shared/Spotlight";
import Marquee    from "./components/shared/Marquee";
import Navbar     from "./components/Navbar/Navbar";
import Hero       from "./components/Hero/Hero";
import Work       from "./components/Work/Work";
import Skills     from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Contact    from "./components/Contact/Contact";
import Footer     from "./components/Footer/Footer";

export default function App() {
  const [dark, setDark] = useState(true);
  const C = dark ? DARK : LIGHT;

  return (
    <ThemeCtx.Provider value={C}>
      <div style={{
        background: C.bg, minHeight: "100vh",
        fontFamily: "'Inter','Segoe UI',system-ui,sans-serif",
        color: C.white, transition: "background .35s, color .35s",
      }}>
        <Spotlight />
        <Navbar dark={dark} setDark={setDark} />
        <Hero />
        <Marquee />
        <Work />
        <Skills />
        <Experience />
        <Contact />
        <Footer />
      </div>
    </ThemeCtx.Provider>
  );
}
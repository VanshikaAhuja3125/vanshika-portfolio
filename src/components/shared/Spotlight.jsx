import { useRef, useEffect } from "react";
import { useC } from "../../theme/ThemeContext";

export default function Spotlight() {
  const C = useC();
  const s = useRef();

  useEffect(() => {
    const fn = e => {
      if (s.current)
        s.current.style.background =
          `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, ${C.lav}18 0%, transparent 70%)`;
    };
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, [C]);

  return (
    <div ref={s} style={{
      position: "fixed", inset: 0,
      pointerEvents: "none", zIndex: 1,
      transition: "background .15s ease",
    }} />
  );
}
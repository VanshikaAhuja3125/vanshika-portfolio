import { useRef, useCallback } from "react";
import { useC } from "../../theme/ThemeContext";

export default function Tilt({ children, style = {} }) {
  const C = useC();
  const r = useRef();

  const mv = useCallback(e => {
    const el = r.current; if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width  - .5;
    const y = (e.clientY - top)  / height - .5;
    el.style.transform  = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.015)`;
    el.style.borderColor = C.lavBorder;
  }, [C]);

  const ml = useCallback(() => {
    if (!r.current) return;
    r.current.style.transform   = "none";
    r.current.style.borderColor = "";
  }, []);

  return (
    <div ref={r} onMouseMove={mv} onMouseLeave={ml}
      style={{ transition: "transform .18s ease, border-color .2s", willChange: "transform", ...style }}>
      {children}
    </div>
  );
}
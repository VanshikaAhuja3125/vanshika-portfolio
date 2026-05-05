import { useRef, useState, useEffect } from "react";

export default function Reveal({ children, delay = 0, from = "bottom" }) {
  const r = useRef();
  const [v, setV] = useState(false);

  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setV(true); },
      { threshold: 0.06 }
    );
    if (r.current) o.observe(r.current);
    return () => o.disconnect();
  }, []);

  const tr =
    from === "left"  ? "translateX(-40px)" :
    from === "right" ? "translateX(40px)"  :
                       "translateY(30px)";

  return (
    <div ref={r} style={{
      opacity:   v ? 1 : 0,
      transform: v ? "none" : tr,
      transition: `opacity .7s ease ${delay}ms, transform .7s cubic-bezier(.16,1,.3,1) ${delay}ms`,
    }}>
      {children}
    </div>
  );
}
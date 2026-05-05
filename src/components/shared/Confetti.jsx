import { useRef, useEffect } from "react";

export default function Confetti({ active }) {
  const canvasRef = useRef();

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = Array.from({ length: 140 }, () => ({
      x:         Math.random() * canvas.width,
      y:         Math.random() * canvas.height - canvas.height,
      r:         Math.random() * 8 + 4,
      d:         Math.random() * 80 + 20,
      color:     ["#a78bfa","#f472b6","#38bdf8","#34d399","#f59e0b","#ffffff"][Math.floor(Math.random()*6)],
      tilt:      Math.random() * 10 - 10,
      tiltAngle: 0,
      tiltSpeed: Math.random() * 0.1 + 0.05,
    }));

    let frame;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.tiltAngle += p.tiltSpeed;
        p.y         += Math.cos(p.d) + 2;
        p.x         += Math.sin(p.tiltAngle) * 1.5;
        p.tilt       = Math.sin(p.tiltAngle) * 12;
        if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
        ctx.beginPath();
        ctx.lineWidth   = p.r;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
        ctx.stroke();
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [active]);

  if (!active) return null;
  return (
    <canvas ref={canvasRef} style={{
      position: "fixed", inset: 0,
      pointerEvents: "none", zIndex: 1001,
    }} />
  );
}
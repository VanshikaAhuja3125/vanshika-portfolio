import { useC } from "../../theme/ThemeContext";

export default function Footer() {
  const C = useC();
  return (
    <footer style={{ borderTop:`1px solid ${C.border}`, padding:"20px 48px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
      <span style={{ fontSize:16, fontWeight:900, color:C.white, letterSpacing:-1 }}>
        VA<span style={{ color:C.lav }}>.</span>
      </span>
      <span style={{ fontSize:12, color:C.muted }}>© 2025 Vanshika Ahuja · Built with React ⚛️</span>
    </footer>
  );
}
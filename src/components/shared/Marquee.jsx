import { useC } from "../../theme/ThemeContext";

const ITEMS = ["React","Redux","JavaScript","Ant Design","BFSI","LOS","CSS","Figma","Git","Storybook","Claude","Cursor"];

export default function Marquee() {
  const C = useC();
  return (
    <div style={{
      overflow: "hidden",
      borderTop:    `1px solid ${C.border}`,
      borderBottom: `1px solid ${C.border}`,
      padding: "14px 0",
    }}>
      <div style={{ display: "flex", animation: "marquee 22s linear infinite", whiteSpace: "nowrap" }}>
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i} style={{ fontSize: 13, color: C.muted, fontWeight: 500, padding: "0 24px", letterSpacing: 1 }}>
            {item}<span style={{ color: C.lav, marginLeft: 24 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
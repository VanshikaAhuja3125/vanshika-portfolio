import DATA from "../../data";
import SectionHeader from "../shared/SectionHeader";
import styles from "./About.module.css";

const ABOUT_CARDS = [
  { icon: "🎓", label: "Education",    val: "B.Tech CSE — LPU (8.8 CGPA)"           },
  { icon: "💼", label: "Current Role", val: "Senior Software Engineer @ Leadsquared" },
  { icon: "📍", label: "Location",     val: "Bengaluru, India"                        },
  { icon: "🤖", label: "AI Tools",     val: "Claude, Cursor, GitHub Copilot"          },
];

const ABOUT_PARAS = [
  "I'm a Frontend Engineer with almost 3 years of experience building production-grade web applications in the BFSI domain at Leadsquared.",
  "I pioneered the end-to-end development of a Loan Origination System from scratch — owning architecture, component design, state management, and performance optimization.",
  "I thrive in Agile environments, love solving complex UI challenges, and use AI tools like Claude and Cursor to accelerate delivery without compromising quality.",
];

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeader title="About Me" />
      <div className={styles.grid}>

        <div className={styles.text}>
          {ABOUT_PARAS.map((p, i) => (
            <p key={i} className={styles.para}>{p}</p>
          ))}
        </div>

        <div className={styles.card}>
          {ABOUT_CARDS.map(({ icon, label, val }) => (
            <div key={label} className={styles.cardItem}>
              <div className={styles.icon}>{icon}</div>
              <div>
                <div className={styles.cardLabel}>{label}</div>
                <div className={styles.cardVal}>{val}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
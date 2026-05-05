import DATA from "../../data";
import SectionHeader from "../shared/SectionHeader";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeader title="Projects" />
      <div className={styles.grid}>
        {DATA.projects.map(({ tag, title, desc, stack, impact }) => (
          <div key={title} className={styles.card}>
            <div className={styles.topBar} />
            <span className={styles.tag}>{tag}</span>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.desc}>{desc}</p>
            <div className={styles.stack}>
              {stack.map(s => (
                <span key={s} className={styles.stackTag}>{s}</span>
              ))}
            </div>
            <div className={styles.impact}>{impact}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
import styles from "./SectionHeader.module.css";

export default function SectionHeader({ title }) {
  return (
    <>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.line} />
    </>
  );
}
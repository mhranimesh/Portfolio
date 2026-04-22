import { useRef } from 'react';
import useInView from '../hooks/useInView';
import styles from './Projects.module.css';
import { EXPERIENCES } from '../data/portfolioData';

const allProjects = EXPERIENCES.flatMap((e) =>
  e.projects.map((p) => ({ ...p, company: e.company, color: e.color }))
);

export default function Projects() {
  const ref = useRef();
  const visible = useInView(ref);

  return (
    <section id="projects" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.inner}>
        <div className={styles.label}>04. Projects</div>
        <h2 className={styles.title}>Featured Work</h2>
        <div className={styles.grid}>
          {allProjects.map((p, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.icon} style={{ background: p.color + '20', borderColor: p.color + '44' }}>⬡</div>
              <div className={styles.projName}>{p.name}</div>
              <div className={styles.company} style={{ color: p.color }}>{p.company}</div>
              <p className={styles.desc}>{p.desc}</p>
              <div className={styles.tags}>
                {p.tech.slice(0, 3).map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

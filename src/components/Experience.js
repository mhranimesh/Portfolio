import { useRef, useState } from 'react';
import useInView from '../hooks/useInView';
import styles from './Experience.module.css';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  const ref = useRef();
  const visible = useInView(ref);
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="experience" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.inner}>
        <div className={styles.label}>02. Experience</div>
        <h2 className={styles.title}>Work History</h2>
        <div className={styles.list}>
          {EXPERIENCES.map((exp, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={i}
                className={`${styles.card} ${isOpen ? styles.open : ''}`}
                style={{ '--exp-color': exp.color }}
                onClick={() => setOpenIdx(isOpen ? -1 : i)}
              >
                <div className={styles.cardHeader}>
                  <div>
                    <div className={styles.role}>{exp.role}</div>
                    <div className={styles.company} style={{ color: exp.color }}>{exp.company}</div>
                  </div>
                  <div className={styles.right}>
                    <span className={styles.period}>{exp.period}</span>
                    <span className={styles.toggle} style={{ transform: isOpen ? 'rotate(45deg)' : 'none', color: exp.color }}>+</span>
                  </div>
                </div>
                {isOpen && (
                  <div className={styles.projects}>
                    {exp.projects.map((p, j) => (
                      <div key={j} className={styles.projCard}>
                        <div className={styles.projName} style={{ color: exp.color }}>{p.name}</div>
                        <p className={styles.projDesc}>{p.desc}</p>
                        <div className={styles.tags}>
                          {p.tech.map((t) => (
                            <span key={t} className={styles.tag} style={{ background: exp.color + '18', color: exp.color }}>{t}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

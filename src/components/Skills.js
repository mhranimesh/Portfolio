import { useRef, useState } from 'react';
import useInView from '../hooks/useInView';
import styles from './Skills.module.css';
import { SKILLS, SKILL_CATS, CAT_COLORS } from '../data/portfolioData';

function SkillBar({ skill }) {
  const ref = useRef();
  const visible = useInView(ref);
  const color = CAT_COLORS[skill.cat] || '#00ffcc';

  return (
    <div ref={ref} className={styles.skillItem}>
      <div className={styles.skillTop}>
        <span className={styles.skillName}>{skill.name}</span>
        <span className={styles.skillPct} style={{ color }}>{skill.level}%</span>
      </div>
      <div className={styles.bar}>
        <div
          className={styles.fill}
          style={{
            width: visible ? `${skill.level}%` : '0%',
            background: `linear-gradient(90deg, ${color}88, ${color})`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef();
  const visible = useInView(ref);
  const [cat, setCat] = useState('All');
  const filtered = cat === 'All' ? SKILLS : SKILLS.filter((s) => s.cat === cat);

  return (
    <section id="skills" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.inner}>
        <div className={styles.label}>03. Skills</div>
        <h2 className={styles.title}>Tech Stack</h2>
        <div className={styles.filters}>
          {SKILL_CATS.map((c) => (
            <button
              key={c}
              className={`${styles.filterBtn} ${cat === c ? styles.active : ''}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          {filtered.map((s) => <SkillBar key={s.name} skill={s} />)}
        </div>
      </div>
    </section>
  );
}

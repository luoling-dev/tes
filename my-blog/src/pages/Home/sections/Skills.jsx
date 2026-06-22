import { useState } from 'react'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { profile } from '../../../data/profile.js'
import { Section } from '../../../components/ui/Section.jsx'
import { SectionHeading } from '../../../components/ui/SectionHeading.jsx'
import { useInView } from '../../../hooks/useInView.js'
import { useReducedMotion } from '../../../hooks/useReducedMotion.js'
import { cn } from '../../../utils/cn.js'
import { getIcon } from '../../../utils/icons.js'
import styles from './Skills.module.css'

export function Skills() {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.15 })
  const [filter, setFilter] = useState('all')

  const trigger = reduced || inView
  const categories = ['all', ...Object.keys(profile.skills.categories)]
  const items = filter === 'all'
    ? profile.skills.items
    : profile.skills.items.filter((s) => s.category === filter)

  return (
    <Section id="skills">
      <SectionHeading title={profile.skills.title} subtitle={profile.skills.subtitle} />

      <div className={styles.filterRow} role="tablist" aria-label="技能分类">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            onClick={() => setFilter(cat)}
            className={cn(styles.filterBtn, filter === cat && styles.filterActive)}
          >
            {cat === 'all' ? '全部' : profile.skills.categories[cat]}
          </button>
        ))}
      </div>

      <motion.div
        ref={ref}
        className={styles.grid}
        initial={reduced ? false : 'hidden'}
        animate={trigger ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.07 } }, hidden: {} }}
      >
        {items.map((skill) => {
          const Icon = getIcon(skill.icon)
          return (
            <motion.div
              key={skill.name}
              className={cn(styles.card, styles[`color-${skill.color}`])}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div className={styles.cardMeta}>
                  <p className={styles.cardName}>{skill.name}</p>
                  <p className={styles.cardCat}>{profile.skills.categories[skill.category]}</p>
                </div>
                <span className={styles.cardLevel}>{skill.level}</span>
              </div>
              <div className={styles.barTrack}>
                <motion.div
                  className={styles.barFill}
                  initial={reduced ? { width: `${skill.level}%` } : { width: 0 }}
                  animate={trigger ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </Section>
  )
}

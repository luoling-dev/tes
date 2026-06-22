import { motion } from 'framer-motion'
import { profile } from '../../../data/profile.js'
import { Section } from '../../../components/ui/Section.jsx'
import { SectionHeading } from '../../../components/ui/SectionHeading.jsx'
import { useInView } from '../../../hooks/useInView.js'
import { useReducedMotion } from '../../../hooks/useReducedMotion.js'
import { getIcon } from '../../../utils/icons.js'
import styles from './About.module.css'

export function About() {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.2 })
  const trigger = reduced || inView

  return (
    <Section id="about">
      <SectionHeading title={profile.about.title} subtitle={profile.about.subtitle} />

      <div ref={ref} className={styles.grid}>
        <motion.div
          className={styles.text}
          initial={reduced ? false : { opacity: 0, x: -30 }}
          animate={trigger ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {profile.about.paragraphs.map((para, i) => (
            <p key={i} className={styles.para}>
              {para}
            </p>
          ))}
        </motion.div>

        <motion.ul
          className={styles.stats}
          initial={reduced ? false : 'hidden'}
          animate={trigger ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } }, hidden: {} }}
        >
          {profile.about.stats.map((stat) => {
            const Icon = getIcon(stat.icon)
            return (
              <motion.li
                key={stat.label}
                className={styles.statCard}
                variants={{
                  hidden: { opacity: 0, x: 30 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className={styles.statIcon} aria-hidden="true">
                  <Icon size={18} />
                </span>
                <div className={styles.statBody}>
                  <p className={styles.statLabel}>{stat.label}</p>
                  <p className={styles.statValue}>{stat.value}</p>
                </div>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </Section>
  )
}

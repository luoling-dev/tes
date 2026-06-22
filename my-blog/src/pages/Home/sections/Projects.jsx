import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { profile } from '../../../data/profile.js'
import { Section } from '../../../components/ui/Section.jsx'
import { SectionHeading } from '../../../components/ui/SectionHeading.jsx'
import { useInView } from '../../../hooks/useInView.js'
import { useReducedMotion } from '../../../hooks/useReducedMotion.js'
import { cn } from '../../../utils/cn.js'
import styles from './Projects.module.css'

export function Projects() {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.1 })
  const trigger = reduced || inView

  return (
    <Section id="projects">
      <SectionHeading title={profile.projects.title} subtitle={profile.projects.subtitle} />

      <motion.div
        ref={ref}
        className={styles.grid}
        initial={reduced ? false : 'hidden'}
        animate={trigger ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.09 } }, hidden: {} }}
      >
        {profile.projects.items.map((proj, i) => (
          <motion.a
            key={i}
            href={proj.link}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(styles.card, styles[`color-${proj.color}`])}
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.96 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduced ? {} : { y: -8, scale: 1.02 }}
          >
            <div className={styles.cardTop}>
              <span className={styles.cardEmoji} aria-hidden="true">
                {['🌐', '📝', '📸', '☕'][i % 4]}
              </span>
              <span className={styles.cardArrow} aria-hidden="true">
                <ExternalLink size={16} />
              </span>
            </div>
            <h3 className={styles.cardName}>{proj.name}</h3>
            <p className={styles.cardDesc}>{proj.desc}</p>
            <div className={styles.tags}>
              {proj.tags.map((tag, ti) => (
                <span key={ti} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </motion.div>
    </Section>
  )
}

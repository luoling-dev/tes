import { motion } from 'framer-motion'
import { profile } from '../../../data/profile.js'
import { Section } from '../../../components/ui/Section.jsx'
import { SectionHeading } from '../../../components/ui/SectionHeading.jsx'
import { useInView } from '../../../hooks/useInView.js'
import { useReducedMotion } from '../../../hooks/useReducedMotion.js'
import { cn } from '../../../utils/cn.js'
import styles from './Interests.module.css'

export function Interests() {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.15 })
  const trigger = reduced || inView

  return (
    <Section id="interests">
      <SectionHeading title={profile.interests.title} subtitle={profile.interests.subtitle} />

      <motion.div
        ref={ref}
        className={styles.grid}
        initial={reduced ? false : 'hidden'}
        animate={trigger ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.08 } }, hidden: {} }}
      >
        {profile.interests.items.map((item, i) => (
          <motion.div
            key={i}
            className={cn(styles.card, styles[`color-${item.color}`])}
            variants={{
              hidden: { opacity: 0, y: 20, scale: 0.92 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduced ? {} : { y: -6, rotate: -1.5 }}
          >
            <motion.span
              className={styles.emoji}
              aria-hidden="true"
              whileHover={reduced ? {} : { scale: 1.25, rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.6 }}
            >
              {item.emoji}
            </motion.span>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardDesc}>{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}

import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { profile } from '../../../data/profile.js'
import { Section } from '../../../components/ui/Section.jsx'
import { SectionHeading } from '../../../components/ui/SectionHeading.jsx'
import { useInView } from '../../../hooks/useInView.js'
import { useReducedMotion } from '../../../hooks/useReducedMotion.js'
import { cn } from '../../../utils/cn.js'
import { getIcon } from '../../../utils/icons.js'
import styles from './Timeline.module.css'

export function Timeline() {
  return (
    <Section id="timeline">
      <SectionHeading title={profile.timeline.title} subtitle={profile.timeline.subtitle} />
      <ol className={styles.list}>
        <span className={styles.spine} aria-hidden="true" />
        {profile.timeline.events.map((event, i) => (
          <TimelineItem key={i} event={event} index={i} />
        ))}
      </ol>
    </Section>
  )
}

function TimelineItem({ event, index }) {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.2 })
  const trigger = reduced || inView
  const side = index % 2 === 0 ? 'left' : 'right'
  const Icon = getIcon(event.icon) ?? Circle

  return (
    <motion.li
      ref={ref}
      className={cn(styles.item, styles[side], styles[`color-${event.color}`])}
      data-side={side}
      initial={reduced ? false : { opacity: 0, x: side === 'left' ? -40 : 40 }}
      animate={trigger ? { opacity: 1, x: 0 } : { opacity: 0, x: side === 'left' ? -40 : 40 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span
        className={styles.node}
        aria-hidden="true"
        initial={reduced ? false : { scale: 0 }}
        animate={trigger ? { scale: 1 } : { scale: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.2 }}
      >
        <span className={styles.nodePulse} />
        <Icon size={16} />
      </motion.span>

      <article className={styles.card}>
        <p className={styles.year}>{event.year}</p>
        <h3 className={styles.title}>{event.title}</h3>
        <p className={styles.desc}>{event.desc}</p>
      </article>
    </motion.li>
  )
}

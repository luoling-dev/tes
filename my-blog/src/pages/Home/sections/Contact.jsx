import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { profile } from '../../../data/profile.js'
import { Section } from '../../../components/ui/Section.jsx'
import { SectionHeading } from '../../../components/ui/SectionHeading.jsx'
import { useInView } from '../../../hooks/useInView.js'
import { useReducedMotion } from '../../../hooks/useReducedMotion.js'
import { getIcon } from '../../../utils/icons.js'
import styles from './Contact.module.css'

export function Contact() {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.2 })
  const trigger = reduced || inView

  return (
    <Section id="contact">
      <SectionHeading title={profile.contact.title} subtitle={profile.contact.subtitle} />

      <motion.p
        className={styles.intro}
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={trigger ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.5 }}
      >
        {profile.contact.intro}
      </motion.p>

      <motion.ul
        ref={ref}
        className={styles.links}
        initial={reduced ? false : 'hidden'}
        animate={trigger ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } }, hidden: {} }}
      >
        {profile.contact.links.map((link) => {
          const Icon = getIcon(link.icon)
          const isExternal = link.href?.startsWith('http')
          return (
            <motion.li
              key={link.type}
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.85 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href={link.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className={styles.link}
                aria-label={`${link.label}: ${link.value}`}
              >
                <span className={styles.linkIcon} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className={styles.linkBody}>
                  <span className={styles.linkLabel}>{link.label}</span>
                  <span className={styles.linkValue}>{link.value}</span>
                </span>
              </a>
            </motion.li>
          )
        })}
      </motion.ul>

      <motion.p
        className={styles.closing}
        initial={reduced ? false : { opacity: 0 }}
        animate={trigger ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        {profile.contact.closing}
      </motion.p>
    </Section>
  )
}

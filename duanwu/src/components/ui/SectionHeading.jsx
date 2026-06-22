import { BrushDivider } from './BrushDivider'
import { cn } from '../../utils/cn'
import styles from './SectionHeading.module.css'

export function SectionHeading({ eyebrow, title, subtitle, align = 'center', as = 'h2', className }) {
  const Tag = as
  return (
    <header className={cn(styles.heading, styles[align], className)}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <Tag className={styles.title}>{title}</Tag>
      <BrushDivider />
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </header>
  )
}

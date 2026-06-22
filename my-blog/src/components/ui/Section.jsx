import { forwardRef } from 'react'
import { cn } from '../../utils/cn.js'
import styles from './Section.module.css'

export const Section = forwardRef(function Section(
  { id, children, className, fullBleed = false, ...rest },
  ref
) {
  return (
    <section
      ref={ref}
      id={id}
      className={cn(styles.section, fullBleed && styles.fullBleed, className)}
      {...rest}
    >
      <div className={cn(styles.inner, fullBleed && styles.innerWide)}>
        {children}
      </div>
    </section>
  )
})

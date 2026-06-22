import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'
import styles from './Button.module.css'

const VARIANTS = {
  primary: styles.primary,
  ghost: styles.ghost,
  seal: styles.seal,
  gold: styles.gold,
}

const SIZES = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
}

export const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', to, href, type = 'button', className, children, ...rest },
  ref
) {
  const classes = cn(styles.btn, VARIANTS[variant], SIZES[size], className)
  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button ref={ref} type={type} className={classes} {...rest}>
      {children}
    </button>
  )
})

import { cn } from '../../utils/cn'
import styles from './Card.module.css'

export function Card({ className, accent = 'rice', interactive = false, as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={cn(
        styles.card,
        accent === 'rice' && styles.accentRice,
        accent === 'gold' && styles.accentGold,
        accent === 'jade' && styles.accentJade,
        accent === 'red' && styles.accentRed,
        interactive && styles.interactive,
        className
      )}
      {...rest}
    />
  )
}

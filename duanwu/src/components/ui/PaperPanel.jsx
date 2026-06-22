import { cn } from '../../utils/cn'
import styles from './PaperPanel.module.css'

export function PaperPanel({ children, className, withSeal = false, sealText = '端', sealColor = '#c8102e' }) {
  return (
    <div className={cn(styles.panel, className)}>
      {withSeal && (
        <div className={styles.seal} aria-hidden="true">
          <svg viewBox="0 0 60 60" width="48" height="48">
            <rect x="3" y="3" width="54" height="54" rx="6" fill={sealColor} />
            <text x="30" y="32" textAnchor="middle" dominantBaseline="central" fontFamily="'Ma Shan Zheng', serif" fontSize="32" fill="#faf5e6">
              {sealText}
            </text>
          </svg>
        </div>
      )}
      {children}
    </div>
  )
}

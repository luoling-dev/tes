import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { PaperPanel } from '../../../components/ui/PaperPanel'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { cn } from '../../../utils/cn'
import styles from './ZongziMap.module.css'

// Approximate positions on a 0-100 viewBox using
// x = (lon - 73) / 62 * 100, y = (53 - lat) / 35 * 100
// (China's bounding box: 73-135°E, 18-53°N)
const POSITIONS = {
  beijing:   { x: 69, y: 37 },
  suzhou:    { x: 76, y: 62 },
  jiaxing:   { x: 78, y: 64 },
  sichuan:   { x: 50, y: 64 },
  yunnan:    { x: 50, y: 77 },
  minnan:    { x: 73, y: 81 },
  guangdong: { x: 65, y: 85 },
  hainan:    { x: 60, y: 93 },
}

// Hand-authored simplified China silhouette. Mainland as a single
// closed path with 15 cubic Béziers — includes Bohai indent, Shandong
// nub, SE coast, Leizhou stub, southern Tibet arc, western Xinjiang
// bulge. Hainan and Taiwan are separate satellites.
const CHINA_MAINLAND = [
  'M 10 28',
  'C 4 22, 12 14, 28 12',
  'C 46 8, 64 10, 80 14',
  'C 90 16, 96 22, 94 30',
  'C 92 38, 88 38, 84 34',
  'C 82 30, 80 28, 78 30',
  'C 76 32, 75 35, 77 38',
  'C 80 40, 84 42, 84 46',
  'C 86 50, 86 56, 86 62',
  'C 86 70, 80 76, 74 82',
  'C 70 86, 64 88, 58 86',
  'C 54 88, 52 88, 50 86',
  'C 46 84, 40 82, 34 78',
  'C 28 76, 22 70, 18 64',
  'C 14 60, 10 56, 10 50',
  'C 8 44, 6 38, 8 32',
  'Z',
].join(' ')

export function ZongziMap() {
  const { t } = useTranslation('zongzi')
  const reduced = useReducedMotion()
  const regions = t('regions', { returnObjects: true })
  const [active, setActive] = useState(Array.isArray(regions) ? regions[0]?.key : null)
  const current = Array.isArray(regions) ? regions.find((r) => r.key === active) : null

  return (
    <section className={styles.section}>
      <SectionHeading
        eyebrow={t('map.subheading')}
        title={t('map.heading')}
        subtitle={t('map.hint')}
      />
      <div className={styles.grid}>
        <div className={styles.mapWrap}>
          <svg viewBox="0 0 100 100" className={styles.map} role="img" aria-label="中国粽子分布图">
            <defs>
              <linearGradient id="mapGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(212,160,23,0.22)"/>
                <stop offset="100%" stopColor="rgba(46,125,50,0.20)"/>
              </linearGradient>
            </defs>

            {/* Mainland fill + outline */}
            <path
              d={CHINA_MAINLAND}
              fill="url(#mapGrad)"
              stroke="rgba(26,26,26,0.38)"
              strokeWidth="0.7"
              strokeLinejoin="round"
            />
            {/* Inner shadow line for paper feel */}
            <path
              d={CHINA_MAINLAND}
              fill="none"
              stroke="rgba(26,26,26,0.14)"
              strokeWidth="0.35"
              strokeDasharray="0.8 1.4"
              strokeLinejoin="round"
            />

            {/* Hainan */}
            <ellipse
              cx="60" cy="93" rx="3" ry="2"
              fill="url(#mapGrad)"
              stroke="rgba(26,26,26,0.38)"
              strokeWidth="0.7"
            />
            {/* Taiwan */}
            <ellipse
              cx="84" cy="80" rx="1.6" ry="3.8"
              fill="url(#mapGrad)"
              stroke="rgba(26,26,26,0.38)"
              strokeWidth="0.7"
            />

            {Array.isArray(regions) && regions.map((r) => {
              const pos = POSITIONS[r.key] || { x: 50, y: 50 }
              const isActive = r.key === active
              return (
                <g
                  key={r.key}
                  className={styles.pin}
                  onClick={() => setActive(r.key)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(r.key) } }}
                  aria-label={r.name}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Invisible larger touch target */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="10"
                    fill="transparent"
                    style={{ pointerEvents: 'all' }}
                  />
                  <motion.circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isActive ? 2.6 : 1.8}
                    fill={r.side === 'sweet' ? '#d4a017' : '#c8102e'}
                    stroke="white"
                    strokeWidth="0.55"
                    animate={isActive && !reduced ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                    transition={{ duration: 1.2, repeat: isActive ? Infinity : 0, ease: 'easeInOut' }}
                    style={{ transformOrigin: `${pos.x}px ${pos.y}px`, cursor: 'pointer' }}
                  />
                  {isActive && (
                    <text
                      x={pos.x + 3.2}
                      y={pos.y + 1.2}
                      fontSize="2.4"
                      fontFamily="var(--font-display)"
                      fill="#1a1a1a"
                      style={{ pointerEvents: 'none' }}
                    >
                      {r.name}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
          <div className={styles.legend}>
            <span className={cn(styles.legendItem, styles.legendSweet)}>{t('map.axis.sweet')}</span>
            <span className={cn(styles.legendItem, styles.legendSavory)}>{t('map.axis.savory')}</span>
          </div>
        </div>

        {current && (
          <PaperPanel className={styles.detail} withSeal sealText={current.icon} sealColor={current.side === 'sweet' ? '#d4a017' : '#c8102e'}>
            <p className={styles.region}>{current.region}</p>
            <h3 className={styles.name}>{current.name}</h3>
            <p className={styles.desc}>{current.desc}</p>

            <div className={styles.ingredients}>
              {current.ingredients?.map((ing, i) => (
                <span key={i} className={styles.ingredient}>{ing}</span>
              ))}
            </div>

            <div className={styles.tasteBars}>
              <TasteBar label={t('map.axis.sweetness')} value={current.taste?.sweetness ?? 0} color="#d4a017" />
              <TasteBar label={t('map.axis.savoriness')} value={current.taste?.savoriness ?? 0} color="#c8102e" />
              <TasteBar label={t('map.axis.richness')} value={current.taste?.richness ?? 0} color="#2e7d32" />
            </div>
          </PaperPanel>
        )}
      </div>
    </section>
  )
}

function TasteBar({ label, value, color }) {
  const max = 5
  return (
    <div className={styles.taste}>
      <span className={styles.tasteLabel}>{label}</span>
      <div className={styles.tasteTrack}>
        <div className={styles.tasteFill} style={{ width: `${(value / max) * 100}%`, background: color }} />
      </div>
      <span className={styles.tasteValue}>{value}/{max}</span>
    </div>
  )
}

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Shuffle, Download } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { PaperPanel } from '../../../components/ui/PaperPanel'
import { Sachet } from '../../../assets/svg/Sachet'
import { useLocalStorage } from '../../../hooks/useLocalStorage'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { downloadSvgAsPng } from '../../../utils/downloadSvg'
import { cn } from '../../../utils/cn'
import styles from './SachetDIY.module.css'

const COLORS = [
  { id: 'red', primary: '#c8102e', dark: '#7a0a1c' },
  { id: 'gold', primary: '#d4a017', dark: '#7a5a08' },
  { id: 'jade', primary: '#2e7d32', dark: '#1f5c25' },
  { id: 'ink', primary: '#1a1a1a', dark: '#000' },
  { id: 'rice', primary: '#faf5e6', dark: '#c9b78a' },
]

const PATTERN_COLORS = [
  { id: 'gold', value: '#ffd700' },
  { id: 'red', value: '#c8102e' },
  { id: 'rice', value: '#faf5e6' },
  { id: 'jade', value: '#2e7d32' },
  { id: 'ink', value: '#1a1a1a' },
]

const PATTERNS = ['plain', 'cloud', 'phoenix', 'lotus']

const DEFAULTS = {
  body: 'red',
  pattern: 'cloud',
  patternColor: 'gold',
  tassel: 'gold',
  cord: 'jade',
}

export function SachetDIY() {
  const { t } = useTranslation('games')
  const reduced = useReducedMotion()
  const [design, setDesign] = useLocalStorage('duanwu.sachet', DEFAULTS)
  const svgRef = useRef(null)

  const update = (key, value) => setDesign({ ...design, [key]: value })

  const bodyColor = COLORS.find((c) => c.id === design.body) || COLORS[0]
  const tasselColor = COLORS.find((c) => c.id === design.tassel) || COLORS[1]
  const cordColor = COLORS.find((c) => c.id === design.cord) || COLORS[2]
  const patternColor = PATTERN_COLORS.find((c) => c.id === design.patternColor) || PATTERN_COLORS[0]

  const randomize = () => {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
    setDesign({
      body: pick(COLORS).id,
      pattern: pick(PATTERNS),
      patternColor: pick(PATTERN_COLORS).id,
      tassel: pick(COLORS).id,
      cord: pick(COLORS).id,
    })
  }

  const onDownload = () => {
    if (svgRef.current) downloadSvgAsPng(svgRef.current, 'sachet.png', 3)
  }

  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <h2 className={styles.title}>{t('sachet.title')}</h2>
        <p className={styles.subtitle}>{t('sachet.subtitle')}</p>
        <p className={styles.intro}>{t('sachet.intro')}</p>
      </header>

      <div className={styles.grid}>
        <div className={styles.previewWrap}>
          <p className={styles.previewLabel}>{t('sachet.labels.preview')}</p>
          <motion.div
            className={styles.preview}
            animate={reduced ? {} : { rotate: [-2, 2, -2] }}
            transition={reduced ? {} : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Sachet
              size={240}
              bodyColor={bodyColor.primary}
              bodyAccent={bodyColor.dark}
              pattern={design.pattern}
              patternColor={patternColor.value}
              tasselColor={tasselColor.primary}
              cordColor={cordColor.primary}
              innerRef={svgRef}
            />
          </motion.div>
        </div>

        <PaperPanel className={styles.panel}>
          <ControlGroup label={t('sachet.labels.body')}>
            <ColorRow
              swatches={COLORS}
              current={design.body}
              onChange={(id) => update('body', id)}
            />
          </ControlGroup>

          <ControlGroup label={t('sachet.labels.pattern')}>
            <div className={styles.chips}>
              {PATTERNS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={cn(styles.chip, design.pattern === p && styles.chipActive)}
                  onClick={() => update('pattern', p)}
                  aria-pressed={design.pattern === p}
                >
                  {t(`sachet.patterns.${p}`)}
                </button>
              ))}
            </div>
            {design.pattern !== 'plain' && (
              <ColorRow
                swatches={PATTERN_COLORS}
                current={design.patternColor}
                onChange={(id) => update('patternColor', id)}
              />
            )}
          </ControlGroup>

          <ControlGroup label={t('sachet.labels.tassel')}>
            <ColorRow
              swatches={COLORS}
              current={design.tassel}
              onChange={(id) => update('tassel', id)}
            />
          </ControlGroup>

          <ControlGroup label={t('sachet.labels.cord')}>
            <ColorRow
              swatches={COLORS}
              current={design.cord}
              onChange={(id) => update('cord', id)}
            />
          </ControlGroup>

          <div className={styles.actions}>
            <Button variant="primary" onClick={onDownload}>
              <Download size={16} aria-hidden="true" />
              {t('sachet.actions.savePng')}
            </Button>
            <Button variant="ghost" onClick={randomize}>
              <Shuffle size={16} aria-hidden="true" />
              {t('sachet.actions.randomize')}
            </Button>
          </div>
        </PaperPanel>
      </div>
    </div>
  )
}

function ControlGroup({ label, children }) {
  return (
    <div className={styles.group}>
      <p className={styles.groupLabel}>{label}</p>
      {children}
    </div>
  )
}

function ColorRow({ swatches, current, onChange }) {
  return (
    <div className={styles.colorRow}>
      {swatches.map((s) => (
        <button
          key={s.id}
          type="button"
          className={cn(styles.colorChip, current === s.id && styles.colorChipActive)}
          style={{ background: s.primary || s.value, borderColor: s.dark || '#1a1a1a' }}
          onClick={() => onChange(s.id)}
          aria-pressed={current === s.id}
          aria-label={s.id}
        />
      ))}
    </div>
  )
}

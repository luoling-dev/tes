import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PaperPanel } from '../../../components/ui/PaperPanel'
import { Button } from '../../../components/ui/Button'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { cn } from '../../../utils/cn'
import styles from './PoetryExcerpt.module.css'

export function PoetryExcerpt() {
  const { t } = useTranslation('origin')
  const [showTrans, setShowTrans] = useState(false)
  const lines = t('poem.lines', { returnObjects: true })

  return (
    <section className={styles.section}>
      <SectionHeading
        eyebrow={t('poem.eyebrow')}
        title={t('poem.heading')}
        align="center"
      />
      <PaperPanel withSeal sealText="骚" sealColor="#9b0c24" className={styles.panel}>
        <div className={cn(styles.poem, showTrans && styles.flipped)}>
          <div className={styles.face}>
            {Array.isArray(lines) && lines.map((l, i) => (
              <p key={i} className={styles.line}>{l}</p>
            ))}
          </div>
          <div className={cn(styles.face, styles.back)}>
            <p className={styles.trans}>{t('poem.translation')}</p>
          </div>
        </div>
        <div className={styles.toggle}>
          <Button
            variant={showTrans ? 'ghost' : 'primary'}
            size="sm"
            onClick={() => setShowTrans(false)}
            aria-pressed={!showTrans}
          >
            {t('poem.toggleZh')}
          </Button>
          <Button
            variant={!showTrans ? 'ghost' : 'primary'}
            size="sm"
            onClick={() => setShowTrans(true)}
            aria-pressed={showTrans}
          >
            {t('poem.toggleEn')}
          </Button>
        </div>
      </PaperPanel>
    </section>
  )
}

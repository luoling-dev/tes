import { useTranslation } from 'react-i18next'
import { PaperPanel } from '../../../components/ui/PaperPanel'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import styles from './Recipe.module.css'

export function Recipe() {
  const { t } = useTranslation('zongzi')
  const ingredients = t('recipe.ingredients.items', { returnObjects: true })
  const steps = t('recipe.steps', { returnObjects: true })

  return (
    <section className={styles.section}>
      <SectionHeading
        eyebrow={t('recipe.subheading')}
        title={t('recipe.heading')}
      />
      <PaperPanel className={styles.panel} withSeal sealText="鲜" sealColor="#2e7d32">
        <div className={styles.meta}>
          <span><strong>{t('recipe.yield')}</strong></span>
          <span aria-hidden="true">·</span>
          <span><strong>{t('recipe.time')}</strong></span>
        </div>

        <div className={styles.cols}>
          <aside className={styles.ingredients}>
            <h3 className={styles.colHeading}>{t('recipe.ingredients.label')}</h3>
            <ul>
              {Array.isArray(ingredients) && ingredients.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </aside>

          <ol className={styles.steps}>
            {Array.isArray(steps) && steps.map((s, i) => (
              <li key={i} className={styles.step}>
                <span className={styles.stepNum}>{['一','二','三','四','五','六','七','八'][i]}</span>
                <div>
                  <h4 className={styles.stepTitle}>{s.title}</h4>
                  <p className={styles.stepBody}>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </PaperPanel>
    </section>
  )
}

import { Suspense, lazy } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { HtmlLangSync } from '../context/HtmlLangSync'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SkipLink } from '../components/layout/SkipLink'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { PaperBackdrop } from '../components/background/PaperBackdrop'
import { InkSplashes } from '../components/background/InkSplashes'
import styles from './RootLayout.module.css'

const ParticleField = lazy(() => import('../components/background/ParticleField'))

function PageFallback() {
  const { t } = useTranslation('common')
  return (
    <div className={styles.fallback} role="status" aria-live="polite">
      {t('meta.loading')}
    </div>
  )
}

export function RootLayout() {
  const { pathname } = useLocation()
  const reduced = useReducedMotion()

  const pageVariants = reduced
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
      }

  return (
    <div className={styles.shell}>
      <HtmlLangSync />
      <SkipLink />
      <PaperBackdrop />
      <InkSplashes />
      <Suspense fallback={null}>
        <ParticleField />
      </Suspense>

      <Header />

      <main id="main" className={styles.main}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: reduced ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
            className={styles.page}
          >
            <Suspense fallback={<PageFallback />}>
              <Outlet />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}

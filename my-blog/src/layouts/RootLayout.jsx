import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Header } from '../components/layout/Header.jsx'
import { Footer } from '../components/layout/Footer.jsx'
import { ScrollProgress } from '../components/layout/ScrollProgress.jsx'
import { BackToTop } from '../components/layout/BackToTop.jsx'
import { FloatingShapes } from '../components/background/FloatingShapes.jsx'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import styles from './RootLayout.module.css'

function PageFallback() {
  return (
    <div className={styles.fallback} role="status" aria-live="polite">
      正在加载…
    </div>
  )
}

export function RootLayout() {
  const { pathname } = useLocation()
  const reduced = useReducedMotion()

  const pageVariants = reduced
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
      }

  return (
    <div className={styles.shell}>
      <ScrollProgress />
      <BackToTop />
      <FloatingShapes />
      <Header />

      <main id="main" className={styles.main}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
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

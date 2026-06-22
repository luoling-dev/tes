import { useTranslation } from 'react-i18next'
import { useRouteTitle } from '../../hooks/useRouteTitle'
import { Hero } from './sections/Hero'
import { FestivalIntro } from './sections/FestivalIntro'
import { QuickLinks } from './sections/QuickLinks'
import styles from './Home.module.css'

export default function Home() {
  useTranslation(['home', 'common'])
  useRouteTitle('hero.title', 'home')
  return (
    <div className={styles.page}>
      <Hero />
      <FestivalIntro />
      <QuickLinks />
    </div>
  )
}

import { useEffect } from 'react'
import { Hero } from './sections/Hero.jsx'
import { About } from './sections/About.jsx'
import { Skills } from './sections/Skills.jsx'
import { Projects } from './sections/Projects.jsx'
import { Timeline } from './sections/Timeline.jsx'
import { Interests } from './sections/Interests.jsx'
import { Contact } from './sections/Contact.jsx'
import { PageDivider } from '../../../components/ui/PageDivider.jsx'
import { profile } from '../../data/profile.js'
import styles from './Home.module.css'

export default function Home() {
  useEffect(() => {
    document.title = `${profile.name} · ${profile.tagline}`
  }, [])

  return (
    <div className={styles.page}>
      <Hero />
      <PageDivider />
      <About />
      <PageDivider />
      <Skills />
      <PageDivider />
      <Projects />
      <PageDivider />
      <Timeline />
      <PageDivider />
      <Interests />
      <PageDivider />
      <Contact />
    </div>
  )
}

import { MotionConfig } from 'framer-motion'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Hero } from '@/features/hero/Hero'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-surface focus:p-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
      </main>
    </MotionConfig>
  )
}

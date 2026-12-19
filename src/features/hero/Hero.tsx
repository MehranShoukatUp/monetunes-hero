import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from 'framer-motion'
import type { PointerEvent, ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { heroSlides, SLIDE_DURATION } from './hero.slides'
import { RoyaltySearch } from './RoyaltySearch'
import './hero.css'
const entranceEase = [0.16, 1, 0.3, 1] as const
function HeadlineLine({
  children,
  delay,
  last = false,
}: {
  children: ReactNode
  delay: number
  last?: boolean
}) {
  const reduced = useReducedMotion()
  return (
    <span className={`headline-mask ${last ? 'headline-last' : ''}`}>
      <motion.span
        className="headline-line"
        initial={reduced ? false : { y: '110%', opacity: 0, rotate: 2 }}
        animate={{ y: '0%', opacity: 1, rotate: 0 }}
        transition={{ duration: 1.05, delay, ease: entranceEase }}
      >
        {children}
      </motion.span>
    </span>
  )
}
export function Hero() {
  const reduced = useReducedMotion()
  const [slideIndex, setSlideIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [loaded, setLoaded] = useState<string[]>([])
  const [visible, setVisible] = useState(!document.hidden)
  const slide = heroSlides[slideIndex]
  const playing =
    !paused && !reduced && visible && loaded.length === heroSlides.length
  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(
      () => setSlideIndex((index) => (index + 1) % heroSlides.length),
      SLIDE_DURATION,
    )
    return () => window.clearTimeout(timer)
  }, [playing, slideIndex])
  const pointer = useMotionValue(0)
  const photoX = useSpring(pointer, { stiffness: 38, damping: 24, mass: 1.2 })
  const vertical = useMotionValue(0)
  const photoY = useSpring(vertical, { stiffness: 38, damping: 24, mass: 1.2 })
  function move(event: PointerEvent<HTMLElement>) {
    if (
      reduced ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      event.pointerType !== 'mouse'
    )
      return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointer.set(((event.clientX - bounds.left) / bounds.width - 0.5) * -12)
    vertical.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -8)
  }
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div
        className="hero-stage"
        onPointerMove={move}
        onPointerLeave={() => {
          pointer.set(0)
          vertical.set(0)
        }}
      >
        {heroSlides.map((item, index) => (
          <motion.img
            key={item.name}
            className="artist-portrait"
            src={item.image}
            alt={index === slideIndex ? item.alt : ''}
            aria-hidden={index !== slideIndex}
            loading="eager"
            onLoad={() =>
              setLoaded((current) =>
                current.includes(item.name) ? current : [...current, item.name],
              )
            }
            width="1536"
            height="1024"
            style={{ x: reduced ? 0 : photoX, y: reduced ? 0 : photoY }}
            initial={false}
            animate={{
              opacity: index === slideIndex ? 1 : 0,
              scale: reduced ? 1 : index === slideIndex ? 1.025 : 1.065,
            }}
            transition={{
              opacity: { duration: reduced ? 0 : 1.15, ease: 'easeInOut' },
              scale: { duration: reduced ? 0 : 6.5, ease: 'linear' },
            }}
          />
        ))}
        <div className="portrait-shade" />
        <div className="hero-topline">
          <span>Independent by nature.</span>
          <span>Worldwide by design.</span>
        </div>
        <motion.div
          className="hero-copy"
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="hero-kicker">
            <span />
            For the artists. Always.
          </p>
          <h1 id="hero-title">
            <HeadlineLine delay={0.18}>YOU MAKE</HeadlineLine>
            <HeadlineLine delay={0.3}>THE MUSIC.</HeadlineLine>
            <HeadlineLine delay={0.42} last>
              OWN THE{' '}
              <span className="rotating-word">
                <motion.em
                  key={slide.word}
                  initial={reduced ? false : { y: '75%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, ease: entranceEase }}
                >
                  {slide.word}
                </motion.em>
              </span>
            </HeadlineLine>
          </h1>
          <div className="hero-introduction">
            <span className="editorial-line" />
            <p>
              Your sound belongs to the world.
              <br />
              <motion.span
                className="slide-copy"
                key={slide.word}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                {slide.copy}
              </motion.span>
            </p>
          </div>
        </motion.div>
        <div className="artist-side-note">Every voice has value.</div>
        <div className="ownership-stamp">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path
              id="stamp-circle"
              d="M50,50m-37,0a37,37 0 1,1 74,0a37,37 0 1,1 -74,0"
              fill="none"
            />
            <text>
              <textPath href="#stamp-circle" textLength="232">
                YOUR MUSIC • YOUR RIGHTS • YOUR FUTURE •{' '}
              </textPath>
            </text>
          </svg>
          <span>
            100%<small>yours.</small>
          </span>
        </div>
        <div
          className="slideshow-controls"
          aria-label="Artist slideshow controls"
        >
          <button
            type="button"
            className="slideshow-pause"
            onClick={() => setPaused((value) => !value)}
            aria-label={
              paused || reduced ? 'Resume slideshow' : 'Pause slideshow'
            }
            disabled={Boolean(reduced)}
            title={
              reduced
                ? 'Automatic motion disabled by your reduced-motion preference'
                : undefined
            }
          >
            {paused || reduced ? '▶' : 'Ⅱ'}
          </button>
          {heroSlides.map((item, index) => (
            <button
              type="button"
              key={item.name}
              aria-label={`Show ${item.name.toLowerCase()} slide: ${item.word.replace('.', '')}`}
              aria-pressed={index === slideIndex}
              onClick={() => {
                setPaused(true)
                setSlideIndex(index)
              }}
              className={
                index === slideIndex
                  ? 'slide-selector selected'
                  : 'slide-selector'
              }
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <i
                key={`${slideIndex}-${playing}`}
                style={{
                  animationDuration: `${SLIDE_DURATION}ms`,
                  animationPlayState: playing ? 'running' : 'paused',
                }}
              />
            </button>
          ))}
        </div>
        <div className="portrait-caption">
          Original artist portrait / Concept edition
        </div>
        <a
          className="discover-link"
          href="https://www.monetunes.com/how-it-works"
        >
          How it works <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="conversion-strip">
        <div className="conversion-heading">
          <span>Let’s find what’s yours.</span>
          <p>Unclaimed royalties. 200+ societies. One search.</p>
        </div>
        <RoyaltySearch />
        <p className="conversion-note">
          No upfront fees.
          <br />
          No giving up your rights.
        </p>
      </div>
      <div className="credibility-strip">
        <p>
          Your music goes everywhere.
          <br />
          <strong>We follow the royalties.</strong>
        </p>
        <div
          className="society-names"
          aria-label="Collection societies include PRS, ASCAP, SACEM, GEMA and BMI"
        >
          <span>
            PRS <small>for Music</small>
          </span>
          <span>ASCAP</span>
          <span>SACEM</span>
          <span>GEMA</span>
          <span>BMI</span>
        </div>
        <a href="https://www.monetunes.com/partners">
          A global reach <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'
import { BrandMark } from '@/components/BrandMark'
const links = [
  ['How it works', 'how-it-works'],
  ['Pricing', 'pricing'],
  ['Partners', 'partners'],
  ['Case studies', 'case-studies'],
  ['Blog', 'blog'],
] as const
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          toggleRef.current?.focus()
        }
      }}
    >
      <div className="navigation-shell">
        <a className="brand" href="/" aria-label="Monetunes home">
          <BrandMark />
          monetunes
        </a>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {links.map(([label, path]) => (
            <a key={label} href={`https://www.monetunes.com/${path}`}>
              {label}
            </a>
          ))}
          <a
            className="calculator-link"
            href="https://www.monetunes.com/free-royalty-calculator"
          >
            Royalty calculator <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <div className="navigation-actions">
          <a className="login-link" href="https://app.monetunes.com/login">
            Log in
          </a>
          <a className="header-cta" href="https://app.monetunes.com/signup">
            Get started
          </a>
          <button
            ref={toggleRef}
            className="menu-toggle"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            <span
              className={`menu-icon ${open ? 'menu-icon-open' : ''}`}
              aria-hidden="true"
            >
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="mobile-navigation"
        >
          {links.map(([label, path]) => (
            <a key={label} href={`https://www.monetunes.com/${path}`}>
              {label}
            </a>
          ))}
          <a href="https://www.monetunes.com/free-royalty-calculator">
            Royalty calculator
          </a>
          <a href="https://app.monetunes.com/login">Log in</a>
        </nav>
      )}
    </header>
  )
}

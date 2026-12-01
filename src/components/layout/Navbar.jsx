import { Link, NavLink } from 'react-router-dom'
import { Menu } from 'lucide-react'
import monogramImg from '../../assets/branding/r-x-i-monogram.png'
import { useLanguage } from '../../context/useLanguage'
import { SUPPORTED_LANGUAGES } from '../../data/translations'
import { AboutDropdown } from './AboutDropdown'
import { Button } from '../ui/Button'

export function Navbar({ onOpenDrawer }) {
  const { language, setLanguage, t } = useLanguage()

  const navLinkClass = ({ isActive }) =>
    `py-2 text-[14px] font-medium transition-colors ${
      isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
    }`

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-14.5 md:h-17 lg:h-20 bg-background/85 backdrop-blur-xl border-b border-outline-variant/30">
      <div className="h-full w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop flex items-center justify-between gap-4">
        {/* Brand Monogram */}
        <Link
          to="/"
          className="inline-flex items-center min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md shrink-0"
        >
          <img
            src={monogramImg}
            alt={t('brand.monogramAlt')}
            className="h-7 md:h-8 lg:h-9 w-auto object-contain shrink-0 ltr-preserve"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-10" aria-label={t('footer.navTitle')}>
          <NavLink to="/" end className={navLinkClass}>
            {t('nav.home')}
          </NavLink>
          <AboutDropdown />
          <NavLink to="/work" className={navLinkClass}>
            {t('nav.work')}
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            {t('nav.contact')}
          </NavLink>
        </nav>

        {/* Controls: Language Switcher, CTA, Mobile Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          <div
            role="group"
            aria-label={t('nav.languageSwitcher')}
            className="flex items-center p-0.5 rounded-full bg-surface-container border border-border/80"
          >
            {SUPPORTED_LANGUAGES.map((code) => {
              const active = language === code
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLanguage(code)}
                  className={`min-h-7.5 md:min-h-8 px-2.5 sm:px-3 py-1 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer ${
                    active
                      ? 'bg-accent text-text-main shadow-[0_0_12px_rgba(57,120,255,0.4)]'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {code}
                </button>
              )
            })}
          </div>

          <Button
            to="/contact"
            variant="subtle"
            size="sm"
            className="hidden sm:inline-flex"
          >
            {t('nav.cta')}
          </Button>

          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={t('nav.openMenu')}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-surface-container-low border border-border text-on-surface hover:border-accent hover:text-primary transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}

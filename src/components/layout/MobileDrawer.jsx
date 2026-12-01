import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, MessageCircle, X } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { SUPPORTED_LANGUAGES } from '../../data/translations'
import { teamMembers } from '../../data/team'

export function MobileDrawer({ isOpen, onClose }) {
  const { language, setLanguage, isRTL, dir, t } = useLanguage()

  useEffect(() => {
    if (!isOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  const slideOffset = isRTL ? '-100%' : '100%'

  const linkClass = ({ isActive }) =>
    `flex items-center justify-between min-h-[48px] py-2 font-heading text-2xl transition-colors border-b border-outline-variant/20 ${
      isActive
        ? 'text-primary border-accent/60'
        : 'text-on-surface hover:text-primary'
    }`

  const subLinkClass = ({ isActive }) =>
    `flex items-center gap-3 min-h-[48px] p-2.5 rounded-lg border transition-colors text-start ${
      isActive
        ? 'bg-surface-container-high border-accent/60 text-primary'
        : 'bg-surface-container-low border-border/70 text-on-surface hover:border-accent/40'
    }`

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          dir={dir}
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t('footer.navTitle')}
        >
          {/* Scrim Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
          />

          {/* Slide-Out Drawer (Right in LTR, Left in RTL) */}
          <motion.aside
            initial={{ x: slideOffset }}
            animate={{ x: 0 }}
            exit={{ x: slideOffset }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed inset-y-0 inset-e-0 w-[88vw] max-w-sm bg-background border-s border-border flex flex-col justify-between shadow-2xl"
          >
            {/* Top Header */}
            <div className="flex items-center justify-between px-5 h-14.5 border-b border-outline-variant/30 bg-secondary-surface/60">
              <span className="font-heading text-xl font-semibold text-on-surface ltr-preserve">
                {t('brand.monogram')}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('nav.closeMenu')}
                className="inline-flex items-center justify-center w-12 h-12 -me-2 rounded-lg text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Scrollable Links & Language Selector */}
            <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-6">
              <nav className="flex flex-col gap-1" aria-label={t('footer.navTitle')}>
                <NavLink to="/" end onClick={onClose} className={linkClass}>
                  <span>{t('nav.home')}</span>
                </NavLink>

                <div className="py-3 border-b border-outline-variant/20 space-y-3">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-outline">
                    {t('nav.about')} — {t('nav.aboutSubtitle')}
                  </span>
                  <div className="flex flex-col gap-2">
                    {[teamMembers.ryad, teamMembers.imad].map((member) => (
                      <NavLink
                        key={member.id}
                        to={member.route}
                        onClick={onClose}
                        className={subLinkClass}
                      >
                        <img
                          src={member.portrait}
                          alt={member.name[language]}
                          className="w-10 h-10 rounded-lg object-cover object-top border border-border shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="font-heading text-[16px] font-semibold truncate">
                            {member.name[language]}
                          </div>
                          <div className="text-[12px] text-text-muted truncate">
                            {member.role[language]}
                          </div>
                        </div>
                      </NavLink>
                    ))}
                  </div>
                </div>

                <NavLink to="/work" onClick={onClose} className={linkClass}>
                  <span>{t('nav.work')}</span>
                </NavLink>
                <NavLink to="/contact" onClick={onClose} className={linkClass}>
                  <span>{t('nav.contact')}</span>
                </NavLink>
              </nav>

              {/* Language Switcher inside Drawer */}
              <div className="space-y-2">
                <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-outline">
                  {t('nav.languageSwitcher')}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {SUPPORTED_LANGUAGES.map((code) => {
                    const active = language === code
                    return (
                      <button
                        key={code}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setLanguage(code)}
                        className={`min-h-11 rounded-lg font-mono text-[12px] font-semibold uppercase border transition-colors cursor-pointer ${
                          active
                            ? 'bg-accent border-accent text-text-main'
                            : 'bg-surface-container-low border-border text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {code}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Sticky Bottom WhatsApp Quick Triggers */}
            <div className="p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] bg-secondary-surface border-t border-border space-y-2.5">
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-outline">
                {t('drawer.directWhatsapp')}
              </span>
              <div className="grid grid-cols-1 gap-2">
                <a
                  href={teamMembers.ryad.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-4 rounded-lg bg-accent text-text-main flex items-center justify-between font-medium text-[14px] hover:bg-accent-hover transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{t('drawer.whatsappRyad')}</span>
                  </span>
                  <span className="font-mono text-[11px] opacity-90 flex items-center gap-1 ltr-preserve">
                    {teamMembers.ryad.contact.whatsappDisplay}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
                <a
                  href={teamMembers.imad.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-4 rounded-lg bg-card border border-border text-on-surface flex items-center justify-between font-medium text-[14px] hover:border-accent transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-tertiary shrink-0" />
                    <span>{t('drawer.whatsappImad')}</span>
                  </span>
                  <span className="font-mono text-[11px] text-text-muted flex items-center gap-1 ltr-preserve">
                    {teamMembers.imad.contact.whatsappDisplay}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

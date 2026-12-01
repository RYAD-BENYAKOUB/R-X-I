import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { teamMembers } from '../../data/team'

export function AboutDropdown() {
  const { language, t } = useLanguage()
  const { pathname } = useLocation()
  const [openPath, setOpenPath] = useState(null)
  const containerRef = useRef(null)

  const isActive = pathname === '/ryad' || pathname === '/imad'
  const isOpen = openPath === pathname

  useEffect(() => {
    function handleOutsideClick(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpenPath(null)
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpenPath(null)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const partners = [teamMembers.ryad, teamMembers.imad]

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpenPath(pathname)}
      onMouseLeave={() => setOpenPath(null)}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
        className={`inline-flex items-center gap-1.5 py-2 text-[14px] font-medium transition-colors cursor-pointer ${
          isActive || isOpen
            ? 'text-primary'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        <span>{t('nav.about')}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-primary' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute top-full inset-s-0 pt-2 w-80 z-50"
          >
            <div className="rounded-xl bg-card/95 backdrop-blur-xl border border-border p-2 shadow-[0_16px_40px_rgba(9,14,24,0.85)]">
              <div className="px-3 py-2 border-b border-outline-variant/25 mb-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-outline">
                  {t('nav.aboutSubtitle')}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                {partners.map((partner) => {
                  const isPartnerActive = pathname === partner.route
                  return (
                    <Link
                      key={partner.id}
                      to={partner.route}
                      role="menuitem"
                      onClick={() => setOpenPath(null)}
                      className={`group flex items-center gap-3 p-2.5 rounded-lg transition-colors text-start ${
                        isPartnerActive
                          ? 'bg-surface-container-high border border-accent/40'
                          : 'hover:bg-secondary-surface border border-transparent'
                      }`}
                    >
                      <img
                        src={partner.portrait}
                        alt={partner.name[language]}
                        className="w-11 h-11 rounded-lg object-cover object-top border border-border shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-heading text-[15px] font-semibold text-on-surface group-hover:text-primary transition-colors truncate">
                            {partner.name[language]}
                          </span>
                        </div>
                        <p className="text-[12px] text-text-muted truncate">
                          {partner.role[language]}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-outline group-hover:text-primary transition-colors shrink-0 icon-directional" />
                    </Link>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

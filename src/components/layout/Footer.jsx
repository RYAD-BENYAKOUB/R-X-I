import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { teamMembers } from '../../data/team'
import { Badge } from '../ui/Badge'

export function Footer() {
  const { t } = useLanguage()

  const navLinks = [
    { to: '/', label: t('footer.links.home'), index: '01' },
    { to: '/ryad', label: t('footer.links.ryad'), index: '02' },
    { to: '/imad', label: t('footer.links.imad'), index: '03' },
    { to: '/work', label: t('footer.links.work'), index: '04' },
    { to: '/contact', label: t('footer.links.contact'), index: '05' },
  ]

  return (
    <footer className="w-full bg-background border-t border-outline-variant/30 py-12 md:py-16">
      <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-heading text-3xl font-semibold text-on-surface tracking-tight ltr-preserve">
                  {t('brand.monogram')}
                </span>
                <Badge variant="tertiary">{t('footer.badge')}</Badge>
              </div>
              <p className="text-[15px] leading-relaxed text-on-surface-variant max-w-md">
                {t('footer.summary')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-[14px] font-medium">
              <Link
                to="/ryad"
                className="text-on-surface-variant hover:text-primary transition-colors inline-flex items-center gap-2 min-h-11"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>{t('footer.ryadDossier')}</span>
              </Link>
              <Link
                to="/imad"
                className="text-on-surface-variant hover:text-tertiary transition-colors inline-flex items-center gap-2 min-h-11"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                <span>{t('footer.imadDossier')}</span>
              </Link>
            </div>
          </div>

          {/* Navigation Index Column */}
          <div className="md:col-span-3 space-y-4">
            <span className="block font-mono text-[11px] text-outline uppercase tracking-[0.16em]">
              {t('footer.navTitle')}
            </span>
            <ul className="space-y-2.5 text-[13px]">
              {navLinks.map((item) => (
                <li
                  key={item.to}
                  className="border-b border-outline-variant/20 pb-2"
                >
                  <Link
                    to={item.to}
                    className="text-on-surface-variant hover:text-on-surface transition-colors flex items-center justify-between gap-4 py-1"
                  >
                    <span>{item.label}</span>
                    <span className="font-heading text-xs opacity-60 ltr-preserve">
                      {item.index}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels Column */}
          <div className="md:col-span-4 space-y-4">
            <span className="block font-mono text-[11px] text-outline uppercase tracking-[0.16em]">
              {t('footer.channelsTitle')}
            </span>
            <div className="flex flex-col gap-2.5">
              <a
                href={teamMembers.ryad.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 px-3.5 py-2.5 rounded-lg bg-surface-container border border-border/80 hover:border-accent/60 transition-all flex items-center justify-between gap-2 text-on-surface-variant hover:text-on-surface"
              >
                <span className="flex items-center gap-2 text-[13px] truncate">
                  <MessageCircle className="w-4 h-4 text-primary shrink-0" />
                  <span>{t('footer.whatsappRyad')}</span>
                </span>
                <span className="font-mono text-[11px] text-primary flex items-center gap-1 shrink-0">
                  <span>{t('footer.directTag')}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href={teamMembers.imad.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 px-3.5 py-2.5 rounded-lg bg-surface-container border border-border/80 hover:border-accent/60 transition-all flex items-center justify-between gap-2 text-on-surface-variant hover:text-on-surface"
              >
                <span className="flex items-center gap-2 text-[13px] truncate">
                  <MessageCircle className="w-4 h-4 text-tertiary shrink-0" />
                  <span>{t('footer.whatsappImad')}</span>
                </span>
                <span className="font-mono text-[11px] text-tertiary flex items-center gap-1 shrink-0">
                  <span>{t('footer.directTag')}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href={`mailto:${teamMembers.ryad.contact.email}`}
                className="min-h-11 px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/30 hover:border-accent/60 transition-all flex items-center justify-between gap-2 text-on-surface-variant hover:text-on-surface"
              >
                <span className="flex items-center gap-2 text-[13px] truncate">
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <span className="truncate ltr-preserve">
                    {teamMembers.ryad.contact.email}
                  </span>
                </span>
                <span className="font-mono text-[10px] uppercase text-outline shrink-0">
                  {t('nav.ryadShort')}
                </span>
              </a>

              <a
                href={`mailto:${teamMembers.imad.contact.email}`}
                className="min-h-11 px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/30 hover:border-accent/60 transition-all flex items-center justify-between gap-2 text-on-surface-variant hover:text-on-surface"
              >
                <span className="flex items-center gap-2 text-[13px] truncate">
                  <Mail className="w-4 h-4 text-tertiary shrink-0" />
                  <span className="truncate ltr-preserve">
                    {teamMembers.imad.contact.email}
                  </span>
                </span>
                <span className="font-mono text-[10px] uppercase text-outline shrink-0">
                  {t('nav.imadShort')}
                </span>
              </a>
            </div>

            {/* Verified External Social Profiles */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-on-surface-variant font-mono text-[11px] uppercase">
              <a
                href={teamMembers.ryad.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                GitHub
              </a>
              <span className="text-outline-variant">/</span>
              <a
                href={teamMembers.imad.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-outline-variant">/</span>
              <a
                href={teamMembers.ryad.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Discipline Strip */}
        <div className="pt-6 border-t border-outline-variant/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-on-surface-variant font-mono text-[11px] uppercase tracking-[0.08em]">
          <div className="text-center sm:text-start">{t('footer.copyright')}</div>
          <div className="flex items-center gap-6 text-outline">
            <span>{t('footer.pillarLeft')}</span>
            <span>{t('footer.pillarRight')}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

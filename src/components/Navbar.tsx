import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { whatsappLink } from '../config'

const links = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Pour les particuliers', href: '#particuliers' },
  { label: 'Pour les agences', href: '#agences' },
  { label: 'Comment ça marche', href: '#fonctionnement' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    // focus first link
    setTimeout(() => firstLinkRef.current?.focus(), 50)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a href="#accueil" className="flex items-center gap-2 shrink-0">
          <img src="/logo.png" alt="Logo KotaCar" className="h-9 sm:h-10 w-auto" />
          <span className="text-lg sm:text-xl font-extrabold tracking-tight text-ink">
            Kota<span className="text-brand">Car</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-ink hover:text-brand transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center">
          <a
            href={whatsappLink('Bonjour KotaCar, je souhaite devenir partenaire.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            Devenir partenaire
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          className="md:hidden p-2 text-ink"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        className={`md:hidden fixed inset-0 top-16 z-40 transition-opacity duration-200 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
      >
        <div
          className="absolute inset-0 bg-black/50"
          onClick={close}
        />
        <div
          ref={panelRef}
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-out overflow-y-auto ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <ul className="px-6 py-8 flex flex-col gap-1">
            {links.map((l, i) => (
              <li key={l.href}>
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={l.href}
                  onClick={close}
                  className="block text-base font-medium text-ink py-3 border-b border-surface hover:text-brand transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-6">
              <a
                href={whatsappLink('Bonjour KotaCar, je souhaite devenir partenaire.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="inline-flex items-center justify-center gap-2 w-full bg-brand text-white text-sm font-semibold px-5 py-3 rounded-full"
              >
                Devenir partenaire
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
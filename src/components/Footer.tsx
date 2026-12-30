import { Phone } from 'lucide-react'
import { KOTACAR_PHONE_DISPLAY, whatsappLink } from '../config'
import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Accueil', href: '/#accueil' },
  { label: 'Particuliers', href: '/#particuliers' },
  { label: 'Agences', href: '/#agences' },
  { label: 'Comment ça marche', href: '/#fonctionnement' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-white rounded-xl px-3 py-2">
              <img src="/logo.png" alt="Logo KotaCar" className="h-8 w-auto" />
              <span className="text-lg font-extrabold tracking-tight text-ink">
                Kota<span className="text-brand">Car</span>
              </span>
            </div>
            <p className="mt-4 text-white/60 text-sm leading-relaxed max-w-xs">
              La plateforme de réservation automobile en préparation au Congo.
            </p>
            <a
              href={whatsappLink('Bonjour KotaCar, je souhaite prendre contact.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              <Phone size={16} /> Nous contacter sur WhatsApp
            </a>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Informations</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>Brazzaville, République du Congo</li>
              <li>Téléphone / WhatsApp : {KOTACAR_PHONE_DISPLAY}</li>
            </ul>
            <div className="mt-4 flex flex-col gap-2">
              <Link to="/mentions-legales" className="text-sm text-white/60 hover:text-white transition-colors">
                Mentions légales
              </Link>
              <Link to="/politique-confidentialite" className="text-sm text-white/60 hover:text-white transition-colors">
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© 2026 KotaCar. Tous droits réservés.</p>
          <p>Bientôt à Brazzaville et Pointe-Noire.</p>
        </div>
      </div>
    </footer>
  )
}
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const faqs = [
  {
    q: "Qu'est-ce que KotaCar ?",
    a: "KotaCar est une plateforme de réservation de véhicules qui réunira plusieurs agences de location et propriétaires indépendants.",
  },
  {
    q: 'Où sera disponible KotaCar ?',
    a: 'KotaCar prépare son lancement à Brazzaville et Pointe-Noire, en République du Congo.',
  },
  {
    q: 'Puis-je réserver avec chauffeur ?',
    a: 'Oui, lorsque le partenaire propose cette option.',
  },
  {
    q: 'Puis-je réserver sans chauffeur ?',
    a: 'Oui, selon les conditions définies par le partenaire et le véhicule.',
  },
  {
    q: 'Les tarifs sont-ils identiques pour tous les véhicules ?',
    a: 'Non. Chaque partenaire définit ses propres tarifs et conditions.',
  },
  {
    q: 'Comment devenir partenaire ?',
    a: 'Contactez notre équipe sur WhatsApp ou remplissez le formulaire prévu à cet effet.',
  },
  {
    q: "L'application est-elle déjà disponible\u00A0?",
    a: "Pas encore. KotaCar est actuellement en phase de préparation.",
  },
]

export default function FAQSection() {
  const { ref, visible } = useReveal()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-14 sm:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`text-center transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Les réponses à vos questions.
          </h2>
        </div>

        <div className="mt-10 divide-y divide-black/5 border-t border-b border-black/5">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-ink">{f.q}</span>
                  <ChevronDown
                    size={20}
                    className={`text-muted shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && <p className="pb-5 text-muted leading-relaxed">{f.a}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
import { whatsappLink } from '../config'
import { ArrowRight } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

export default function FinalCTASection() {
  const { ref, visible } = useReveal()
  return (
    <section className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`relative overflow-hidden rounded-3xl bg-brand px-6 sm:px-12 py-14 sm:py-18 text-center transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-brand-dark/40 blur-2xl" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Une voiture à réserver ? Des véhicules à proposer ?
            </h2>
            <p className="mt-4 text-white/85 text-lg">
              KotaCar prépare une nouvelle façon de trouver et de proposer des
              voitures de location au Congo.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="#particuliers"
                className="inline-flex items-center justify-center gap-2 bg-white text-brand font-semibold px-7 py-3.5 rounded-full hover:bg-surface transition-colors"
              >
                Découvrir KotaCar
              </a>
              <a
                href={whatsappLink('Bonjour KotaCar, je souhaite devenir partenaire.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold px-7 py-3.5 rounded-full border border-white/30 transition-colors"
              >
                Devenir partenaire
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
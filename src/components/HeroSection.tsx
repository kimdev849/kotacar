import { ArrowRight } from 'lucide-react'
import { images } from '../images'
import { whatsappLink } from '../config'
import { useReveal } from '../hooks/useReveal'

export default function HeroSection() {
  const { ref, visible } = useReveal()
  return (
    <section
      id="accueil"
      className="relative min-h-[92vh] flex items-center overflow-hidden"
    >
      <img
        src={images.hero}
        alt="Véhicule premium"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white to-transparent" />

      <div
        ref={ref}
        className={`relative max-w-7xl mx-auto px-5 sm:px-8 w-full pt-24 sm:pt-28 pb-20 transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] tracking-tight">
            La voiture qu'il vous faut, simplement.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
            Trouvez et réservez votre voiture auprès de plusieurs agences et
            propriétaires.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#particuliers"
              className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              Découvrir KotaCar
              <ArrowRight size={18} />
            </a>
            <a
              href={whatsappLink('Bonjour KotaCar, je souhaite devenir partenaire.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-full border border-white/30 transition-colors"
            >
              Devenir partenaire
            </a>
          </div>

          <p className="mt-6 text-xs sm:text-sm text-white/60">
            Brazzaville · Pointe-Noire
          </p>
        </div>
      </div>
    </section>
  )
}
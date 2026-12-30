import screen1 from '../assets/1.jpg'
import screen2 from '../assets/2.jpg'
import screen3 from '../assets/3.jpg'
import { useReveal } from '../hooks/useReveal'

const steps = [
  {
    n: '01',
    title: 'Découvrez',
    text: 'Retrouvez les véhicules disponibles sur la plateforme.',
    img: screen1,
    alt: "Écran d'accueil de l'application KotaCar",
  },
  {
    n: '02',
    title: 'Choisissez',
    text: 'Parcourez les offres et trouvez votre voiture.',
    img: screen2,
    alt: 'Catalogue des véhicules de l\'application KotaCar',
  },
  {
    n: '03',
    title: 'Réservez',
    text: 'Consultez les détails et préparez votre réservation.',
    img: screen3,
    alt: "Fiche et réservation d'un véhicule dans l'application KotaCar",
  },
]

export default function MobileAppSection() {
  const { ref, visible } = useReveal()
  return (
    <section id="application" className="py-20 sm:py-28 bg-ink text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-white/50">
            Application mobile
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Votre prochaine réservation commence ici.
          </h2>
          <p className="mt-4 text-white/70 leading-relaxed">
            Les trois captures réelles de l'application.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 lg:gap-10 justify-items-center">
          {steps.map((s) => (
            <div key={s.n} className="flex flex-col items-center text-center max-w-xs">
              <div className="relative">
                <div className="rounded-[2.4rem] border-[6px] border-white/10 bg-black shadow-2xl overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.alt}
                    className="block w-[220px] sm:w-[200px] md:w-[230px] lg:w-[260px] h-auto"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="mt-6">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand">
                  {s.n} · {s.title}
                </span>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">
                  {s.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/15 rounded-xl px-5 py-3">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" aria-hidden>
              <path d="M3 20.5V3.5c0-.9 1-1.4 1.8-.9l14 8.5c.7.4.7 1.4 0 1.8l-14 8.5c-.8.5-1.8 0-1.8-.9z" />
            </svg>
            <div className="text-left">
              <p className="text-[10px] text-white/60">Bientôt disponible sur</p>
              <p className="text-sm font-semibold">Google Play</p>
            </div>
          </div>
          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/15 rounded-xl px-5 py-3">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" aria-hidden>
              <path d="M17.5 12.5c0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-3-.8-1.5 0-2.9.9-3.7 2.3-1.6 2.7-.4 6.7 1.1 8.9.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.8 3-.8 1.4 0 1.8.8 3 .8 1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.7-1-2.7-3.6zM15.2 5.8c.6-.8 1.1-1.8 1-2.8-1 .1-2.1.6-2.8 1.4-.6.7-1.2 1.8-1 2.8 1 .1 2.1-.5 2.8-1.4z" />
            </svg>
            <div className="text-left">
              <p className="text-[10px] text-white/60">Bientôt disponible sur</p>
              <p className="text-sm font-semibold">App Store</p>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-white/50">
          Application bientôt disponible.
        </p>
      </div>
    </section>
  )
}
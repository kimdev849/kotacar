import { useState } from 'react'
import screen1 from '../assets/1.jpg'
import screen2 from '../assets/2.jpg'
import screen3 from '../assets/3.jpg'
import googlePlayBadge from '../assets/google-play-badge.png'
import appStoreBadge from '../assets/app-store-badge.svg'
import { useReveal } from '../hooks/useReveal'

const screens = [
  { img: screen1, alt: "Écran d'accueil de l'application KotaCar" },
  { img: screen2, alt: "Catalogue des véhicules de l'application KotaCar" },
  { img: screen3, alt: "Fiche et réservation d'un véhicule dans l'application KotaCar" },
]

export default function MobileAppSection() {
  const { ref, visible } = useReveal()
  const [popupOpen, setPopupOpen] = useState(false)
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
            Emportez KotaCar partout avec vous.
          </h2>
        </div>

        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-6 lg:gap-10 items-end justify-items-center">
          {screens.map((s, i) => (
            <div
              key={s.alt}
              className={`relative w-full max-w-[240px] sm:max-w-[200px] md:max-w-[230px] lg:max-w-[250px] ${
                i === 1 ? 'sm:-translate-y-8' : ''
              }`}
            >
              <div className="rounded-[2.2rem] border-[5px] border-white/10 bg-black overflow-hidden shadow-2xl">
                <img
                  src={s.img}
                  alt={s.alt}
                  className="block w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 sm:mt-20 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => setPopupOpen(true)}
              aria-label="Google Play, bientôt disponible"
              className="flex items-center justify-center w-[160px] sm:w-[180px] h-[48px] sm:h-[54px] shrink-0"
            >
              <img
                src={googlePlayBadge}
                alt="Bientôt disponible sur Google Play"
                className="max-w-full max-h-full w-auto h-auto object-contain"
                loading="lazy"
              />
            </button>
            <button
              type="button"
              onClick={() => setPopupOpen(true)}
              aria-label="App Store, bientôt disponible"
              className="flex items-center justify-center w-[160px] sm:w-[180px] h-[48px] sm:h-[54px] shrink-0"
            >
              <img
                src={appStoreBadge}
                alt="Bientôt disponible sur l'App Store"
                className="max-w-full max-h-full w-auto h-auto object-contain"
                loading="lazy"
              />
            </button>
          </div>
        </div>

        {popupOpen && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="store-popup-title"
          >
            <div
              className="absolute inset-0 bg-black/60"
              onClick={() => setPopupOpen(false)}
              aria-hidden
            />
            <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 sm:p-8 text-center">
              <h3 id="store-popup-title" className="text-lg sm:text-xl font-bold text-ink tracking-tight">
                Bientôt disponible !
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                KotaCar prépare son arrivée sur cette plateforme.
              </p>
              <button
                type="button"
                onClick={() => setPopupOpen(false)}
                className="mt-6 inline-flex items-center justify-center bg-brand hover:bg-brand-dark text-white font-semibold px-7 py-2.5 rounded-full transition-colors"
              >
                Compris
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
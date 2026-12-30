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

function showToast() {
  let el = document.getElementById('kotacar-toast')
  if (!el) {
    el = document.createElement('div')
    el.id = 'kotacar-toast'
    el.setAttribute('role', 'status')
    el.setAttribute('aria-live', 'polite')
    el.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] opacity-0 translate-y-2 pointer-events-none transition-all duration-300'
    el.innerHTML = '<div class="bg-white/95 text-ink text-sm font-medium px-5 py-3 rounded-2xl shadow-lg border border-black/5 flex items-center gap-2 whitespace-nowrap"><span class="w-2 h-2 rounded-full bg-brand shrink-0"></span>Bientôt disponible sur cette plateforme !</div>'
    document.body.appendChild(el)
  }
  try { (window as any).__step = 'reflow'; void el.offsetWidth; (window as any).__step = 'remove'; el.classList.remove('opacity-0', 'translate-y-2', 'pointer-events-none'); (window as any).__step = 'add'; el.classList.add('opacity-100', 'translate-y-0'); (window as any).__step = 'done'; (window as any).__clsAfter = el.className; } catch (e) { (window as any).__step = 'ERROR: ' + e; }
  el.classList.add('opacity-100', 'translate-y-0')
  window.clearTimeout((el as any)._t)
  ;(el as any)._t = window.setTimeout(() => {
    el.classList.remove('opacity-100', 'translate-y-0')
    el.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none')
  }, 2000)
}

export default function MobileAppSection() {
  const { ref, visible } = useReveal()

  return (
    <section id="application" className="py-14 sm:py-20 bg-ink text-white overflow-hidden">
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

        <div className="mt-10 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-6 lg:gap-10 items-end justify-items-center">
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

        <div className="mt-10 sm:mt-20 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={showToast}
              aria-label="Google Play, bientôt disponible"
              className="shine flex items-center justify-center w-[160px] sm:w-[180px] h-[48px] sm:h-[54px] shrink-0 hover:scale-105 active:scale-95 transition-transform duration-200"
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
              onClick={showToast}
              aria-label="App Store, bientôt disponible"
              className="shine flex items-center justify-center w-[160px] sm:w-[180px] h-[48px] sm:h-[54px] shrink-0 hover:scale-105 active:scale-95 transition-transform duration-200"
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
      </div>
    </section>
  )
}
import { useState } from 'react'
import { Car, Compass, Truck, Bus } from 'lucide-react'
import { images } from '../images'
import { useReveal } from '../hooks/useReveal'

const categories = [
  {
    icon: Car,
    title: 'Citadines et berlines',
    text: 'Pour vos déplacements quotidiens.',
    img: images.categories.sedan,
  },
  {
    icon: Compass,
    title: 'SUV et 4x4',
    text: "Pour plus d'espace et de confort.",
    img: images.categories.suv,
  },
  {
    icon: Truck,
    title: 'Pick-up',
    text: 'Pour vos déplacements et besoins professionnels.',
    img: images.categories.pickup,
  },
  {
    icon: Bus,
    title: 'Minibus',
    text: 'Pour transporter plusieurs passagers.',
    img: images.categories.van,
  },
]

export default function CategoriesSection() {
  const { ref, visible } = useReveal()
  const [failed, setFailed] = useState<Record<string, boolean>>({})
  return (
    <section id="categories" className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`max-w-2xl transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Quel véhicule recherchez-vous ?
          </h2>
          <p className="mt-3 text-muted">
            Quatre catégories illustrées par de vraies photographies.
          </p>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((c) => {
            const Icon = c.icon
            return (
              <article
                key={c.title}
                className="group bg-white rounded-2xl overflow-hidden border border-black/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-44 overflow-hidden bg-surface">
                  {failed[c.title] ? (
                    <div className="w-full h-full flex items-center justify-center text-brand/40">
                      <Icon size={48} />
                    </div>
                  ) : (
                    <img
                      src={c.img}
                      alt={c.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                      loading="lazy"
                      onError={() => setFailed((f) => ({ ...f, [c.title]: true }))}
                    />
                  )}
                </div>
                <div className="p-5">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand/10 text-brand mb-3">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-semibold text-ink">{c.title}</h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">{c.text}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
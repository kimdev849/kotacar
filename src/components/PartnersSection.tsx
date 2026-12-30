import { LayoutGrid, Sliders, Calendar, Users, TrendingUp } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const advantages = [
  { icon: LayoutGrid, title: 'Présentez votre parc automobile.' },
  { icon: Sliders, title: 'Définissez vos tarifs.' },
  { icon: Calendar, title: 'Gérez vos disponibilités.' },
  { icon: Users, title: 'Proposez vos véhicules avec ou sans chauffeur.' },
  { icon: TrendingUp, title: 'Gagnez en visibilité auprès de nouveaux clients.' },
]

export default function PartnersSection() {
  const { ref, visible } = useReveal()
  return (
    <section id="agences" className="py-14 sm:py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`max-w-3xl transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-brand">
            Espace partenaires
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Vous avez des véhicules à louer ?
          </h2>
          <p className="mt-5 text-muted leading-relaxed">
            Présentez vos véhicules et développez votre visibilité sur KotaCar.
          </p>
        </div>

        <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {advantages.map((a) => {
            const Icon = a.icon
            return (
              <li
                key={a.title}
                className="bg-white rounded-xl border border-black/5 p-5 flex items-start gap-3 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <span className="shrink-0 w-9 h-9 rounded-lg bg-brand/10 text-brand flex items-center justify-center">
                  <Icon size={16} />
                </span>
                <span className="text-sm font-medium text-ink">{a.title}</span>
              </li>
            )
          })}
        </ul>

        <div className="mt-10">
          <a
            href="#contact"
            className="shine inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 active:scale-[0.98]"
          >
            Devenir partenaire
          </a>
        </div>

      </div>
    </section>
  )
}
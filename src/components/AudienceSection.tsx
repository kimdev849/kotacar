import { User, Users, Briefcase, Plane } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const items = [
  {
    icon: User,
    title: 'Déplacements personnels',
    text: 'Pour vos rendez-vous, sorties et déplacements en ville.',
  },
  {
    icon: Users,
    title: 'Familles et événements',
    text: 'Pour vos cérémonies, sorties et déplacements en groupe.',
  },
  {
    icon: Briefcase,
    title: 'Professionnels et entreprises',
    text: 'Pour vos missions, rendez-vous et déplacements professionnels.',
  },
  {
    icon: Plane,
    title: 'Visiteurs',
    text: 'Vous êtes de passage à Brazzaville ou Pointe-Noire ? Trouvez votre véhicule avant votre arrivée.',
  },
]

export default function AudienceSection() {
  const { ref, visible } = useReveal()
  return (
    <section id="particuliers" className="py-20 sm:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`max-w-2xl transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Une voiture selon vos besoins.
          </h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <div
                key={it.title}
                className="bg-white rounded-2xl border border-black/5 p-6 hover:shadow-md transition-shadow"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-brand/10 text-brand mb-4">
                  <Icon size={18} />
                </span>
                <h3 className="font-semibold text-ink">{it.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{it.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
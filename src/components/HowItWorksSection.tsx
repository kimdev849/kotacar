import { UserPlus, Search, CalendarDays, Send, KeyRound } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const steps = [
  { n: '01', icon: UserPlus, title: 'Créez votre compte', text: 'Inscrivez-vous gratuitement sur KotaCar.' },
  { n: '02', icon: Search, title: 'Trouvez votre véhicule', text: 'Parcourez les offres et comparez les modèles.' },
  { n: '03', icon: CalendarDays, title: 'Choisissez vos conditions', text: 'Sélectionnez vos dates et l’option avec ou sans chauffeur, si elle est proposée.' },
  { n: '04', icon: Send, title: 'Réservez', text: 'Envoyez votre demande et suivez les modalités de réservation.' },
  { n: '05', icon: KeyRound, title: 'Récupérez votre voiture', text: 'Rendez-vous auprès du partenaire à la date convenue.' },
]

export default function HowItWorksSection() {
  const { ref, visible } = useReveal()
  return (
    <section id="fonctionnement" className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Recherchez. Choisissez. Réservez.
          </h2>
        </div>

        <div className="mt-10 grid md:grid-cols-5 gap-6">
          {steps.map((s) => {
            const Icon = s.icon
            return (
              <div key={s.n} className="text-center">
                <div className="mx-auto w-14 h-14 rounded-2xl bg-brand/10 text-brand flex items-center justify-center mb-4">
                  <Icon size={22} />
                </div>
                <span className="text-xs font-bold text-brand/60 tracking-widest">{s.n}</span>
                <h3 className="mt-1 font-semibold text-ink text-sm">{s.title}</h3>
                <p className="mt-2 text-xs text-muted leading-relaxed">{s.text}</p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
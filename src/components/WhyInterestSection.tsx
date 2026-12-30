import { useReveal } from '../hooks/useReveal'

export default function WhyInterestSection() {
  const { ref, visible } = useReveal()
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Ne dépendez plus uniquement de votre visibilité habituelle.
          </h2>
          <p className="mt-5 text-muted leading-relaxed">
            Les agences disposent parfois d'un parc automobile intéressant, mais leurs
            véhicules ne sont pas toujours visibles auprès de toutes les personnes qui
            recherchent une location. KotaCar veut rapprocher ceux qui possèdent des
            véhicules et ceux qui en ont besoin.
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            L'objectif est de construire progressivement un réseau de partenaires
            capable de proposer une offre diversifiée et accessible depuis une seule
            plateforme.
          </p>
        </div>
      </div>
    </section>
  )
}
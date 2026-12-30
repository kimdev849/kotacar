import { useReveal } from '../hooks/useReveal'

export default function WhyKotaCarSection() {
  const { ref, visible } = useReveal()
  return (
    <section id="pourquoi" className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`max-w-2xl transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Toutes les offres au même endroit.
          </h2>
          <p className="mt-5 text-muted leading-relaxed max-w-2xl">
            Comparez les véhicules, les tarifs et les conditions avant de réserver.
          </p>
        </div>
      </div>
    </section>
  )
}
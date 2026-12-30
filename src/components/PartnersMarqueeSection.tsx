import { useReveal } from '../hooks/useReveal'

// Automatically includes every image dropped into src/assets/partenaire.
const modules = import.meta.glob('../assets/partenaire/*', { eager: true }) as Record<
  string,
  { default: string }
>
const logos = Object.values(modules).map((m) => m.default)

export default function PartnersMarqueeSection() {
  const { ref, visible } = useReveal()

  const single = logos.length <= 1

  return (
    <section id="partenaires" className="py-12 sm:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`text-center transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Nos partenaires
          </h2>
        </div>
      </div>

      <div className="mt-10 relative flex justify-center">
        {single ? (
          <div className="flex items-center justify-center">
            {logos.map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                aria-hidden="true"
                className="h-12 sm:h-14 w-auto object-contain"
                loading="lazy"
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-16 sm:gap-24 marquee-track w-max">
            {[...logos, ...logos].map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                aria-hidden="true"
                className="h-12 sm:h-14 w-auto object-contain shrink-0"
                loading="lazy"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
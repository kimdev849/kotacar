import { useState, useEffect } from 'react'
import { Building2, User, Phone, MapPin, MessageSquare, Send, X } from 'lucide-react'
import { whatsappLink } from '../config'
import { useReveal } from '../hooks/useReveal'

type FormState = {
  agency: string
  responsible: string
  phone: string
  city: string
}

const initial: FormState = {
  agency: '',
  responsible: '',
  phone: '',
  city: '',
}

export default function ContactSection() {
  const { ref, visible } = useReveal()
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState(false)
  const [open, setOpen] = useState(false)

  const set = (k: keyof FormState, v: string) =>
    setForm((f) => ({ ...f, [k]: v }))

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {}
    if (!form.agency.trim()) e.agency = 'Champ requis'
    if (!form.responsible.trim()) e.responsible = 'Champ requis'
    if (!form.phone.trim()) e.phone = 'Champ requis'
    if (!form.city.trim()) e.city = 'Champ requis'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    const text = [
      'Bonjour KotaCar, je souhaite devenir partenaire.',
      '',
      `Agence / Propriétaire : ${form.agency}`,
      `Responsable : ${form.responsible}`,
      `Téléphone : ${form.phone}`,
      `Ville : ${form.city}`,
    ].join('\n')
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
    setSent(true)
    setForm(initial)
  }

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const fields: { key: keyof FormState; label: string; icon: typeof Building2; type?: string; placeholder: string }[] = [
    { key: 'agency', label: "Nom de l'agence", icon: Building2, placeholder: 'Ex. Auto Congo Location' },
    { key: 'responsible', label: 'Nom du responsable', icon: User, placeholder: 'Ex. Jean Dupont' },
    { key: 'phone', label: 'Numéro de téléphone', icon: Phone, type: 'tel', placeholder: '+242 ...' },
  ]

  const cities = ['Brazzaville', 'Pointe-Noire', 'Autre']

  return (
    <section id="contact" className="py-14 sm:py-20 bg-surface">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`text-center transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Rejoignez les futurs partenaires KotaCar.
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Rejoignez les futurs partenaires KotaCar à Brazzaville et Pointe-Noire.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="shine inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 active:scale-[0.98]"
            >
              Devenir partenaire
            </button>
            <a
              href={whatsappLink('Bonjour KotaCar, je souhaite devenir partenaire.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand transition-colors"
            >
              <MessageSquare size={16} /> Ou contactez-nous sur WhatsApp
            </a>
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl p-5 sm:p-6">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer"
              className="absolute top-3 right-3 text-muted hover:text-ink transition-colors"
            >
              <X size={18} />
            </button>
            <h3 id="contact-modal-title" className="text-lg font-bold text-ink tracking-tight pr-6">
              Devenir partenaire
            </h3>

            <form onSubmit={onSubmit} className="mt-4 space-y-3" noValidate>
              {fields.map((f) => {
                const Icon = f.icon
                return (
                  <div key={f.key}>
                    <label htmlFor={f.key} className="block text-xs font-medium text-ink mb-1">
                      {f.label}
                    </label>
                    <div className="relative">
                      <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                      <input
                        id={f.key}
                        type={f.type || 'text'}
                        value={form[f.key]}
                        onChange={(e) => set(f.key, e.target.value)}
                        placeholder={f.placeholder}
                        className={`w-full pl-9 pr-3 py-2 rounded-lg border bg-white text-sm outline-none transition-colors ${
                          errors[f.key] ? 'border-brand' : 'border-black/10 focus:border-brand'
                        }`}
                      />
                    </div>
                    {errors[f.key] && <p className="mt-0.5 text-xs text-brand">{errors[f.key]}</p>}
                  </div>
                )
              })}

              <div>
                <label htmlFor="city" className="block text-xs font-medium text-ink mb-1">
                  Ville
                </label>
                <div className="relative">
                  <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                  <select
                    id="city"
                    value={form.city}
                    onChange={(e) => set('city', e.target.value)}
                    className={`w-full pl-9 pr-3 py-2 rounded-lg border bg-white text-sm outline-none transition-colors appearance-none ${
                      errors.city ? 'border-brand' : 'border-black/10 focus:border-brand'
                    }`}
                  >
                    <option value="">Choisissez une ville</option>
                    {cities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.city && <p className="mt-0.5 text-xs text-brand">{errors.city}</p>}
              </div>

              <button
                type="submit"
                className="shine w-full inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold py-2.5 rounded-lg transition-all duration-200 active:scale-[0.98]"
              >
                <Send size={14} /> Envoyer
              </button>

              {sent && (
                <p className="text-xs text-green-600 text-center">
                  Demande préparée. Continuez sur WhatsApp.
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  )
}

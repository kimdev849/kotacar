import { useState, useEffect } from 'react'
import { Building2, User, Phone, MapPin, Car, MessageSquare, Send, X } from 'lucide-react'
import { whatsappLink } from '../config'
import { useReveal } from '../hooks/useReveal'

type FormState = {
  agency: string
  responsible: string
  phone: string
  city: string
  vehicles: string
  message: string
}

const initial: FormState = {
  agency: '',
  responsible: '',
  phone: '',
  city: '',
  vehicles: '',
  message: '',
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
    if (!form.vehicles.trim()) e.vehicles = 'Champ requis'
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
      `Nombre de véhicules : ${form.vehicles}`,
      form.message ? `Message : ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
    setSent(true)
    setForm(initial)
  }

  // Lock body scroll + close on Escape when modal open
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
    { key: 'agency', label: "Nom de l'agence ou du propriétaire", icon: Building2, placeholder: 'Ex. Auto Congo Location' },
    { key: 'responsible', label: 'Nom du responsable', icon: User, placeholder: 'Ex. Jean Dupont' },
    { key: 'phone', label: 'Numéro de téléphone', icon: Phone, type: 'tel', placeholder: '+242 ...' },
    { key: 'vehicles', label: 'Nombre de véhicules', icon: Car, type: 'number', placeholder: 'Ex. 5' },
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
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer"
              className="absolute top-4 right-4 text-muted hover:text-ink transition-colors"
            >
              <X size={20} />
            </button>
            <h3 id="contact-modal-title" className="text-xl sm:text-2xl font-bold text-ink tracking-tight pr-8">
              Devenir partenaire KotaCar
            </h3>
            <p className="mt-1 text-sm text-muted">
              Remplissez le formulaire, nous vous recontactons.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
              {fields.map((f) => {
                const Icon = f.icon
                return (
                  <div key={f.key}>
                    <label htmlFor={f.key} className="block text-sm font-medium text-ink mb-1.5">
                      {f.label}
                    </label>
                    <div className="relative">
                      <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                      <input
                        id={f.key}
                        type={f.type || 'text'}
                        value={form[f.key]}
                        onChange={(e) => set(f.key, e.target.value)}
                        placeholder={f.placeholder}
                        className={`w-full pl-10 pr-3 py-2.5 rounded-xl border bg-white text-sm outline-none transition-colors ${
                          errors[f.key] ? 'border-brand' : 'border-black/10 focus:border-brand'
                        }`}
                      />
                    </div>
                    {errors[f.key] && <p className="mt-1 text-xs text-brand">{errors[f.key]}</p>}
                  </div>
                )
              })}

              <div>
                <label htmlFor="city" className="block text-sm font-medium text-ink mb-1.5">
                  Ville
                </label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                  <select
                    id="city"
                    value={form.city}
                    onChange={(e) => set('city', e.target.value)}
                    className={`w-full pl-10 pr-3 py-2.5 rounded-xl border bg-white text-sm outline-none transition-colors appearance-none ${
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
                {errors.city && <p className="mt-1 text-xs text-brand">{errors.city}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-ink mb-1.5">
                  Message complémentaire
                </label>
                <textarea
                  id="message"
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  rows={4}
                  placeholder="Présentez brièvement votre activité..."
                  className="w-full px-3 py-2.5 rounded-xl border border-black/10 bg-white focus:border-brand text-sm outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="shine w-full inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold py-3 rounded-xl transition-all duration-200 active:scale-[0.98]"
              >
                <Send size={16} /> Envoyer ma demande
              </button>

              {sent && (
                <p className="text-sm text-green-600 text-center">
                  Demande préparée. Continuez la conversation sur WhatsApp.
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  )
}
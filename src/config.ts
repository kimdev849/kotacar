// Centralized contact configuration.
// Replace the value below with the official KotaCar phone number (WhatsApp).
export const KOTACAR_PHONE = '+242067811462'

export const KOTACAR_PHONE_DISPLAY = '+242 06 781 14 62'

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${KOTACAR_PHONE.replace(/\D/g, '')}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}
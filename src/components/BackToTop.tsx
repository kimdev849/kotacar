import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Remonter en haut de la page"
      className="shine fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[55] flex items-center justify-center w-11 h-11 rounded-full bg-brand text-white shadow-lg hover:bg-brand-dark transition-all duration-200 active:scale-90"
    >
      <ArrowUp size={20} />
    </button>
  )
}
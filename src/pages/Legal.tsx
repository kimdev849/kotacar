import { Link } from 'react-router-dom'

export default function Legal() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-black/5">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-6">
          <Link to="/" className="text-brand font-semibold">← Retour à l'accueil</Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-5 sm:px-8 py-12">
        <h1 className="text-3xl font-bold text-ink">Mentions légales</h1>
        <p className="mt-6 text-muted leading-relaxed">
          Les informations légales de KotaCar seront complétées avant le lancement
          officiel de la plateforme. Cette page est un emplacement réservé.
        </p>
        <h2 className="mt-8 text-xl font-semibold text-ink">Éditeur</h2>
        <p className="mt-3 text-muted leading-relaxed">
          KotaCar — projet en phase de lancement. Brazzaville, République du Congo.
        </p>
        <h2 className="mt-8 text-xl font-semibold text-ink">Contact</h2>
        <p className="mt-3 text-muted leading-relaxed">
          Le contact se fait actuellement via WhatsApp (voir le footer du site).
        </p>
      </main>
    </div>
  )
}
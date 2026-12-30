import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-black/5">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-6">
          <Link to="/" className="text-brand font-semibold">← Retour à l'accueil</Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-5 sm:px-8 py-12">
        <h1 className="text-3xl font-bold text-ink">Politique de confidentialité</h1>
        <p className="mt-6 text-muted leading-relaxed">
          La politique de confidentialité de KotaCar sera complétée avant le lancement
          officiel. Cette page est un emplacement réservé.
        </p>
        <p className="mt-4 text-muted leading-relaxed">
          Les données collectées via le formulaire de partenariat (nom, téléphone,
          ville, nombre de véhicules, message) sont transmises à l'équipe KotaCar
          via WhatsApp et ne sont pas stockées sur ce site.
        </p>
      </main>
    </div>
  )
}
// components/layout/Footer.tsx
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.9fr_0.9fr_1fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-100">
              Hôtel Brazzaville Premium
            </div>
            <div>
              <h3 className="text-3xl font-semibold tracking-tight text-white">Hôtel Brazzaville</h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                Un lieu de séjour unique à Brazzaville où chaque détail est pensé pour un confort absolu, une élégance discrète et un service irréprochable.
              </p>
            </div>
            <div className="space-y-3 text-sm text-slate-400">
              <p className="font-medium text-slate-100">Horaires d’accueil</p>
              <p>Réception 24h/24</p>
              <p>Service client tous les jours</p>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Liens utiles</h4>
            <ul className="mt-6 space-y-4 text-sm text-slate-300">
              <li>
                <Link href="/rooms" className="transition hover:text-white">Nos chambres</Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-white">Nos services</Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">Contact</Link>
              </li>
              <li>
                <Link href="/admin" className="transition hover:text-white">Espace administrateur</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Contact</h4>
            <ul className="mt-6 space-y-4 text-sm text-slate-300">
              <li>
                <span className="font-medium text-slate-100">Adresse</span>
                <p className="text-slate-400">Avenue de la Paix, Brazzaville, République du Congo</p>
              </li>
              <li>
                <span className="font-medium text-slate-100">Téléphone</span>
                <p className="text-slate-400">+242 06 123 45 67</p>
              </li>
              <li>
                <span className="font-medium text-slate-100">Email</span>
                <p className="text-slate-400">contact@hotelbrazzaville.cg</p>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.8)]">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C9973A]">S'inscrire</p>
            <h4 className="mt-4 text-2xl font-semibold text-white">Recevez nos offres exclusives</h4>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Soyez les premiers informés des promotions, événements et services de prestige.
            </p>
            <form className="mt-8 space-y-4">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-300/20"
              />
              <button
                type="button"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
              >
                Recevoir les offres
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-10 text-sm text-slate-500 sm:flex sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Hôtel Brazzaville. Tous droits réservés.</p>
          <p>Design premium | Service haut de gamme</p>
        </div>
      </div>
    </footer>
  )
}
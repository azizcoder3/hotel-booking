// app/(auth)/login/page.tsx
import { login } from './actions'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-gray-900">
            Connexion Hôtel
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Accédez à vos réservations
          </p>
        </div>
        
        <form className="mt-8 space-y-6" action={login}>
          <div className="-space-y-px rounded-md shadow-sm">
            {/* Email ou Identifiant */}
            <div>
              <label htmlFor="email-address" className="sr-only">
                Adresse email ou Identifiant
              </label>
              <input
                id="email-address"
                name="email"
                type="text" // <--- IMPORTANT : "text" au lieu de "email"
                autoComplete="username"
                required
                className="relative block w-full rounded-t-md border-0 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:z-10 focus:ring-2 focus:ring-inset focus:ring-[#0D2B55] sm:text-sm sm:leading-6 px-3"
                placeholder="Email ou identifiant (ex: admin)"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Mot de passe
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="relative block w-full rounded-b-md border-0 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:z-10 focus:ring-2 focus:ring-inset focus:ring-[#0D2B55] sm:text-sm sm:leading-6 px-3"
                placeholder="Mot de passe"
              />
            </div>
          </div>

          <div>
            <button
                type="submit"
                className="group relative flex w-full justify-center rounded-md bg-[#C9973A] px-3 py-2 text-sm font-semibold text-white hover:bg-[#B28634] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2B55]"
                >
                Se connecter
            </button>
          </div>
        </form>
        <div className="text-center mt-6">
    <p className="text-sm text-gray-600">
        Pas encore de compte ?{' '}
        <Link href="/register" className="font-medium text-[#0D2B55] hover:text-[#C9973A]">
            Créer un compte gratuitement
        </Link>
    </p>
</div>
      </div>
    </div>
  )
}
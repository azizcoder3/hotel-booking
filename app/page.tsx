//
import Link from "next/link";
import Image from "next/image";
import { Star, Wifi, Coffee, MapPin, ArrowRight, Play, Camera, Sparkles } from "lucide-react";
import ServicesSlider from "@/components/home/ServicesSlider";
import PackagesSection from "@/components/home/PackagesSection";
import HeroSearchForm from "@/components/home/HeroSearchForm";
import PriceDisplay from "@/components/ui/PriceDisplay";

export default function Home() {
  const galleryImages = [
    { src: "/images/services/pool.jpeg", alt: "Piscine de l'hôtel" },
    { src: "/images/services/restaurant-elegant.jpeg", alt: "Restaurant élégant" },
    { src: "/images/services/spa-massage-room.jpeg", alt: "Salle de spa" },
    { src: "/images/services/conference.jpeg", alt: "Salle de conférence" },
    { src: "/images/rooms/suite-deluxe-main.jpeg", alt: "Suite deluxe" },
    { src: "/images/rooms/penthouse-main.jpeg", alt: "Penthouse" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 py-12 md:py-16">
        
        {/* Image de fond */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/bg-hotel.webp"
            alt="Vue magnifique de l'hôtel"
            fill
            className="object-cover brightness-[0.60]"
            priority
          />
        </div>

        {/* Contenu Texte */}
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <span className="text-[#C9973A] font-bold tracking-[0.2em] uppercase text-sm mb-6 block animate-fade-in">
            Bienvenue au paradis
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-tight drop-shadow-lg">
            L&apos;élégance ultime au <br />
            cœur de <span className="text-transparent bg-clip-text bg-linear-to-r from-[#C9973A] via-[#D7B26F] to-white">Brazzaville</span>
          </h1>
          <p className="text-xl text-gray-100 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Découvrez un séjour d&apos;exception où l&apos;élégance, le raffinement et l&apos;hospitalité congolaise se rencontrent pour créer une expérience inoubliable.
          </p>
        </div>

        {/* BARRE DE RECHERCHE */}
        <div className="relative z-20 w-full max-w-6xl px-4 pt-8">
            <HeroSearchForm />
        </div>
      </section>

      {/* 2. NOS ATOUTS (Features) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Tout pour votre confort</h2>
            <p className="mt-4 text-gray-600">Nous avons pensé à chaque détail pour rendre votre séjour parfait.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Atout 1 */}
            <div className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="w-16 h-16 bg-[#0D2B55] rounded-full flex items-center justify-center mx-auto mb-6">
                <Wifi className="w-8 h-8 text-[#C9973A]" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Wi-Fi Haut Débit</h3>
              <p className="text-gray-500">Restez connecté partout dans l&apos;hôtel avec notre fibre optique gratuite.</p>
            </div>

            {/* Atout 2 */}
            <div className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="w-16 h-16 bg-[#0D2B55] rounded-full flex items-center justify-center mx-auto mb-6">
                <Coffee className="w-8 h-8 text-[#C9973A]" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Petit-déjeuner Inclus</h3>
              <p className="text-gray-500">Commencez la journée avec notre buffet continental varié et frais.</p>
            </div>

            {/* Atout 3 */}
            <div className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="w-16 h-16 bg-[#0D2B55] rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-[#C9973A]" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Emplacement Idéal</h3>
              <p className="text-gray-500">Situé en plein centre, à 5 minutes de la plage et des commerces.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GALERIE D'IMAGES */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center rounded-full bg-cyan-100 px-3 py-1 text-sm font-semibold text-cyan-700">
                <Camera className="mr-2 h-4 w-4" /> Galerie de l&apos;hôtel
              </span>
              <h2 className="mt-4 text-3xl font-bold text-gray-900">Des espaces élégants à découvrir</h2>
              <p className="mt-3 text-lg text-gray-600">Des vues, des services et des détails qui reflètent le standing de notre établissement.</p>
            </div>
            <div className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 shadow-sm">
              Voir toute la galerie
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div key={image.alt} className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold text-gray-900">{image.alt}</p>
                  <p className="mt-1 text-sm text-gray-500">{index % 2 === 0 ? "Élégance et confort" : "Un cadre raffiné"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VIDÉO - EXPÉRIENCE HÔTEL */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 shadow-2xl">
            <div className="absolute inset-0">
              <Image
                src="/images/services/pool.jpeg"
                alt="Vidéo hôtel"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>
            <div className="relative px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
              <div className="max-w-3xl">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
                  Cinématique
                </span>
                <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  Vivez l&apos;expérience
                  <span className="block text-5xl text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-white to-cyan-200">
                    Boulevard en images
                  </span>
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
                  Un aperçu visuel pensé pour séduire vos visiteurs, avec une présentation élégante et immersive qui donne envie de réserver.
                </p>
              </div>

              <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button className="inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-base font-semibold text-slate-900 shadow-xl shadow-black/20 transition hover:scale-[1.02]">
                  <span className="mr-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
                    <Play className="h-5 w-5" />
                  </span>
                  Tour vidéo 2026
                </button>
                <div className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-slate-100">
                  2 minutes pour tout voir.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. APERÇU DES CHAMBRES (Preview) */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Nos Chambres Favorites</h2>
              <p className="mt-2 text-gray-600">Choisissez l&apos;hébergement qui vous correspond.</p>
            </div>
            <Link href="/rooms" className="hidden md:flex items-center text-[#C9973A] font-semibold hover:text-[#B28634]">
              Voir tout le catalogue <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Carte 1 : Suite Deluxe */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/images/rooms/suite-deluxe-main.jpeg" // Utilise ton image locale si possible, sinon garde l'ancienne
                  alt="Suite Deluxe"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Suite Deluxe Océan</h3>
                    <div className="flex items-center mt-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-500 ml-1">4.9 (120 avis)</span>
                    </div>
                  </div>
                  {/* Carte 1 : Suite Deluxe */}
                  {/* Remplacer : <span className="text-xl font-bold text-[#0D2B55]">250€<span... */}
                  <span className="text-xl font-bold text-[#C9973A]">
                    <PriceDisplay amount={250} />
                    <span className="text-sm text-gray-500 font-normal">/nuit</span>
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                  Une suite spacieuse avec vue sur l&apos;océan, lit King Size et salle de bain en marbre.
                </p>
                {/* CORRECTION ICI 👇 */}
                <Link href="/rooms/suite-deluxe-ocean" className="block w-full py-3 text-center border border-[#C9973A] text-[#C9973A] font-semibold rounded-lg hover:bg-[#C9973A] hover:text-white transition-colors">
                  Réserver
                </Link>
              </div>
            </div>

            {/* Carte 2 : Chambre Double */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/images/rooms/double-urbaine-main.jpeg"
                  alt="Chambre Double"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Chambre Double Confort</h3>
                    <div className="flex items-center mt-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-500 ml-1">4.7 (85 avis)</span>
                    </div>
                  </div>
                  {/* Carte 2 : Chambre Double */}
                  {/* Remplacer : 140€ */}
                  <span className="text-xl font-bold text-[#C9973A]">
                    <PriceDisplay amount={140} />
                    <span className="text-sm text-gray-500 font-normal">/nuit</span>
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                  Parfaite pour les couples, avec tout le confort nécessaire et un balcon privé.
                </p>
                {/* CORRECTION ICI 👇 */}
                <Link href="/rooms/double-confort-urbaine" className="block w-full py-3 text-center border border-[#C9973A] text-[#C9973A] font-semibold rounded-lg hover:bg-[#C9973A] hover:text-white transition-colors">
                  Réserver
                </Link>
              </div>
            </div>

            {/* Carte 3 : Penthouse */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/images/rooms/penthouse-main.jpeg"
                  alt="Penthouse"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Penthouse Royal</h3>
                    <div className="flex items-center mt-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-500 ml-1">5.0 (24 avis)</span>
                    </div>
                  </div>
                  {/* Carte 3 : Penthouse */}
                  {/* Remplacer : 550€ */}
                  <span className="text-xl font-bold text-[#C9973A]">
                    <PriceDisplay amount={550} />
                    <span className="text-sm text-gray-500 font-normal">/nuit</span>
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                  L&apos;expérience ultime. Dernier étage, terrasse panoramique et jacuzzi privé.
                </p>
                {/* CORRECTION ICI 👇 */}
                <Link href="/rooms/penthouse-hotel-luxe" className="block w-full py-3 text-center border border-[#C9973A] text-[#C9973A] font-semibold rounded-lg hover:bg-[#C9973A] hover:text-white transition-colors">
                  Réserver
                </Link>
              </div>
            </div>

          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link href="/rooms" className="inline-flex items-center text-[#0D2B55] font-semibold hover:text-[#C9973A]">
              Voir tout le catalogue <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      

        {/* 3. NOUVELLE SECTION : SLIDER SERVICES */}
      <section>
        <div className="text-center bg-gray-900 pt-16 pb-4 px-4">
            <h2 className="text-3xl font-bold text-white">Nos Expériences Uniques</h2>
            <p className="mt-4 text-[#C9973A] max-w-2xl mx-auto">Plus qu&apos;un simple hôtel, découvrez un monde de services conçus pour votre plaisir.</p>
        </div>
        <ServicesSlider />
      </section>

      <section>
        <PackagesSection />
      </section>

        

    </div>
  );
}
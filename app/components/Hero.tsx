'use client'

import { motion } from 'framer-motion'
import { ChevronDown, MapPin, Star } from 'lucide-react'
import Image from 'next/image'
import { RESERVASI_URL, generateWhatsAppUrl } from '@/lib/utils'
import { Wave } from './ui'

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay },
})

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden text-white">
      <Image
        src="/images/gallery/02-eksterior-rumah-akbar-cover.png.png"
        alt="Rumah Akbar Guest House, rumah putih dengan halaman luas dan hammock"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Warna laut di atas foto, supaya tulisan terbaca */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-primary/50 to-ink/85" />

      <div className="mx-auto flex min-h-[92svh] max-w-6xl flex-col justify-end px-4 pb-28 pt-32 sm:px-6 md:pb-36">
        <motion.p
          {...fade(0.05)}
          className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold backdrop-blur-md"
        >
          <MapPin size={16} className="text-accent" /> Private Family Stay · Pantai Balad, Taliwang
        </motion.p>

        <motion.h1
          {...fade(0.15)}
          className="mt-5 max-w-3xl font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl md:text-7xl"
        >
          Rumah Akbar <span className="text-accent">Guest House</span>
        </motion.h1>

        <motion.p {...fade(0.25)} className="mt-5 max-w-xl text-xl text-white/90">
          Villa privat dekat Pantai Balad Taliwang untuk keluarga &amp; wisatawan. Seluruh rumah untuk Anda,
          cukup berjalan kaki ke pantai.
        </motion.p>

        <motion.div {...fade(0.35)} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <div>
            <p className="text-sm text-white/75">Mulai dari</p>
            <p className="font-display text-4xl font-extrabold text-accent sm:text-5xl">
              Rp650.000
              <span className="ml-2 text-base font-medium text-white/80">/ malam · hingga 4 tamu</span>
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 font-semibold backdrop-blur-md">
            <Star size={18} className="fill-accent text-accent" /> Rating 5,0 dari tamu
          </div>
        </motion.div>

        <motion.div {...fade(0.45)} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={RESERVASI_URL} className="btn-sun text-lg">
            📅 Cek Ketersediaan &amp; Pesan
          </a>
          <a href={generateWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            Tanya lewat WhatsApp
          </a>
        </motion.div>
        <p className="mt-4 text-sm text-white/75">Tersedia pemesanan langsung, Airbnb, dan Booking.com</p>
      </div>

      <a
        href="#gallery"
        aria-label="Turun ke galeri"
        className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 animate-bounce text-white/80 md:block"
      >
        <ChevronDown size={30} />
      </a>

      <Wave className="absolute bottom-0 left-0 text-sand" />
    </section>
  )
}

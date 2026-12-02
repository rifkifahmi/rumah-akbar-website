'use client'

import { useState } from 'react'
import { Leaf, Lock, Play, Users, Waves } from 'lucide-react'
import { RESERVASI_URL } from '@/lib/utils'
import { Reveal, SectionTitle, Wave } from './ui'

const YOUTUBE_VIDEO_ID = 'oer8AAAzWjw'

const REASONS = [
  { icon: Waves, title: 'Dekat Pantai Balad', description: 'Lokasi strategis untuk menikmati keindahan Pantai Balad dan sekitarnya.' },
  { icon: Users, title: 'Cocok untuk Keluarga', description: 'Rumah privat yang nyaman untuk keluarga maupun rombongan kecil.' },
  { icon: Lock, title: 'Privasi & Nyaman', description: 'Rumah privat tanpa berbagi area dengan tamu lain.' },
  { icon: Leaf, title: 'Suasana Asri', description: 'Suasana tenang dengan halaman luas dan hammock untuk bersantai.' },
]

/** Video baru dimuat saat diklik, supaya halaman tetap ringan. */
function Video() {
  const [main, setMain] = useState(false)
  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-ink shadow-2xl shadow-primary/30 ring-4 ring-white">
      {main ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
          title="Video suasana Rumah Akbar Guest House"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setMain(true)}
          aria-label="Putar video suasana Rumah Akbar Guest House"
          className="group absolute inset-0 grid place-items-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-90 transition group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          <span className="relative grid h-20 w-20 place-items-center rounded-full bg-accent text-ink shadow-xl transition group-hover:scale-110">
            <Play size={32} className="ml-1 fill-ink" />
          </span>
        </button>
      )}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-foam">
      <Wave className="absolute -top-px left-0 rotate-180 text-sand" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-24 sm:px-6 md:py-32 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Mengapa Rumah Akbar" title="Kenyamanan, privasi, dan lokasi yang pas.">
            Pengalaman menginap yang menyenangkan, tanpa ramai dan tanpa ribet.
          </SectionTitle>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, title, description }, i) => (
              <Reveal key={title} delay={i * 0.08} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-lagoon/15 text-ocean">
                  <Icon size={22} />
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-primary">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">{description}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <Video />
          <p className="mt-4 text-center text-ink/70">Tonton video singkat untuk melihat suasana dan fasilitasnya.</p>
          <div className="mt-5 text-center">
            <a href={RESERVASI_URL} className="btn-ocean">
              📅 Cek Ketersediaan &amp; Pesan
            </a>
          </div>
        </Reveal>
      </div>
      <Wave className="absolute -bottom-px left-0 text-white" />
    </section>
  )
}

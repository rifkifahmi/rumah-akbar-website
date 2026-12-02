'use client'

import { Quote, Star } from 'lucide-react'
import { Reveal, SectionTitle } from './ui'

const REVIEWS = [
  {
    name: 'Eleri',
    source: 'Airbnb',
    text: 'Kami menikmati masa inap yang menyenangkan. Vila modern, bersih, dekat pantai, dan tuan rumah sangat responsif. Sangat direkomendasikan.',
  },
  {
    name: 'Martin',
    source: 'Airbnb',
    text: 'Tempat dan lokasi yang menyenangkan. Saya pasti merekomendasikannya.',
  },
  {
    name: 'Google Maps',
    source: '9 ulasan',
    text: 'Guest House Rumah Akbar memiliki rating sempurna 5.0 dari para tamu yang pernah menginap.',
  },
]

export default function GuestReviews() {
  return (
    <section id="reviews" className="bg-sand pb-20 pt-10 md:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow="Kata tamu" title="Apa kata tamu yang pernah menginap?" center>
          Pengalaman nyata dari tamu Rumah Akbar Guest House.
        </SectionTitle>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal
              key={r.name}
              delay={i * 0.1}
              className={`relative flex flex-col rounded-3xl p-7 ${
                i === 0 ? 'bg-primary text-white md:-translate-y-3' : 'bg-white text-ink shadow-lg shadow-primary/5 ring-1 ring-ink/5'
              }`}
            >
              <Quote size={36} className={i === 0 ? 'text-accent' : 'text-lagoon'} />
              <div className="mt-3 flex gap-0.5" aria-label="5 dari 5 bintang">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} size={18} className="fill-accent text-accent" />
                ))}
              </div>
              <p className={`mt-4 flex-1 text-lg leading-relaxed ${i === 0 ? 'text-white/95' : 'text-ink/80'}`}>“{r.text}”</p>
              <div className="mt-6">
                <p className="font-display text-lg font-bold">{r.name}</p>
                <p className={`text-sm ${i === 0 ? 'text-white/70' : 'text-ink/55'}`}>{r.source}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

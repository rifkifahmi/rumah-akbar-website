'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './ui'

const RATINGS = [
  {
    platform: 'Google Maps',
    score: '5,0',
    of: '5',
    reviews: '9 ulasan',
    logo: '/images/Logos/googlemaps.png',
    url: 'https://maps.app.goo.gl/71U1utDetDFoosc76',
  },
  {
    platform: 'Airbnb',
    score: '5,0',
    of: '5',
    reviews: '2 ulasan',
    logo: '/images/Logos/airbnb.png',
    url: 'https://www.airbnb.co.id/rooms/1638853659702945196',
  },
  {
    platform: 'Booking.com',
    score: '9,0',
    of: '10',
    reviews: '3 ulasan',
    logo: '/images/Logos/bookingdotcom.png',
    url: 'https://www.booking.com/hotel/id/rumah-akbar-villa-taliwang.id.html',
  },
]

export default function TrustIndicators() {
  return (
    <section className="relative z-10 -mt-8 px-4 pb-8 sm:px-6 md:-mt-12">
      <Reveal className="mx-auto max-w-5xl rounded-3xl bg-white p-3 shadow-2xl shadow-primary/10 ring-1 ring-ink/5">
        <p className="px-4 pb-2 pt-3 text-center text-sm font-bold uppercase tracking-[0.2em] text-ocean">
          Dipercaya oleh tamu · penilaian asli dari platform pemesanan
        </p>
        <div className="grid divide-ink/10 md:grid-cols-3 md:divide-x">
          {RATINGS.map((r) => (
            <a
              key={r.platform}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl p-4 transition hover:bg-foam"
            >
              <Image src={r.logo} alt={r.platform} width={56} height={56} className="h-14 w-14 shrink-0 object-contain" />
              <div className="min-w-0 flex-1">
                <div className="font-display text-3xl font-extrabold leading-none text-primary">
                  {r.score}
                  <span className="text-base font-semibold text-ink/50">/{r.of}</span>
                </div>
                <div className="mt-1 text-sm text-ink/70">
                  {r.platform} · {r.reviews}
                </div>
              </div>
              <ArrowUpRight size={20} className="shrink-0 text-ocean transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

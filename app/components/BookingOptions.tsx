'use client'

import Image from 'next/image'
import { CalendarCheck, Check } from 'lucide-react'
import { RESERVASI_URL, generateWhatsAppUrl } from '@/lib/utils'
import { Reveal, SectionTitle, Wave } from './ui'

const OPTIONS = [
  {
    title: 'Pesan Online',
    subtitle: 'Langsung di situs kami',
    logo: null,
    description: 'Pilih tanggal di kalender yang selalu diperbarui, isi data, lalu bayar DP 30%.',
    benefits: ['Tanpa biaya platform', 'Kalender real-time', 'Konfirmasi lewat WhatsApp'],
    button: 'Cek Ketersediaan & Pesan',
    url: RESERVASI_URL,
    external: false,
    featured: true,
  },
  {
    title: 'WhatsApp',
    subtitle: 'Pesan Langsung',
    logo: '/images/Logos/whatsapp.png',
    description: 'Hubungi kami langsung untuk mengecek ketersediaan dan mendapatkan penawaran terbaik.',
    benefits: ['Bisa negosiasi harga', 'Respon langsung pemilik', 'Tanya ketersediaan terlebih dahulu'],
    button: 'Chat WhatsApp',
    url: generateWhatsAppUrl(),
    external: true,
    featured: false,
  },
  {
    title: 'Airbnb',
    subtitle: 'Booking Aman',
    logo: '/images/Logos/airbnb.png',
    description: 'Nikmati kemudahan pembayaran dan promo yang tersedia melalui Airbnb.',
    benefits: ['Promo Airbnb', 'Pembayaran aman', 'Cocok wisatawan internasional'],
    button: 'Lihat Airbnb',
    url: 'https://www.airbnb.co.id/rooms/1638853659702945196',
    external: true,
    featured: false,
  },
  {
    title: 'Booking.com',
    subtitle: 'Booking Praktis',
    logo: '/images/Logos/bookingdotcom.png',
    description: 'Pesan dengan mudah melalui Booking.com dan nikmati promo yang tersedia.',
    benefits: ['Promo Booking.com', 'Booking cepat', 'Beragam metode pembayaran'],
    button: 'Lihat Booking',
    url: 'https://www.booking.com/hotel/id/rumah-akbar-villa-taliwang.id.html',
    external: true,
    featured: false,
  },
]

export default function BookingOptions() {
  return (
    <section id="booking-options" className="relative bg-foam">
      <Wave className="absolute -top-px left-0 rotate-180 text-sand" />
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
        <SectionTitle eyebrow="Cara memesan" title="Pilih cara booking yang paling nyaman." center>
          Rumah Akbar tersedia untuk pemesanan langsung maupun lewat platform terpercaya.
        </SectionTitle>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {OPTIONS.map((o, i) => (
            <Reveal
              key={o.title}
              delay={i * 0.08}
              className={`flex flex-col rounded-3xl p-7 ${
                o.featured
                  ? 'bg-primary text-white shadow-2xl shadow-primary/30 lg:-translate-y-3'
                  : 'bg-white text-ink shadow-md shadow-primary/5 ring-1 ring-ink/5'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                {o.logo ? (
                  <Image src={o.logo} alt="" width={52} height={52} className="h-14 w-14 rounded-xl object-contain" />
                ) : (
                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-accent text-ink">
                    <CalendarCheck size={28} />
                  </span>
                )}
                {o.featured && (
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-ink">REKOMENDASI</span>
                )}
              </div>

              <h3 className="mt-5 font-display text-2xl font-extrabold">{o.title}</h3>
              <p className={`font-semibold ${o.featured ? 'text-accent' : 'text-ocean'}`}>{o.subtitle}</p>
              <p className={`mt-3 text-sm leading-relaxed ${o.featured ? 'text-white/80' : 'text-ink/70'}`}>{o.description}</p>

              <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                {o.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check size={18} className={`mt-0.5 shrink-0 ${o.featured ? 'text-accent' : 'text-lagoon'}`} /> {b}
                  </li>
                ))}
              </ul>

              <a
                href={o.url}
                {...(o.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`mt-7 ${o.featured ? 'btn-sun' : 'btn-ocean'} !w-full !px-4 text-center`}
              >
                {o.button}
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-12 max-w-3xl rounded-3xl bg-white p-6 text-center shadow-md ring-1 ring-ink/5">
          <p className="text-ink/80">
            💡 <strong>Ingin penawaran terbaik?</strong> Hubungi kami lewat WhatsApp untuk mengecek promo, ketersediaan
            tanggal, dan harga terbaik yang tersedia.
          </p>
        </Reveal>
      </div>
      <Wave className="absolute -bottom-px left-0 text-white" />
    </section>
  )
}

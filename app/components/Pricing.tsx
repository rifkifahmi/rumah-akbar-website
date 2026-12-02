'use client'

import { Check, Home, MessageCircle, Users, BadgePercent } from 'lucide-react'
import { RESERVASI_URL, generateWhatsAppUrl } from '@/lib/utils'
import { Reveal, SectionTitle, Wave } from './ui'

const CHIPS = [
  { icon: Home, label: 'Seluruh rumah' },
  { icon: Users, label: 'Hingga 4 tamu' },
  { icon: BadgePercent, label: 'Bisa nego harga' },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-ocean text-white">
      <Wave className="absolute -top-px left-0 rotate-180 text-white" />
      <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
      <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-lagoon/25 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-28 sm:px-6 md:py-36 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionTitle eyebrow="Harga fleksibel" title="Rumah privat untuk keluarga, harga yang bisa disesuaikan." light>
            Pilihan terbaik untuk keluarga yang ingin menikmati rumah privat dekat Pantai Balad.
          </SectionTitle>

          <div className="-mt-4 mb-8 flex flex-wrap gap-3">
            {CHIPS.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 font-semibold ring-1 ring-white/20 backdrop-blur">
                <Icon size={18} className="text-accent" /> {label}
              </span>
            ))}
          </div>

          <Reveal className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur">
            <h3 className="font-display text-xl font-bold">💡 Dapatkan penawaran terbaik</h3>
            <p className="mt-2 text-white/80">Harga dapat berbeda tergantung:</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {['Tanggal menginap', 'Lama menginap', 'Promo Airbnb & Booking.com', 'Jumlah tamu'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check size={18} className="shrink-0 text-accent" /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/70">Hubungi kami untuk mengecek promo yang sedang tersedia.</p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="min-w-0 rounded-[2rem] bg-white p-6 text-ink sm:p-8 shadow-2xl shadow-ink/40 md:p-10">
          <span className="inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-extrabold text-ink">
            Rumah Privat untuk Keluarga
          </span>
          <p className="mt-6 text-ink/60">Mulai dari</p>
          <p className="font-display text-5xl font-extrabold leading-none text-primary sm:text-6xl md:text-7xl">Rp650.000</p>
          <p className="mt-2 text-ink/60">per malam · seluruh rumah · hingga 4 tamu</p>

          <ul className="mt-6 space-y-2.5 text-ink/80">
            {['Semua fasilitas sudah termasuk', 'DP 30%, sisa dibayar saat check-in', 'Pembatalan gratis hingga 7 hari sebelum check-in'].map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <Check size={20} className="mt-0.5 shrink-0 text-lagoon" /> {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3">
            <a href={RESERVASI_URL} className="btn-sun text-lg">
              📅 Cek Ketersediaan &amp; Pesan
            </a>
            <a href={generateWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-line">
              <MessageCircle size={20} /> Tanya Harga Terbaik
            </a>
          </div>
          <p className="mt-4 text-center text-sm text-ink/50">Respon cepat melalui WhatsApp</p>
        </Reveal>
      </div>
      <Wave className="absolute -bottom-px left-0 text-sand" />
    </section>
  )
}

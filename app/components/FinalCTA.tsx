'use client'

import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import { RESERVASI_URL, generateWhatsAppUrl } from '@/lib/utils'
import { Reveal, Wave } from './ui'

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <Image
        src="/images/gallery/03-halaman-dan-parkir.png.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/90 via-primary/85 to-ink/95" />
      <Wave className="absolute -top-px left-0 rotate-180 text-sand" />

      <div className="mx-auto max-w-3xl px-4 py-28 text-center sm:px-6 md:py-36">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">Siap berlibur?</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight md:text-6xl">
            Nikmati suasana tenang, dekat pantai, di rumah yang nyaman.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
            Pilih tanggal Anda sekarang. Tanggal yang masih kosong bisa langsung dipesan.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={RESERVASI_URL} className="btn-sun text-lg">
              📅 Cek Ketersediaan &amp; Pesan Sekarang
            </a>
            <a href={generateWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <MessageCircle size={20} /> Tanya lewat WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

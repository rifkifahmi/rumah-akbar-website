'use client'

import { Clock, MapPin, MessageCircle, Navigation, Waves } from 'lucide-react'
import { PROPERTY_INFO } from '@/lib/constants'
import { generateWhatsAppUrl } from '@/lib/utils'
import { Reveal, SectionTitle } from './ui'

const MAPS_LINK = 'https://maps.app.goo.gl/SeKHCyZgUu57UzAo6'
const MAPS_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5576.573770147825!2d116.79440854765078!3d-8.76412352867855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcc5d853341eb8d%3A0x2af2b63173324cb5!2sGuest%20House%20Rumah%20Akbar!5e0!3m2!1sid!2sid!4v1781866855345!5m2!1sid!2sid'

export default function Location() {
  return (
    <section id="location" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow="Lokasi & kontak" title="Mudah ditemukan, dekat dengan pantai." center>
          Temukan kami di Pantai Balad, Taliwang.
        </SectionTitle>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="space-y-4">
            <div className="rounded-3xl bg-sand p-6">
              <div className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary text-accent">
                  <MapPin size={24} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-primary">Alamat</h3>
                  <p className="mt-1 text-ink/75">{PROPERTY_INFO.location}</p>
                  <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-lagoon/15 px-3 py-1 text-sm font-bold text-ocean">
                    <Waves size={16} /> ±50 meter ke Pantai Balad
                  </p>
                </div>
              </div>
              <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="btn-ocean mt-5 w-full sm:w-auto">
                <Navigation size={18} /> Buka di Google Maps
              </a>
            </div>

            <div className="rounded-3xl bg-sand p-6">
              <div className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary text-accent">
                  <MessageCircle size={24} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-primary">WhatsApp</h3>
                  <a
                    href={`https://wa.me/${PROPERTY_INFO.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block font-bold text-ocean hover:underline"
                  >
                    {PROPERTY_INFO.whatsapp}
                  </a>
                  <p className="mt-1 text-sm text-ink/65">Respon cepat dari pemilik</p>
                </div>
              </div>
              <a href={generateWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-line mt-5 w-full sm:w-auto">
                Chat sekarang
              </a>
            </div>

            <div className="rounded-3xl bg-primary p-6 text-white">
              <div className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/15 text-accent">
                  <Clock size={24} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">Jam menginap</h3>
                  <ul className="mt-1 space-y-1 text-white/85">
                    <li>Check-in mulai <b className="text-accent">14.00</b></li>
                    <li>Check-out sebelum <b className="text-accent">12.00</b></li>
                    <li className="text-sm text-white/70">Butuh jadwal khusus? Hubungi kami via WhatsApp.</li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-[420px] overflow-hidden rounded-[2rem] shadow-2xl shadow-primary/20 ring-4 ring-white lg:h-auto lg:min-h-[560px]">
            <iframe
              title="Peta lokasi Rumah Akbar Guest House"
              src={MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

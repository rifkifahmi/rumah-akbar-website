'use client'

import { BedDouble, Car, CookingPot, Laptop, ShowerHead, Snowflake, TreePalm, Wifi } from 'lucide-react'
import { Reveal, SectionTitle } from './ui'

const FACILITIES = [
  { icon: BedDouble, name: '2 Kamar Tidur', description: 'Nyaman untuk keluarga hingga 4 tamu' },
  { icon: ShowerHead, name: '2 Kamar Mandi', description: 'Bersih dan nyaman digunakan selama menginap' },
  { icon: Snowflake, name: 'AC & TV', description: 'Kamar sejuk dan nyaman untuk beristirahat' },
  { icon: Wifi, name: 'WiFi Gratis', description: 'Internet tersedia di seluruh area rumah' },
  { icon: CookingPot, name: 'Dapur Lengkap', description: 'Kompor, rice cooker, blender, kulkas dan perlengkapan masak' },
  { icon: Laptop, name: 'Area Kerja', description: 'Nyaman untuk bekerja selama menginap' },
  { icon: TreePalm, name: 'Hammock & Halaman', description: 'Area santai dengan suasana asri dan rindang' },
  { icon: Car, name: 'Parkir Gratis', description: 'Area parkir luas dan aman di dalam properti' },
]

export default function Facilities() {
  return (
    <section id="facilities" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow="Fasilitas" title="Semua kebutuhan liburan keluarga sudah tersedia." center>
          Tinggal datang, rumah sudah siap.
        </SectionTitle>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACILITIES.map(({ icon: Icon, name, description }, index) => (
            <Reveal
              key={name}
              delay={(index % 4) * 0.07}
              className="group rounded-3xl border border-ink/5 bg-sand p-6 transition hover:-translate-y-1 hover:bg-foam hover:shadow-xl hover:shadow-primary/10"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-accent transition group-hover:bg-ocean">
                <Icon size={28} />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-primary">{name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

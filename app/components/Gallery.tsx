'use client'

import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import { RESERVASI_URL } from '@/lib/utils'
import { Reveal, SectionTitle } from './ui'

const GALLERY_IMAGES = [
  { id: 2, title: 'Eksterior Rumah', src: '/images/gallery/02-eksterior-rumah-akbar-cover.png.png' },
  { id: 4, title: 'Ruang Keluarga', src: '/images/gallery/04-living-room-main.png' },
  { id: 8, title: 'Kamar Tidur Utama', src: '/images/gallery/08-bedroom-master.png' },
  { id: 9, title: 'Kamar Tidur Twin', src: '/images/gallery/09-bedroom-twin.png' },
  { id: 10, title: 'Kamar Mandi', src: '/images/gallery/10-bathroom.png.png' },
  { id: 5, title: 'Area Makan', src: '/images/gallery/05-dining-area.png' },
  { id: 6, title: 'Dapur', src: '/images/gallery/06-kitchen.png' },
  { id: 7, title: 'Area Dapur', src: '/images/gallery/07-kitchen-appliances.png' },
  { id: 3, title: 'Halaman dan Parkir', src: '/images/gallery/03-halaman-dan-parkir.png.png' },
]

// Tata letak mozaik: foto pertama besar, foto ketiga tinggi, foto terakhir lebar
const POLA: Record<number, string> = {
  0: 'col-span-2 row-span-2',
  2: 'row-span-2',
  8: 'col-span-2 md:col-span-4',
}

export default function Gallery() {
  const [aktif, setAktif] = useState<number | null>(null)
  const geser = useCallback(
    (n: number) => setAktif((i) => (i === null ? null : (i + n + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)),
    [],
  )

  useEffect(() => {
    if (aktif === null) return
    const tombol = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAktif(null)
      if (e.key === 'ArrowRight') geser(1)
      if (e.key === 'ArrowLeft') geser(-1)
    }
    window.addEventListener('keydown', tombol)
    const awal = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', tombol)
      document.body.style.overflow = awal
    }
  }, [aktif, geser])

  const foto = aktif === null ? null : GALLERY_IMAGES[aktif]

  return (
    <section id="gallery" className="bg-sand pb-20 pt-12 md:pb-28 md:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow="Galeri foto" title="Lihat keindahan dan kenyamanan rumahnya.">
          Sentuh foto untuk memperbesar.
        </SectionTitle>

        <div className="grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] md:auto-rows-[13rem] md:grid-cols-4 md:gap-4">
          {GALLERY_IMAGES.map((image, index) => (
            <Reveal key={image.id} delay={(index % 4) * 0.06} className={POLA[index] ?? ''}>
              <button
                type="button"
                onClick={() => setAktif(index)}
                aria-label={`Perbesar foto: ${image.title}`}
                className="group relative block h-full w-full overflow-hidden rounded-3xl bg-sand-deep shadow-md shadow-primary/10"
              >
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  sizes={index === 0 || index === 8 ? '(min-width:768px) 50vw, 100vw' : '(min-width:768px) 25vw, 50vw'}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
                <span className="absolute bottom-3 left-4 right-4 text-left font-display text-base font-bold text-white drop-shadow md:text-lg">
                  {image.title}
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-14 max-w-2xl rounded-3xl bg-primary p-8 text-center text-white md:p-10">
          <h3 className="font-display text-2xl font-extrabold md:text-3xl">Tertarik menginap di Rumah Akbar?</h3>
          <p className="mx-auto mt-3 max-w-lg text-white/80">
            Cek tanggal yang masih tersedia dan pesan langsung, atau hubungi kami lewat WhatsApp untuk harga dan promo.
          </p>
          <a href={RESERVASI_URL} className="btn-sun mt-6">
            📅 Cek Ketersediaan &amp; Pesan
          </a>
        </Reveal>
      </div>

      {foto && aktif !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galeri foto"
          className="fixed inset-0 z-[60] flex flex-col bg-ink"
          onClick={() => setAktif(null)}
        >
          <div className="flex items-center justify-between p-3 text-white" onClick={(e) => e.stopPropagation()}>
            <span className="font-semibold">
              {aktif + 1} / {GALLERY_IMAGES.length} · {foto.title}
            </span>
            <button
              type="button"
              autoFocus
              onClick={() => setAktif(null)}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Tutup"
            >
              <X size={22} />
            </button>
          </div>
          <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={foto.src} alt={foto.title} fill sizes="100vw" className="object-contain" priority />
          </div>
          <div className="flex justify-center gap-4 p-4" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => geser(-1)} className="btn-ghost" aria-label="Foto sebelumnya">
              <ChevronLeft size={20} /> Sebelumnya
            </button>
            <button type="button" onClick={() => geser(1)} className="btn-ghost" aria-label="Foto berikutnya">
              Berikutnya <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

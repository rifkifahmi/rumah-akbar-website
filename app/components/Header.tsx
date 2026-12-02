'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { RESERVASI_URL } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Galeri', href: '#gallery' },
  { label: 'Fasilitas', href: '#facilities' },
  { label: 'Harga', href: '#pricing' },
  { label: 'Ulasan', href: '#reviews' },
  { label: 'Lokasi', href: '#location' },
  { label: 'FAQ', href: '#faq' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-white/90 shadow-sm shadow-ink/5 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="flex items-center gap-3" aria-label="Rumah Akbar Guest House, ke atas">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent font-display text-lg font-extrabold text-ink">
            RA
          </span>
          <span className={`font-display text-lg font-bold leading-tight transition-colors ${solid ? 'text-primary' : 'text-white'}`}>
            Rumah Akbar
            <span className={`hidden text-[11px] font-medium tracking-wider sm:block ${solid ? 'text-ink/60' : 'text-white/80'}`}>
              GUEST HOUSE · PANTAI BALAD
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold transition-colors hover:text-accent ${solid ? 'text-ink/80' : 'text-white/90'}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a href={RESERVASI_URL} className="btn-sun whitespace-nowrap !px-4 !py-2.5 text-sm sm:!px-5">
            Cek tanggal
          </a>
          <button
            type="button"
            className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${solid ? 'text-primary' : 'text-white'}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-ink/10 bg-white px-4 pb-5 pt-2 lg:hidden">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3.5 text-lg font-semibold text-primary hover:bg-foam"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

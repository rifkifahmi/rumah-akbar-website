import { MapPin, Phone } from 'lucide-react'

const LINKS = [
  { label: 'Galeri', href: '#gallery' },
  { label: 'Fasilitas', href: '#facilities' },
  { label: 'Harga', href: '#pricing' },
  { label: 'Lokasi', href: '#location' },
  { label: 'FAQ', href: '#faq' },
]

const PLATFORM = [
  { label: 'Pesan Online', href: 'https://reservasi.rumahakbar.com/#pesan' },
  { label: 'Airbnb', href: 'https://www.airbnb.co.id/rooms/1638853659702945196' },
  { label: 'Booking.com', href: 'https://www.booking.com/hotel/id/rumah-akbar-villa-taliwang.id.html' },
  { label: 'WhatsApp', href: 'https://wa.me/6287784786101' },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent font-display text-lg font-extrabold text-ink">RA</span>
            <h3 className="font-display text-2xl font-extrabold">Rumah Akbar Guest House</h3>
          </div>
          <p className="mt-4 max-w-sm text-white/70">Villa privat dekat Pantai Balad Taliwang untuk keluarga dan wisatawan.</p>
          <ul className="mt-5 space-y-2 text-white/80">
            <li className="flex items-center gap-2"><Phone size={18} className="text-accent" /> 0877-8478-6101</li>
            <li className="flex items-center gap-2"><MapPin size={18} className="text-accent" /> Pantai Balad, Taliwang, Sumbawa Barat</li>
          </ul>
        </div>

        <nav aria-label="Menu footer">
          <h4 className="font-display font-bold text-accent">Jelajahi</h4>
          <ul className="mt-4 space-y-2.5">
            {LINKS.map((l) => (
              <li key={l.href}><a href={l.href} className="text-white/80 transition hover:text-white">{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Cara memesan">
          <h4 className="font-display font-bold text-accent">Pesan</h4>
          <ul className="mt-4 space-y-2.5">
            {PLATFORM.map((l) => (
              <li key={l.label}>
                <a href={l.href} target={l.href.includes('rumahakbar') ? undefined : '_blank'} rel="noopener noreferrer" className="text-white/80 transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/50">© 2026 Rumah Akbar Guest House</div>
    </footer>
  )
}

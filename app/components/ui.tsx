'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

/** Muncul pelan saat bagian ini terlihat di layar. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Judul bagian: label kecil, judul besar, dan keterangan. */
export function SectionTitle({
  eyebrow,
  title,
  children,
  center = false,
  light = false,
}: {
  eyebrow: string
  title: string
  children?: ReactNode
  center?: boolean
  light?: boolean
}) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`text-sm font-bold uppercase tracking-[0.2em] ${light ? 'text-accent' : 'text-ocean'}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 font-display text-4xl font-extrabold leading-tight md:text-5xl ${light ? 'text-white' : 'text-primary'}`}>
        {title}
      </h2>
      {children && <p className={`mt-4 text-lg ${light ? 'text-white/80' : 'text-ink/70'}`}>{children}</p>}
    </Reveal>
  )
}

/** Pembatas bergelombang. Warna mengikuti `text-*` pada pembungkus. */
export function Wave({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden
      className={`block h-10 w-full md:h-16 ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <path
        fill="currentColor"
        d="M0,48 C180,96 360,0 540,28 C720,56 900,92 1080,60 C1260,28 1350,36 1440,52 L1440,90 L0,90 Z"
      />
    </svg>
  )
}

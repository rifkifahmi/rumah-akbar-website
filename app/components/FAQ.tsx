'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { FAQ as FAQ_DATA } from '@/lib/constants'
import { Reveal, SectionTitle } from './ui'

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(FAQ_DATA[0]?.id ?? null)

  return (
    <section id="faq" className="bg-sand py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionTitle eyebrow="Pertanyaan umum" title="Yang sering ditanyakan calon tamu." center>
          Jawaban singkat sebelum Anda memesan.
        </SectionTitle>

        <div className="space-y-3">
          {FAQ_DATA.map((item, index) => {
            const open = openId === item.id
            return (
              <Reveal key={item.id} delay={index * 0.04}>
                <div className={`overflow-hidden rounded-2xl bg-white ring-1 transition ${open ? 'shadow-lg shadow-primary/10 ring-lagoon' : 'ring-ink/5'}`}>
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : item.id)}
                    aria-expanded={open}
                    aria-controls={`faq-${item.id}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-bold text-primary">{item.question}</span>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${open ? 'bg-accent text-ink' : 'bg-foam text-ocean'}`}
                    >
                      <Plus size={20} />
                    </motion.span>
                  </button>
                  <motion.div
                    id={`faq-${item.id}`}
                    initial={false}
                    animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 leading-relaxed text-ink/75">{item.answer}</p>
                  </motion.div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

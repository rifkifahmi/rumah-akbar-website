'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { generateWhatsAppUrl } from '@/lib/utils'

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={generateWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp Rumah Akbar"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.8 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 font-bold text-white shadow-xl shadow-ink/30 md:px-5"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40" />
      <MessageCircle size={26} />
      <span className="hidden md:inline">Chat WhatsApp</span>
    </motion.a>
  )
}

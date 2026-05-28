'use client'

import { MessageCircle } from 'lucide-react'

const WHATSAPP_LINK = "https://wa.me/999999999?text=Olá! Gostaria de fazer uma reserva."

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-9999 w-14 h-14 bg-whatsapp hover:bg-whatsapp/90 text-white rounded-full flex items-center justify-center shadow-lg animate-pulse-whatsapp transition-transform hover:scale-110"
      aria-label="Contactar via WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  )
}

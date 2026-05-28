'use client'

import { Phone, MessageCircle, MapPin } from 'lucide-react'

const WHATSAPP_LINK = "https://wa.me/999999999?text=Olá! Gostaria de fazer uma reserva."
const MAPS_LINK = "https://maps.google.com/?q=Cascais,Portugal"

export function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[9998] md:hidden bg-background border-t border-border safe-area-inset-bottom">
      <div className="grid grid-cols-3 divide-x divide-border">
        <a
          href="tel:+999999999"
          className="flex flex-col items-center justify-center py-3 text-foreground hover:bg-muted transition-colors"
        >
          <Phone className="w-5 h-5 mb-1" />
          <span className="text-xs font-medium">Ligar</span>
        </a>
        
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-3 text-whatsapp hover:bg-muted transition-colors"
        >
          <MessageCircle className="w-5 h-5 mb-1" />
          <span className="text-xs font-medium">WhatsApp</span>
        </a>
        
        <a
          href={MAPS_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-3 text-foreground hover:bg-muted transition-colors"
        >
          <MapPin className="w-5 h-5 mb-1" />
          <span className="text-xs font-medium">Mapa</span>
        </a>
      </div>
    </div>
  )
}

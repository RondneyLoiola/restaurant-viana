'use client'

import { motion } from 'framer-motion'
import { Star, Phone, MessageCircle } from 'lucide-react'
import Image from 'next/image'

const WHATSAPP_LINK = "https://wa.me/999999999?text=Olá! Gostaria de fazer uma reserva."

export function Hero() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-[80vh] flex items-center bg-background overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(74, 117, 152, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(74, 117, 152, 0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center mt-20">
          {/* Image Side - 40% */}
          <motion.div 
            className="lg:col-span-2 order-2 lg:order-1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="relative aspect-4/5 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero-restaurant.jpg"
                alt="Interior do Restaurante Casa Viana Cascais"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
              
              {/* Rating Badge */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < 4 ? 'fill-amber-400 text-amber-400' : i === 4 ? 'fill-amber-400/60 text-amber-400' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-foreground">4.6</span>
                  <span className="text-muted-foreground text-sm">(152 avaliações)</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Side - 60% */}
          <motion.div 
            className="lg:col-span-3 order-1 lg:order-2 text-center lg:text-left"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Trust Signal */}
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>Ao serviço de Cascais desde 2012</span>
            </div>

            <h1 className="font-heading text-heading-1 font-bold text-foreground mb-6 text-balance">
              Excelência e Qualidade na Gastronomia Portuguesa
            </h1>
            
            <p className="text-body text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 text-pretty">
              Descubra o sabor autêntico de Portugal no coração de Cascais. Pratos tradicionais preparados com ingredientes frescos e o carinho da cozinha portuguesa de sempre.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-whatsapp hover:bg-whatsapp/90 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-300 shadow-[0_8px_30px_rgba(37,211,102,0.3)] hover:shadow-[0_12px_40px_rgba(37,211,102,0.4)] hover:-translate-y-0.5"
              >
                <MessageCircle className="w-6 h-6" />
                Fazer Reserva
              </a>
              
              <a
                href="tel:+999999999"
                className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-300 shadow-[0_8px_30px_rgba(74,117,152,0.3)] hover:shadow-[0_12px_40px_rgba(74,117,152,0.4)] hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5" />
                +000 999 000 999
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span>Reservas Online</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span>Grupos Bem-vindos</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span>Marisco Fresco</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

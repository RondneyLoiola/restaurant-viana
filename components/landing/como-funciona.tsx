'use client'

import { motion } from 'framer-motion'
import { MessageCircle, CalendarCheck, Utensils, Heart } from 'lucide-react'

const passos = [
  {
    numero: "01",
    icon: MessageCircle,
    titulo: "Entre em Contacto",
    descricao: "Ligue-nos ou envie mensagem pelo WhatsApp para verificar disponibilidade.",
  },
  {
    numero: "02",
    icon: CalendarCheck,
    titulo: "Confirme a Reserva",
    descricao: "Escolha a data, hora e número de pessoas. Confirmamos de imediato.",
  },
  {
    numero: "03",
    icon: Utensils,
    titulo: "Desfrute da Refeição",
    descricao: "Venha até nós e aprecie a autêntica gastronomia portuguesa.",
  },
  {
    numero: "04",
    icon: Heart,
    titulo: "Partilhe a Experiência",
    descricao: "Deixe a sua avaliação e volte sempre que desejar.",
  },
]

export function ComoFunciona() {
  return (
    <section className="py-12 md:py-16 bg-background-alt">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="font-heading text-heading-2 font-bold text-foreground mb-4">
            Como Funciona
          </h2>
          <p className="text-body text-muted-foreground max-w-2xl mx-auto">
            Reservar mesa no Casa Viana é simples e rápido.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {passos.map((passo, index) => (
            <motion.div
              key={passo.numero}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-card rounded-xl p-6 text-center shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
            >
              {/* Number Badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center">
                {passo.numero}
              </div>

              {/* Connector Line */}
              {index < passos.length - 1 && (
                <div className="hidden lg:block absolute top-10 -right-3 w-6 border-t-2 border-dashed border-border" />
              )}

              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 mt-2">
                <passo.icon className="w-8 h-8 text-primary" />
              </div>

              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                {passo.titulo}
              </h3>

              <p className="text-sm text-muted-foreground">
                {passo.descricao}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

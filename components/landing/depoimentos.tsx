'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import Image from 'next/image'

const WHATSAPP_LINK = "https://wa.me/999999999?text=Olá! Gostaria de fazer uma reserva."

const depoimentos = [
  {
    nome: "Maria Santos",
    cargo: "Empresária",
    avatar: "/images/avatar-1.jpg",
    texto: "O melhor restaurante em Cascais! O bacalhau à brás estava simplesmente divinal. Atendimento impecável e ambiente muito acolhedor. Recomendo vivamente.",
    rating: 5,
  },
  {
    nome: "João Ferreira",
    cargo: "Advogado",
    avatar: "/images/avatar-2.jpg",
    texto: "Venho cá regularmente há mais de 5 anos. A qualidade mantém-se sempre excelente. O marisco é sempre fresco e os preços são justos para a qualidade oferecida.",
    rating: 5,
  },
  {
    nome: "Ana Rodrigues",
    cargo: "Médica",
    avatar: "/images/avatar-3.jpg",
    texto: "Celebrámos o aniversário de casamento aqui e foi perfeito. Desde a arroz de pato até às sobremesas, tudo estava delicioso. Voltaremos com certeza!",
    rating: 5,
  },
]

export function Depoimentos() {
  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="font-heading text-heading-2 font-bold text-foreground mb-4">
            O Que Dizem os Nossos Clientes
          </h2>
          <p className="text-body text-muted-foreground max-w-2xl mx-auto">
            Mais de 152 avaliações positivas de clientes satisfeitos.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {depoimentos.map((depoimento, index) => (
            <motion.div
              key={depoimento.nome}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < depoimento.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              
              <p className="text-muted-foreground mb-6 text-pretty">
                {`"${depoimento.texto}"`}
              </p>
              
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-muted">
                  <Image
                    src={depoimento.avatar}
                    alt={depoimento.nome}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="font-semibold text-foreground">{depoimento.nome}</div>
                  <div className="text-sm text-muted-foreground">{depoimento.cargo}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-[0_8px_30px_rgba(74,117,152,0.3)] hover:shadow-[0_12px_40px_rgba(74,117,152,0.4)] hover:-translate-y-0.5"
          >
            Quero a Mesma Experiência
          </a>
        </motion.div>
      </div>
    </section>
  )
}

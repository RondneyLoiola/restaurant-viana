'use client'

import { motion } from 'framer-motion'
import { Users, Star, Calendar, Award } from 'lucide-react'

const estatisticas = [
  {
    icon: Calendar,
    numero: "12+",
    label: "Anos de Atividade",
  },
  {
    icon: Users,
    numero: "50.000+",
    label: "Clientes Servidos",
  },
  {
    icon: Star,
    numero: "4.6",
    label: "Avaliação Média",
  },
  {
    icon: Award,
    numero: "152",
    label: "Avaliações Google",
  },
]

export function Numeros() {
  return (
    <section className="py-12 md:py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="font-heading text-heading-2 font-bold mb-4">
            Os Nossos Números
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Mais de uma década de dedicação à gastronomia portuguesa.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {estatisticas.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary-foreground/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.numero}</div>
              <div className="text-primary-foreground/80">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

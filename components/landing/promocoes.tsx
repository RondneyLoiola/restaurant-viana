'use client'

import { motion } from 'framer-motion'
import { Clock, Users, Utensils, Wine } from 'lucide-react'

const promocoes = [
  {
    icon: Utensils,
    titulo: "Menu do Dia",
    preco: "12,50€",
    descricao: "Entrada + Prato + Sobremesa + Bebida",
    destaque: true,
  },
  {
    icon: Users,
    titulo: "Menu de Grupo",
    preco: "25€/pessoa",
    descricao: "A partir de 8 pessoas. Inclui marisco.",
  },
  {
    icon: Wine,
    titulo: "Happy Hour",
    preco: "-20%",
    descricao: "Vinhos selecionados das 17h às 19h",
  },
  {
    icon: Clock,
    titulo: "Almoço Executivo",
    preco: "9,90€",
    descricao: "Prato do dia + Bebida (seg-sex)",
  },
]

export function Promocoes() {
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
            Promoções e Menus Especiais
          </h2>
          <p className="text-body text-muted-foreground max-w-2xl mx-auto">
            Aproveite as nossas ofertas especiais e desfrute da melhor gastronomia a preços acessíveis.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {promocoes.map((promo, index) => (
            <motion.div
              key={promo.titulo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-card rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 ${
                promo.destaque ? 'ring-2 ring-primary' : ''
              }`}
            >
              {promo.destaque && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  Mais Popular
                </div>
              )}
              
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <promo.icon className="w-6 h-6 text-primary" />
              </div>
              
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                {promo.titulo}
              </h3>
              
              <div className="text-2xl font-bold text-primary mb-2">
                {promo.preco}
              </div>
              
              <p className="text-sm text-muted-foreground">
                {promo.descricao}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

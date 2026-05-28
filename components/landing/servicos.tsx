'use client'

import { motion } from 'framer-motion'
import { Fish, Soup, Cake, Wine, Salad, Beef } from 'lucide-react'

const servicos = [
  {
    icon: Fish,
    titulo: "Marisco Fresco",
    descricao: "Marisco selecionado diariamente, preparado ao momento com todo o sabor do mar.",
  },
  {
    icon: Beef,
    titulo: "Carnes Grelhadas",
    descricao: "Cortes nobres de carne portuguesa grelhados na perfeição com acompanhamentos tradicionais.",
  },
  {
    icon: Soup,
    titulo: "Pratos Tradicionais",
    descricao: "Bacalhau à brás, arroz de pato, cozido à portuguesa e outros clássicos da nossa cozinha.",
  },
  {
    icon: Salad,
    titulo: "Entradas e Petiscos",
    descricao: "Seleção de entradas frias e quentes para começar a refeição em grande estilo.",
  },
  {
    icon: Cake,
    titulo: "Sobremesas Caseiras",
    descricao: "Doces conventuais, pudins e sobremesas tradicionais preparadas diariamente.",
  },
  {
    icon: Wine,
    titulo: "Vinhos Portugueses",
    descricao: "Carta de vinhos cuidadosamente selecionada das melhores regiões de Portugal.",
  },
]

export function Servicos() {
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
            As Nossas Especialidades
          </h2>
          <p className="text-body text-muted-foreground max-w-2xl mx-auto">
            Descubra a variedade da cozinha portuguesa autêntica, preparada com paixão e ingredientes de qualidade.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicos.map((servico, index) => (
            <motion.div
              key={servico.titulo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <servico.icon className="w-7 h-7 text-primary" />
              </div>
              
              <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                {servico.titulo}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {servico.descricao}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

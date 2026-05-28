'use client'

import { motion } from 'framer-motion'
import { Check, Award, Leaf, Heart, Clock } from 'lucide-react'

const diferenciais = [
  {
    icon: Leaf,
    titulo: "Ingredientes Frescos",
    descricao: "Produtos locais selecionados diariamente dos melhores fornecedores da região.",
  },
  {
    icon: Award,
    titulo: "Receitas Tradicionais",
    descricao: "Pratos autênticos da cozinha portuguesa, preparados com técnicas ancestrais.",
  },
  {
    icon: Heart,
    titulo: "Atendimento Personalizado",
    descricao: "Equipa dedicada a proporcionar uma experiência gastronómica memorável.",
  },
  {
    icon: Clock,
    titulo: "Mais de 12 Anos",
    descricao: "Experiência consolidada ao serviço de Cascais e seus visitantes.",
  },
]

const bullets = [
  "Marisco fresco diariamente",
  "Vista privilegiada para o mar",
  "Estacionamento gratuito",
  "Acessibilidade para todos",
]

export function Diferenciais() {
  return (
    <section className="py-12 md:py-16 bg-background-alt">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-heading-2 font-bold text-foreground mb-4">
              Porquê Escolher-nos?
            </h2>
            <p className="text-body text-muted-foreground mb-8">
              O Casa Viana destaca-se pela qualidade, tradição e compromisso com a excelência gastronómica.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {diferenciais.map((diferencial, index) => (
                <motion.div
                  key={diferencial.titulo}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <diferencial.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{diferencial.titulo}</h3>
                    <p className="text-sm text-muted-foreground">{diferencial.descricao}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Checklist */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
          >
            <h3 className="font-heading text-xl font-bold text-foreground mb-6">
              O Que Nos Distingue
            </h3>
            
            <ul className="space-y-4">
              {bullets.map((bullet, index) => (
                <motion.li
                  key={bullet}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="shrink-0 w-6 h-6 bg-success/10 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-success" />
                  </div>
                  <span className="text-foreground">{bullet}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Avaliação média</span>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-foreground text-lg">4.6</span>
                  <span className="text-amber-400">★</span>
                </div>
              </div>
              <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '92%' }} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

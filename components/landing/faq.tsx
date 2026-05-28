'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, MessageCircle } from 'lucide-react'

const WHATSAPP_LINK = "https://wa.me/999999999?text=Olá! Tenho uma dúvida."

const faqs = [
  {
    pergunta: "É necessário fazer reserva?",
    resposta: "Recomendamos que faça reserva, especialmente para fins de semana e feriados. Pode reservar pelo WhatsApp ou telefone. Para grupos de 6 ou mais pessoas, a reserva é obrigatória.",
  },
  {
    pergunta: "Têm opções vegetarianas ou para dietas especiais?",
    resposta: "Sim, temos várias opções vegetarianas no nosso menu. Também conseguimos adaptar pratos para dietas sem glúten ou outras restrições alimentares. Por favor, informe-nos aquando da reserva.",
  },
  {
    pergunta: "Aceitam cartões de crédito?",
    resposta: "Sim, aceitamos todos os cartões de crédito e débito (Visa, Mastercard, American Express). Também aceitamos MB Way e pagamento em numerário.",
  },
  {
    pergunta: "Têm estacionamento?",
    resposta: "Sim, dispomos de estacionamento gratuito para clientes, com capacidade limitada. Em alternativa, existe estacionamento público nas proximidades.",
  },
  {
    pergunta: "Fazem eventos privados ou festas?",
    resposta: "Sim, organizamos eventos privados, festas de aniversário, jantares de empresa e outras celebrações. Contacte-nos para conhecer os nossos menus especiais para grupos.",
  },
  {
    pergunta: "Qual é a política de cancelamento?",
    resposta: "Pedimos que cancele a sua reserva com pelo menos 4 horas de antecedência. Para grupos grandes, solicitamos aviso com 24 horas de antecedência.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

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
            Perguntas Frequentes
          </h2>
          <p className="text-body text-muted-foreground max-w-2xl mx-auto">
            Encontre respostas às questões mais comuns sobre o Casa Viana.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-card rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
                >
                  <span className="font-semibold text-foreground pr-4">{faq.pergunta}</span>
                  <ChevronDown 
                    className={`shrink-0 w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-muted-foreground">
                        {faq.resposta}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 text-center"
          >
            <p className="text-muted-foreground mb-4">Não encontrou a resposta que procurava?</p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Fale connosco pelo WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

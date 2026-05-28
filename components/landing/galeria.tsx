'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const imagens = [
  { src: "/images/galeria-1.jpg", alt: "Prato de bacalhau à brás" },
  { src: "/images/galeria-2.jpg", alt: "Marisco fresco" },
  { src: "/images/galeria-3.jpg", alt: "Interior do restaurante" },
  { src: "/images/galeria-4.jpg", alt: "Arroz de marisco" },
  { src: "/images/galeria-5.jpg", alt: "Sobremesas tradicionais" },
]

export function Galeria() {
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
            Galeria
          </h2>
          <p className="text-body text-muted-foreground max-w-2xl mx-auto">
            Conheça os nossos pratos e o ambiente acolhedor do Casa Viana.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {imagens.map((imagem, index) => (
            <motion.div
              key={imagem.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative aspect-square rounded-xl overflow-hidden group cursor-pointer ${
                index === 0 || index === 5 ? 'md:row-span-2 md:aspect-auto' : ''
              }`}
            >
              <Image
                src={imagem.src}
                alt={imagem.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white font-medium text-sm">{imagem.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Award, Users, ChefHat } from 'lucide-react'

export function Sobre() {
  return (
    <section className="py-12 md:py-16 bg-background-alt">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/sobre-chef.jpg"
                alt="Chef do Casa Viana Cascais"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card rounded-xl p-4 shadow-xl hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <ChefHat className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-foreground">Chef António</div>
                  <div className="text-sm text-muted-foreground">+20 anos de experiência</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="font-heading text-heading-2 font-bold text-foreground mb-6">
              Sobre o Casa Viana
            </h2>
            
            <div className="space-y-4 text-muted-foreground mb-8">
              <p>
                O Casa Viana nasceu em 2012 com um sonho simples: partilhar o melhor da gastronomia portuguesa 
                com os habitantes e visitantes de Cascais.
              </p>
              <p>
                Ao longo de mais de uma década, construímos uma reputação de excelência, 
                baseada em ingredientes frescos, receitas tradicionais e um atendimento que trata cada 
                cliente como família.
              </p>
              <p>
                A nossa equipa, liderada pelo Chef António com mais de 20 anos de experiência, 
                dedica-se diariamente a criar pratos que honram a rica tradição culinária portuguesa.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-foreground text-xl">12+</div>
                  <div className="text-sm text-muted-foreground">Anos de experiência</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-foreground text-xl">50.000+</div>
                  <div className="text-sm text-muted-foreground">Clientes satisfeitos</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { Header } from '@/components/landing/header'
import { Hero } from '@/components/landing/hero'
import { Promocoes } from '@/components/landing/promocoes'
import { Depoimentos } from '@/components/landing/depoimentos'
import { Diferenciais } from '@/components/landing/diferenciais'
import { Localizacao } from '@/components/landing/localizacao'
import { ComoFunciona } from '@/components/landing/como-funciona'
import { Galeria } from '@/components/landing/galeria'
import { FAQ } from '@/components/landing/faq'
import { Servicos } from '@/components/landing/servicos'
import { Sobre } from '@/components/landing/sobre'
import { Numeros } from '@/components/landing/numeros'
import { Footer } from '@/components/landing/footer'
import { WhatsAppButton } from '@/components/landing/whatsapp-button'
import { MobileBottomBar } from '@/components/landing/mobile-bottom-bar'
import { CookieBanner } from '@/components/landing/cookie-banner'

export default function Home() {
  return (
    <main className="min-h-screen pb-16 md:pb-0 overflow-x-hidden">
      <Header />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Order as specified in the brief */}
      <section id="promocoes">
        <Promocoes />
      </section>
      
      <section id="depoimentos">
        <Depoimentos />
      </section>
      
      <section id="diferenciais">
        <Diferenciais />
      </section>
      
      <section id="contacto">
        <Localizacao />
      </section>
      
      <section id="como-funciona">
        <ComoFunciona />
      </section>
      
      <section id="galeria">
        <Galeria />
      </section>
      
      <section id="faq">
        <FAQ />
      </section>
      
      <section id="servicos">
        <Servicos />
      </section>
      
      <section id="sobre">
        <Sobre />
      </section>
      
      <section id="numeros">
        <Numeros />
      </section>
      
      <Footer />
      
      {/* Floating Elements */}
      <WhatsAppButton />
      <MobileBottomBar />
      <CookieBanner />
    </main>
  )
}

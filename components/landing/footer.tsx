'use client'

import { Facebook, Instagram, MapPin, Phone, Mail, ExternalLink } from 'lucide-react'

const WHATSAPP_LINK = "https://wa.me/999999999?text=Olá! Gostaria de saber mais."

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Casa Viana</h3>
            <p className="text-background/70 mb-4">
              Gastronomia portuguesa de excelência no coração de Cascais desde 2012.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 hover:bg-background/20 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 hover:bg-background/20 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <a href="#promocoes" className="hover:text-background transition-colors">Promoções</a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-background transition-colors">Especialidades</a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-background transition-colors">Galeria</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-background transition-colors">Perguntas Frequentes</a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-background transition-colors">Contacto</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-background/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <span>Rua do Centro, 123<br />0000-000 Cascais</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0" />
                <a href="tel:+999999999" className="hover:text-background transition-colors">
                  +000 000 999 999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0" />
                <a href="mailto:geral@casaviana.pt" className="hover:text-background transition-colors">
                  geral@casaviana.pt
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Informações Legais</h4>
            <ul className="space-y-2 text-background/70 text-sm">
              <li>NIF: 123 456 789</li>
              <li>
                <a href="#" className="hover:text-background transition-colors">Política de Privacidade</a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">Termos e Condições</a>
              </li>
              <li>
                <a 
                  href="https://www.livroreclamacoes.pt" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-background transition-colors"
                >
                  Livro de Reclamações
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
            <p className="text-background/50 text-xs mt-4">
              Os seus dados são tratados de acordo com o RGPD.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/50">
          <p>© {new Date().getFullYear()} Casa Viana Cascais. Todos os direitos reservados.</p>
          <p>Ao serviço de Cascais desde 2012</p>
        </div>
      </div>
    </footer>
  )
}

import { motion } from 'motion/react';
import { Instagram, Linkedin, Youtube, Twitter, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-footer-bg text-footer-text pt-16 md:pt-24 2xl:pt-32 3xl:pt-48 pb-12 3xl:pb-24 px-6 md:px-12 lg:px-20 2xl:px-24 3xl:px-32 relative overflow-hidden">
      {/* Subtle decorative background lines */}
      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <path d="M -100,200 Q 400,-100 1100,300" fill="transparent" stroke="currentColor" strokeWidth="1" />
        <path d="M -100,250 Q 500,-50 1100,350" fill="transparent" stroke="currentColor" strokeWidth="1" />
      </svg>
      
      <div className="max-w-[2560px] mx-auto flex flex-col justify-between min-h-[600px] w-full">
        
        <div className="flex flex-col lg:flex-row justify-between w-full h-full relative z-10 gap-16 lg:gap-8">
          
          {/* Left Column: Branding and Links */}
          <div className="flex flex-col gap-12 lg:gap-24">
            <h2 className="font-serif text-[clamp(3rem,8vw,7rem)] tracking-tight leading-none">
              {siteConfig.firstName} {siteConfig.lastName}
            </h2>
            
            <nav className="flex flex-col gap-2 md:gap-3">
              <a href="#portfolio" className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] hover:opacity-70 transition-opacity w-fit">Portfólio</a>
              <a href="#services" className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] hover:opacity-70 transition-opacity w-fit">Serviços</a>
              <a href="#about" className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] hover:opacity-70 transition-opacity w-fit">Sobre</a>
              <a href="#contact" className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] hover:opacity-70 transition-opacity w-fit">Contato</a>
            </nav>
          </div>
          
          {/* Right Column: Newsletter and Social */}
          <div className="flex flex-col gap-16 max-w-md w-full lg:pt-4">
            <div className="space-y-4">
              <h3 className="font-sans text-[clamp(1.25rem,2vw,1.5rem)] font-medium tracking-wide">Newsletter</h3>
              <p className="font-sans text-[clamp(0.875rem,1.5vw,1rem)] opacity-90 leading-relaxed font-light">
                Seu recurso rápido para novas ideias, ferramentas, webinars, workshops e próximos eventos. Acompanhe nosso trabalho criativo de perto.
              </p>
              <button className="mt-2 bg-footer-text text-footer-bg px-5 py-2.5 rounded-full font-medium flex items-center gap-2 hover:bg-white transition-colors text-sm w-fit">
                Inscrever-se <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-sans text-[clamp(1.25rem,2vw,1.5rem)] font-medium tracking-wide">Vamos nos Conectar</h3>
              <p className="font-sans text-[clamp(0.875rem,1.5vw,1rem)] opacity-90 leading-relaxed font-light">
                Você pode acompanhar o que estamos fazendo por toda parte!
              </p>
              <div className="flex gap-3 pt-1">
                 <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="bg-footer-text text-footer-bg p-2.5 rounded-full hover:bg-white transition-colors">
                   <Linkedin className="w-5 h-5 fill-current" />
                 </a>
                 <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="bg-footer-text text-footer-bg p-2.5 rounded-full hover:bg-white transition-colors">
                   <Youtube className="w-5 h-5 fill-current" />
                 </a>
                 <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="bg-footer-text text-footer-bg p-2.5 rounded-full hover:bg-white transition-colors">
                   <Instagram className="w-5 h-5" />
                 </a>
                 <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="bg-footer-text text-footer-bg p-2.5 rounded-full hover:bg-white transition-colors">
                   <Twitter className="w-5 h-5 fill-current" />
                 </a>
              </div>
            </div>
          </div>
          
        </div>
        
        {/* Bottom Section: Legal and Credits */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mt-24 md:mt-32 text-[clamp(0.625rem,1vw,0.875rem)] font-sans tracking-wide opacity-80 gap-6 relative z-10 border-t border-footer-text/20 pt-8 lg:border-none lg:pt-0">
          <div className="space-y-2">
            <p>Dúvidas podem ser enviadas para <a href={`mailto:${siteConfig.email}`} className="underline hover:opacity-70 transition-opacity">{siteConfig.email}</a></p>
            <p>Copyright {currentYear} | Todos os direitos reservados {siteConfig.name} | <a href="#privacy" className="underline hover:opacity-70 transition-opacity">Aviso de Privacidade</a></p>
          </div>
          
          <div className="space-y-2 text-left md:text-right">
            <p>Design: {siteConfig.name}</p>
            <p>Fotos: {siteConfig.name}</p>
          </div>
        </div>
        
      </div>
    </footer>
  );
}

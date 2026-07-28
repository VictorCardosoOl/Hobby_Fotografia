import React from 'react';
import { siteConfig } from '../config';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#fcf8f2] text-[#8c3b3b] flex flex-col font-sans w-full">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start p-6 md:p-12 3xl:p-20 text-sm md:text-base font-bold tracking-widest uppercase">
        <div className="hidden md:block w-32">
          COACHING
        </div>
        
        <div className="text-center font-normal normal-case max-w-2xl mx-auto text-[clamp(1.25rem,2.5vw,2rem)] leading-tight mb-8 md:mb-0">
          Design & Direção Criativa <br/>
          para um mundo mais autêntico, íntimo e belo.
        </div>
        
        <div className="hidden md:block w-32 text-right">
          DESIGN
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex justify-between items-center p-6 md:p-12 3xl:p-20 text-sm md:text-base font-bold tracking-widest uppercase border-t border-[#8c3b3b]/30">
        <div className="w-32">
          <a href="#about" className="hover:opacity-70 transition-opacity">QUEM SOU</a>
        </div>
        
        <div className="text-center font-normal normal-case text-xs md:text-sm tracking-wide flex flex-col items-center gap-2">
          <span className="opacity-80">© {currentYear} {siteConfig.name}</span>
          <div className="flex gap-4">
            <a href="#imprint" className="hover:opacity-70 transition-opacity">imprint</a>
            <a href="#privacy" className="hover:opacity-70 transition-opacity">privacy policy</a>
            <a href="#contact" className="hover:opacity-70 transition-opacity">contact</a>
          </div>
        </div>
        
        <div className="w-32 text-right">
          <a href="#contact" className="hover:opacity-70 transition-opacity">CONTATO</a>
        </div>
      </div>
    </footer>
  );
}

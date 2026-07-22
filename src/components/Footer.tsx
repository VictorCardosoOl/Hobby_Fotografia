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

      {/* Middle Section (The Romantic Story) */}
      <div className="border-t border-b border-[#8c3b3b]/30">
        <div className="max-w-[2560px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#8c3b3b]/30">
          
          {/* Column 1 */}
          <div className="p-8 md:p-12 3xl:p-20 flex items-center">
            <p className="text-[clamp(0.875rem,1.2vw,1.125rem)] font-medium leading-relaxed max-w-md mx-auto">
              Tudo começou com um olhar. Um instante roubado onde a luz tocou o mundo de uma forma que as palavras não conseguiriam descrever. Criei este espaço porque precisava de um refúgio para esses momentos. Um lugar onde a efemeridade da vida pudesse ser eternizada não apenas como pixels, mas como fragmentos da alma.
            </p>
          </div>
          
          {/* Column 2 */}
          <div className="p-8 md:p-12 3xl:p-20 flex items-center">
            <p className="text-[clamp(0.875rem,1.2vw,1.125rem)] font-medium leading-relaxed max-w-md mx-auto">
              Cada linha de código deste site foi tecida com o mesmo cuidado com que ajusto o foco de uma lente. Não se tratava apenas de construir um portfólio, mas de erguer um altar para as nossas memórias. Um santuário digital onde a autenticidade e a vulnerabilidade pudessem respirar livremente, longe do caos frenético das redes sociais.
            </p>
          </div>
          
          {/* Column 3 */}
          <div className="p-8 md:p-12 3xl:p-20 flex items-center">
            <p className="text-[clamp(0.875rem,1.2vw,1.125rem)] font-medium leading-relaxed max-w-md mx-auto">
              Este é o nosso espaço íntimo. Um convite para você desacelerar e observar o mundo através dos meus olhos. Espero que, ao passear por essas galerias, você sinta a mesma paixão e o mesmo amor que dediquei a cada clique e a cada vírgula escrita aqui. Porque, no fim das contas, a arte é apenas a nossa maneira mais bonita de dizer: "eu estive aqui, e eu amei".
            </p>
          </div>

        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex justify-between items-center p-6 md:p-12 3xl:p-20 text-sm md:text-base font-bold tracking-widest uppercase">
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

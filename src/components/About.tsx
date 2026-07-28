import { motion } from 'motion/react';
import { AWARDS } from '../data';
import { siteConfig } from '../config';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-20 lg:py-24 2xl:py-32 px-4 md:px-8 2xl:px-12 3xl:px-20 max-w-[2560px] mx-auto bg-surface">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
        {/* Imagem do fotógrafo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[3/4] overflow-hidden"
        >
          <img 
            src="/the-artisan/pexels-alexisricardoalaurin-30085252.jpg" 
            alt={siteConfig.firstName} 
            className="object-cover w-full h-full"
          />
        </motion.div>

        {/* Biografia Poética */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <span className="block font-sans text-[10px] md:text-xs tracking-[0.2em] uppercase text-neutral-500 mb-6">
            O Artista
          </span>
          <h2 className="font-serif text-[clamp(2.5rem,4vw,4rem)] text-ink leading-[1.1] tracking-tight mb-12">
            Tudo começou com <br/> <span className="italic font-light text-neutral-500">um olhar.</span>
          </h2>
          
          <div className="space-y-6 text-neutral-600 font-sans text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed font-light">
            <p>
              Um instante roubado onde a luz tocou o mundo de uma forma que as palavras não conseguiriam descrever. Criei este espaço porque precisava de um refúgio para esses momentos. Um lugar onde a efemeridade da vida pudesse ser eternizada não apenas como pixels, mas como fragmentos da alma.
            </p>
            <p>
              Não se trata apenas de construir um portfólio, mas de erguer um altar para as nossas memórias. Um santuário digital onde a autenticidade e a vulnerabilidade possam respirar livremente, longe do caos frenético das redes sociais.
            </p>
            <p>
              Este é o nosso espaço íntimo. Um convite para você desacelerar e observar o mundo através dos meus olhos. Espero que, ao passear por essas galerias, você sinta a mesma paixão e amor que dedico a cada clique. Porque, no fim das contas, a arte é apenas a nossa maneira mais bonita de dizer: "eu estive aqui, e eu amei".
            </p>
          </div>
          
          <div className="mt-12 pt-8 border-t border-neutral-200">
            <p className="font-serif text-2xl mt-4">{siteConfig.firstName} {siteConfig.lastName}</p>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto space-y-8"
      >
        <div className="text-center md:text-left border-t border-neutral-200 pt-16">
          <h2 className="font-serif text-[clamp(2.5rem,4vw,4rem)] text-ink leading-[1.15] tracking-tight mb-4">
            Reconhecimentos e <span className="italic font-light text-neutral-500">Prêmios</span>
          </h2>
          <p className="text-neutral-500 font-sans text-[clamp(1rem,1.5vw,1.25rem)] font-light">
            Premiações e destaques em festivais e publicações internacionais.
          </p>
        </div>

        <ul className="space-y-6 pt-6">
          {AWARDS.map((award, index) => (
            <li key={index} className="group cursor-default border-b border-neutral-200 pb-6 flex items-baseline justify-between hover:border-ink transition-colors">
              <div className="space-y-1">
                <p className="font-serif text-xl md:text-3xl text-ink font-medium group-hover:translate-x-2 transition-transform">{award.title}</p>
                <p className="font-sans text-sm md:text-base text-neutral-500">{award.organization}</p>
              </div>
              <span className="font-mono text-sm md:text-base text-neutral-400 font-medium bg-neutral-100 px-3 py-1 rounded-md">{award.year}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

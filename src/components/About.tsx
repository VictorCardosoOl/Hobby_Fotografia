import { motion } from 'motion/react';
import { AWARDS } from '../data';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 2xl:py-48 3xl:py-64 px-4 md:px-8 2xl:px-12 3xl:px-20 max-w-[2560px] mx-auto bg-surface">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto space-y-12"
      >
        <div className="text-center md:text-left">
          <h2 className="font-serif text-[clamp(2.5rem,5vw,5rem)] text-ink leading-[1.15] tracking-normal mb-4">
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

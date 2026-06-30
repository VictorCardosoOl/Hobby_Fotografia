import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-surface flex items-center justify-center">
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2400"
          alt="Hero background"
          className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-transparent" />
      </motion.div>

      <div className="relative z-10 text-center px-4 md:px-8 w-full max-w-6xl mx-auto flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-neutral-500 font-medium tracking-[0.4em] text-xs md:text-sm uppercase mb-8"
        >
          Fine Art & Editorial
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-6xl md:text-8xl lg:text-[10rem] tracking-tighter text-ink mb-12 leading-[0.9]"
        >
          Victor 
          <div className="relative inline-block ml-4 md:ml-8">
            <span className="absolute inset-0 bg-vibrant-yellow organic-shape-slow scale-110 -z-10 opacity-80" />
            <span className="italic font-light">Cunha</span>
          </div>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          <a 
            href="#contact" 
            className="px-8 py-4 liquid-glass-solid text-xs tracking-widest uppercase font-medium"
          >
            Solicite um Orçamento
          </a>
          <a 
            href="#portfolio" 
            className="px-8 py-4 liquid-glass text-xs tracking-widest uppercase font-medium"
          >
            Veja o Portfólio
          </a>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-xs uppercase tracking-widest text-ink font-medium">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="bg-vibrant-yellow p-3 rounded-full shadow-lg"
          >
            <ArrowDown className="w-4 h-4 text-ink" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

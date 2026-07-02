import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { useRef, useEffect } from 'react';
import { siteConfig } from '../config';
import gsap from 'gsap';

export default function Hero() {
  const ref = useRef(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    if (!titleRef.current) return;
    
    // Animação de revelação letra por letra ou palavra por palavra com GSAP
    const chars = titleRef.current.querySelectorAll('.char');
    
    gsap.fromTo(chars, 
      { opacity: 0, y: 50, rotateX: -90 },
      { 
        opacity: 1, 
        y: 0, 
        rotateX: 0, 
        stagger: 0.05, 
        duration: 1.2, 
        ease: "power4.out",
        delay: 0.3
      }
    );
  }, []);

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
        
        <h1
          ref={titleRef}
          className="font-serif text-6xl md:text-8xl lg:text-[10rem] tracking-tight text-ink mb-12 leading-[0.9] flex flex-wrap justify-center gap-x-4 md:gap-x-8"
          style={{ perspective: "1000px" }}
        >
          <span className="flex">
            {siteConfig.firstName.split('').map((char, i) => (
              <span key={`f-${i}`} className="char inline-block origin-bottom">{char}</span>
            ))}
          </span>
          <span className="italic font-light text-neutral-600 flex">
            {siteConfig.lastName.split('').map((char, i) => (
              <span key={`l-${i}`} className="char inline-block origin-bottom">{char}</span>
            ))}
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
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
            className="bg-accent p-3 rounded-full shadow-lg"
          >
            <ArrowDown className="w-4 h-4 text-ink" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

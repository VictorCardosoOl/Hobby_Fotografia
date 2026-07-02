import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useState } from 'react';
import { siteConfig } from '../config';

export default function NavBar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    if (latest > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }

    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${scrolled ? 'bg-surface/90 backdrop-blur-md border-neutral-200/50 py-4' : 'bg-transparent border-transparent py-6 md:py-8'}`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="font-serif text-2xl md:text-3xl text-ink flex items-center gap-2 group">
           <span className="font-normal group-hover:opacity-70 transition-opacity">{siteConfig.firstName}</span>
           <span className="italic font-light">{siteConfig.lastName}</span>
        </a>
        <div className="hidden md:flex items-center gap-10">
          <a href="#about" className="text-[11px] font-medium tracking-[0.25em] uppercase text-ink/70 hover:text-ink transition-colors">Sobre</a>
          <a href="#services" className="text-[11px] font-medium tracking-[0.25em] uppercase text-ink/70 hover:text-ink transition-colors">Serviços</a>
          <a href="#portfolio" className="text-[11px] font-medium tracking-[0.25em] uppercase text-ink/70 hover:text-ink transition-colors">Portfólio</a>
        </div>
        <a href="#contact" className="hidden md:inline-flex px-6 py-3 border border-ink/20 hover:border-ink hover:bg-ink hover:text-white transition-all text-[10px] tracking-[0.2em] uppercase font-medium rounded-full">
          Contato
        </a>
      </div>
    </motion.nav>
  );
}

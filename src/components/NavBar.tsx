import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useState } from 'react';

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
      className={`fixed top-0 left-0 right-0 z-50 p-4 md:p-6 transition-all duration-500 ${scrolled ? 'py-4' : 'py-6 md:py-10'}`}
    >
      <div className="max-w-6xl mx-auto liquid-glass px-6 py-4 flex items-center justify-between">
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="font-serif text-xl md:text-2xl text-ink flex items-center gap-2 group">
           <span className="font-normal group-hover:opacity-70 transition-opacity">Victor</span>
           <span className="italic font-light">Cunha</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 hover:text-ink transition-colors">Sobre</a>
          <a href="#services" className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 hover:text-ink transition-colors">Serviços</a>
          <a href="#portfolio" className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 hover:text-ink transition-colors">Portfólio</a>
        </div>
        <a href="#contact" className="liquid-glass-solid px-6 py-2.5 text-[10px] tracking-[0.2em] uppercase font-bold">
          Contato
        </a>
      </div>
    </motion.nav>
  );
}

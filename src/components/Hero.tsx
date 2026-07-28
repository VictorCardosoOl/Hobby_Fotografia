import { motion } from 'motion/react';
import { siteConfig } from '../config';
import { PORTFOLIO } from '../data';

const MiddleColumn = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1, delay: 0.5 }}
    className="hidden md:flex w-full lg:w-[35%] h-full bg-surface-alt flex-col px-6 pb-6 pt-24 md:px-8 md:pb-8 md:pt-28 lg:px-12 lg:pb-12 lg:pt-32 lg:border-r border-ink/10"
  >
    <div className="text-[10px] md:text-xs uppercase tracking-widest font-medium text-neutral-500 mb-8 lg:mb-12">
      Projeto em Destaque
    </div>
    
    <div className="mb-6 lg:mb-8">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif leading-[1.1] tracking-tight text-ink flex flex-col">
        <span>{PORTFOLIO[0].category}</span>
        <span className="italic font-light text-neutral-600 mt-1">{PORTFOLIO[0].title}</span>
      </h2>
    </div>

    <div className="flex-1 relative mb-6 lg:mb-8 w-full overflow-hidden bg-neutral-200">
      <img 
        src={PORTFOLIO[0].url} 
        alt="Featured Project" 
        className="absolute inset-0 w-full h-full object-cover" 
      />
    </div>

    <div className="text-[9px] md:text-[10px] text-neutral-600 font-sans leading-relaxed uppercase tracking-widest flex flex-col justify-between mt-auto">
      <div>
        <div className="flex justify-between mb-3 pb-3 border-b border-ink/10 font-semibold">
          <span>{PORTFOLIO[0].category}, Fotografia</span>
          <span>{siteConfig.firstName.toUpperCase()}</span>
        </div>
        <p className="normal-case tracking-normal text-xs lg:text-sm font-light opacity-80 leading-[1.6]">
          {PORTFOLIO[0].caption || 'Explorando novas perspectivas através das lentes.'}
        </p>
      </div>
      <div className="mt-8">
        <a 
          href={`/album/${PORTFOLIO[0].id}`} 
          className="inline-flex items-center justify-center bg-ink text-surface px-6 py-3 text-[10px] tracking-[0.2em] font-medium uppercase hover:bg-neutral-800 transition-colors"
        >
          Ver Projeto Completo
        </a>
      </div>
    </div>
  </motion.div>
);

const RightColumn = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1, delay: 0.8 }}
    className="hidden lg:flex w-[20%] h-full flex-col divide-y divide-ink/10"
  >
    <div className="h-1/3 relative group overflow-hidden bg-neutral-200">
      <div className="absolute top-4 left-4 z-20 text-[10px] text-white uppercase tracking-widest font-medium mix-blend-difference">
        Image Archive
      </div>
      <img 
        src={PORTFOLIO[1].url} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        alt="Archive 1"
      />
    </div>
    <div className="h-1/3 relative group overflow-hidden bg-neutral-200">
      <img 
        src={PORTFOLIO[2].url} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        alt="Archive 2"
      />
    </div>
    <div className="h-1/3 relative group overflow-hidden bg-neutral-200">
      <img 
        src={PORTFOLIO[3].url} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        alt="Archive 3"
      />
    </div>
  </motion.div>
);

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section className="relative h-screen w-full flex flex-col lg:flex-row overflow-hidden text-ink">
      
      {/* Left Column */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full lg:w-[45%] h-full bg-surface flex flex-col justify-between px-6 pb-6 pt-24 md:px-8 md:pb-8 md:pt-28 lg:px-12 lg:pb-12 lg:pt-32 lg:border-r border-ink/10 relative"
      >
        <div className="mt-auto pb-4 md:pb-0">
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-[4rem] md:text-[5.5rem] lg:text-[7.5rem] leading-[0.85] tracking-tight text-ink flex flex-col"
          >
            <span>{siteConfig.firstName}</span>
            <span className="italic font-light lg:ml-12 text-neutral-700">{siteConfig.lastName}</span>
          </motion.h1>
          <motion.div variants={itemVariants} className="mt-8 flex gap-6 items-center">
            <a 
              href="#portfolio" 
              className="text-xs uppercase tracking-widest font-medium hover:opacity-60 transition-opacity border-b border-ink/20 pb-1 hover:border-ink"
            >
              Portfólio
            </a>
            <a 
              href="#contact" 
              className="text-xs uppercase tracking-widest font-medium hover:opacity-60 transition-opacity border-b border-ink/20 pb-1 hover:border-ink"
            >
              Contato
            </a>
          </motion.div>
        </div>
      </motion.div>

      <MiddleColumn />
      <RightColumn />

    </section>
  );
}


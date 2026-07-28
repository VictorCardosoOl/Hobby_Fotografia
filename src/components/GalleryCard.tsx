import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioItem } from '../data';

interface GalleryCardProps {
  item: PortfolioItem;
  index: number;
  onClick?: () => void;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({ item, index, onClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "start 0.2"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 20, stiffness: 100, mass: 0.5
  });
  
  const clipPath = useTransform(
    smoothProgress,
    [0, 1],
    ["inset(15% 10% 15% 10% round 40px)", "inset(0% 0% 0% 0% round 32px)"]
  );
  const yParallax = useTransform(smoothProgress, [0, 1], isMobile ? ["0%", "0%"] : ["-10%", "10%"]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && onClick) {
      onClick();
    }
  };

  return (
    <div 
      ref={containerRef} 
      onClick={onClick} 
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View project: ${item.title}`}
      className={`group cursor-pointer py-12 flex flex-col gap-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-8 focus-visible:ring-offset-surface rounded-xl ${
        item.aspect === 'landscape' ? 'md:col-span-2' : ''
      }`}
    >
      <motion.div 
        style={{ clipPath: isMobile ? undefined : clipPath }} 
        className="relative w-full overflow-hidden bg-neutral-100 rounded-[2.5rem] md:rounded-none shadow-sm group-hover:shadow-2xl transition-shadow duration-700"
      >
        <div 
          className={`w-full relative ${
            item.aspect === 'portrait' ? 'pb-[125%]' : 'pb-[66%]'
          }`}
        >
          <motion.div className="absolute inset-0 w-full h-full overflow-hidden">
             <motion.img 
                layoutId={`image-${item.id}`}
                src={item.url} 
                alt={item.title}
                style={{ scale: isMobile ? 1 : 1.35, y: yParallax, willChange: 'transform' }} 
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
             />
          </motion.div>
        </div>

        <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 z-10">
           <div className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/40 shadow-xl group-hover:animate-award-pulse">
             <ArrowUpRight className="w-8 h-8" />
           </div>
        </div>
      </motion.div>

      <div className="flex flex-col md:flex-row md:justify-between md:items-end px-4 mt-2 gap-2">
        <motion.h3 
          className="font-serif italic text-[clamp(2rem,4vw,3.5rem)] text-ink font-normal tracking-normal flex flex-wrap"
          style={{ perspective: "1000px" }}
        >
          {item.title.split('').map((char, i) => (
            <motion.span 
              key={i} 
              initial={{ opacity: 0, y: 40, rotateX: -90 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.03, ease: "easeOut" }}
              className="inline-block origin-bottom"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h3>
        <span className="text-[clamp(0.625rem,1vw,0.875rem)] tracking-[0.2em] uppercase text-neutral-500 font-medium">
          {item.category}
        </span>
      </div>
      
      {item.caption && (
        <div className="px-4 mt-2">
          <p className="text-neutral-500 font-sans text-sm md:text-base font-light leading-relaxed max-w-lg opacity-90">
            {item.caption}
          </p>
        </div>
      )}
    </div>
  );
};



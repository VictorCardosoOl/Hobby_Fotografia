import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioItem } from '../data';

interface GalleryCardProps {
  item: PortfolioItem;
  onClick: () => void;
  index: number;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({ item, onClick, index }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  
  // 1. Detectar Scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "start 0.2"]
  });

  // 2. Suavizar Física
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 20, stiffness: 100, mass: 0.5
  });
  
  // 3. Transformações Visuais
  const clipPath = useTransform(
    smoothProgress,
    [0, 1],
    ["inset(15% 10% 15% 10% round 40px)", "inset(0% 0% 0% 0% round 0px)"]
  );
  const scale = useTransform(smoothProgress, [0, 1], [0.95, 1.05]);
  const yParallax = useTransform(smoothProgress, [0, 1], isMobile ? ["0%", "0%"] : ["-30%", "30%"]);

  return (
    <div 
      ref={containerRef} 
      onClick={onClick} 
      className={`group cursor-pointer py-12 flex flex-col gap-5 ${
        item.aspect === 'landscape' ? 'md:col-span-2' : ''
      }`}
    >
      {/* Wrapper com ClipPath Animado */}
      <motion.div 
        style={{ clipPath: isMobile ? undefined : clipPath }} 
        className="relative w-full overflow-hidden bg-neutral-100 rounded-[2.5rem] md:rounded-none shadow-sm group-hover:shadow-2xl transition-shadow duration-700"
      >
        <div 
          className={`w-full relative ${
            item.aspect === 'portrait' ? 'pb-[125%]' : 'pb-[66%]'
          }`}
        >
          {/* Imagem com Parallax e LayoutId */}
          <motion.div className="absolute inset-0 w-full h-full overflow-hidden">
             <motion.img 
                layoutId={`image-${item.id}`}
                src={item.url} 
                alt={item.title}
                style={{ scale: isMobile ? 1 : 1.35, y: yParallax }} 
                className="w-full h-full object-cover"
                loading="lazy"
             />
          </motion.div>
        </div>

        {/* Mood overlay */}
        <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        {/* Liquid Glass Revealer */}
        <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-[0.16,1,0.3,1] z-10 pointer-events-none">
          <div className="liquid-glass p-4 md:p-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pointer-events-auto">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 mb-2 block">{item.category}</span>
              <motion.h3 layoutId={`title-${item.id}`} className="font-serif text-2xl md:text-4xl text-ink font-normal">{item.title}</motion.h3>
            </div>
            <span className="w-10 h-10 rounded-full border border-ink/20 flex items-center justify-center group-hover:bg-vibrant-yellow transition-colors duration-500 shrink-0 bg-white/50">
              <ArrowUpRight className="w-5 h-5 text-ink" />
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

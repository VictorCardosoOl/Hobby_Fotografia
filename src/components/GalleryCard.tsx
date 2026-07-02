import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PortfolioItem } from '../data';

interface GalleryCardProps {
  item: PortfolioItem;
  index: number;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({ item, index }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const navigate = useNavigate();
  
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
      onClick={() => navigate(`/album/${item.id}`)} 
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

        {/* Botão Hover Center com Pulse */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 z-10">
           <div className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/40 shadow-xl group-hover:animate-award-pulse">
             <ArrowUpRight className="w-8 h-8" />
           </div>
        </div>
      </motion.div>

      {/* Título com LayoutId */}
      <div className="flex justify-between items-baseline px-4 mt-2">
        <motion.h3 layoutId={`title-${item.id}`} className="font-serif text-3xl md:text-5xl text-ink">
          {item.title}
        </motion.h3>
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-ink bg-surface-alt border border-neutral-200 px-4 py-2 organic-shape-slow">
          {item.category}
        </span>
      </div>
    </div>
  );
};

import React, { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react';

interface LightboxProps {
  images: string[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ images, activeIndex, onClose, onNavigate }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate(activeIndex === 0 ? images.length - 1 : activeIndex - 1);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [activeIndex, images.length, onClose, onNavigate]);

  const handleDownload = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = images[activeIndex];
    link.download = `gallery-image-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [activeIndex, images]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl"
        onClick={onClose}
      >
        {/* Top Bar Actions */}
        <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-50">
          <span className="liquid-glass px-4 py-2 text-xs tracking-[0.2em] font-bold font-mono text-white border-white/20">
            {activeIndex + 1} / {images.length}
          </span>
          <div className="flex gap-4">
            <button 
              onClick={handleDownload}
              className="liquid-glass p-3 hover:scale-105 active:scale-95 transition-all text-white border-white/20"
              aria-label="Download"
            >
              <Download className="w-5 h-5" />
            </button>
            <button 
              onClick={(e) => { 
                e.stopPropagation(); 
                onClose(); 
              }}
              className="liquid-glass p-3 hover:scale-105 active:scale-95 transition-all text-white border-white/20"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={(e) => { 
            e.stopPropagation(); 
            onNavigate(activeIndex === 0 ? images.length - 1 : activeIndex - 1); 
          }}
          className="absolute left-4 md:left-8 liquid-glass p-3 md:p-4 hover:scale-105 active:scale-95 transition-all z-50 hidden md:flex items-center justify-center text-white border-white/20"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>

        {/* Image Container with swipe support */}
        <motion.div 
          key={activeIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-full max-w-7xl max-h-[90vh] p-4 flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.8}
          onDragEnd={(e, { offset, velocity }) => {
            if (offset.x > 100 || velocity.x > 500) {
              onNavigate(activeIndex === 0 ? images.length - 1 : activeIndex - 1);
            } else if (offset.x < -100 || velocity.x < -500) {
              onNavigate((activeIndex + 1) % images.length);
            }
          }}
        >
          <img 
            src={images[activeIndex]} 
            alt={`Gallery image ${activeIndex + 1}`} 
            className="max-w-full max-h-full object-contain drop-shadow-2xl select-none"
            draggable="false"
          />
        </motion.div>

        <button 
          onClick={(e) => { 
            e.stopPropagation(); 
            onNavigate((activeIndex + 1) % images.length); 
          }}
          className="absolute right-4 md:right-8 liquid-glass p-3 md:p-4 hover:scale-105 active:scale-95 transition-all z-50 hidden md:flex items-center justify-center text-white border-white/20"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

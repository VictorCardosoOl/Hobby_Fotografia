import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react';

interface LightboxProps {
  images: string[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export default function Lightbox({ images, activeIndex, onClose, onNavigate }: LightboxProps) {
  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate(activeIndex === 0 ? images.length - 1 : activeIndex - 1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, images.length, onClose, onNavigate]);

  const handleDragEnd = (e: any, info: any) => {
    const swipeThreshold = 50;
    if (info.offset.x > swipeThreshold) {
      // Swipe right (go to previous)
      onNavigate(activeIndex === 0 ? images.length - 1 : activeIndex - 1);
    } else if (info.offset.x < -swipeThreshold) {
      // Swipe left (go to next)
      onNavigate((activeIndex + 1) % images.length);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center"
        onClick={onClose}
      >
        {/* Top Bar Actions */}
        <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-50">
          <span className="liquid-glass px-4 py-2 text-xs tracking-[0.2em] font-bold font-mono">
            {activeIndex + 1} / {images.length}
          </span>
          <div className="flex gap-4">
            <button 
              onClick={(e) => { 
                e.stopPropagation(); 
                alert('Download em Alta Resolução iniciado.'); 
              }}
              className="liquid-glass p-3 hover:scale-105 active:scale-95 transition-all"
              aria-label="Download"
            >
              <Download className="w-5 h-5" />
            </button>
            <button 
              onClick={(e) => { 
                e.stopPropagation(); 
                onClose(); 
              }}
              className="liquid-glass p-3 hover:scale-105 active:scale-95 transition-all"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Prev Button */}
        <button 
          onClick={(e) => { 
            e.stopPropagation(); 
            onNavigate(activeIndex === 0 ? images.length - 1 : activeIndex - 1); 
          }}
          className="absolute left-4 md:left-8 liquid-glass p-3 md:p-4 hover:scale-105 active:scale-95 transition-all z-50 hidden md:flex items-center justify-center"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>

        {/* Image Container with swipe support */}
        <div className="w-full h-full p-4 md:p-20 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img 
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={handleDragEnd}
              src={images[activeIndex]} 
              alt={`Photo ${activeIndex + 1}`} 
              className="max-w-full max-h-full object-contain cursor-grab active:cursor-grabbing"
              onClick={(e) => e.stopPropagation()}
            />
          </AnimatePresence>
        </div>

        {/* Next Button */}
        <button 
          onClick={(e) => { 
            e.stopPropagation(); 
            onNavigate((activeIndex + 1) % images.length); 
          }}
          className="absolute right-4 md:right-8 liquid-glass p-3 md:p-4 hover:scale-105 active:scale-95 transition-all z-50 hidden md:flex items-center justify-center"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  layoutId?: string;
}

export const ContentModal: React.FC<ContentModalProps> = ({ isOpen, onClose, children, layoutId }) => {
  const modalContainerRef = useRef<HTMLDivElement>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);
  const scopedLenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'; // Trava body
      
      // Inicia Lenis apenas no Modal após mount
      setTimeout(() => {
        if (modalContainerRef.current && modalContentRef.current) {
            const scopedLenis = new Lenis({
                wrapper: modalContainerRef.current,
                content: modalContentRef.current,
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Ease Out Quart
                orientation: 'vertical',
                gestureOrientation: 'vertical',
                touchMultiplier: 2,
            });
            scopedLenisRef.current = scopedLenis;
            
            function raf(time: number) {
                scopedLenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        }
      }, 300); // Delay para permitir animação de entrada
    } else {
      document.body.style.overflow = '';
      if (scopedLenisRef.current) {
          scopedLenisRef.current.destroy();
          scopedLenisRef.current = null;
      }
    }
    return () => {
       document.body.style.overflow = '';
       if (scopedLenisRef.current) {
          scopedLenisRef.current.destroy();
          scopedLenisRef.current = null;
       }
    };
  }, [isOpen]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            onClick={onClose} 
            className="fixed inset-0 bg-black/90 z-[9998]" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
          />
          
          <motion.div
            layoutId={layoutId ? `modal-container-${layoutId}` : undefined}
            initial={{ y: "100%" }}
            animate={{ y: "2%", transition: { type: "spring", damping: 30, stiffness: 300 } }}
            exit={{ y: "100%", transition: { duration: 0.4, ease: "easeInOut" } }} // Tween na saída
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, { offset, velocity }) => {
              if (offset.y > 100 || velocity.y > 500) {
                onClose();
              }
            }}
            className="fixed inset-0 top-[2%] z-[9999] bg-[#F2F4F6] rounded-t-[2rem] shadow-2xl h-[98vh] overflow-hidden flex flex-col"
          >
            {/* Handle bar for mobile drag */}
            <div className="w-full flex justify-center pt-4 pb-2 md:hidden">
              <div className="w-12 h-1.5 bg-neutral-300 rounded-full" />
            </div>

            {/* Container de Scroll para o Lenis */}
            <div ref={modalContainerRef} className="flex-1 w-full overflow-y-auto">
               <div ref={modalContentRef}>
                  {children}
               </div>
            </div>
            
            {/* Botão Fechar Flutuante */}
            <button 
              onClick={onClose} 
              className="absolute top-6 right-6 md:top-8 md:right-8 z-50 p-3 bg-white/50 backdrop-blur-md rounded-full hover:bg-white transition-colors border border-white/20 shadow-sm"
            >
               <X className="w-5 h-5 text-ink" />
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
};

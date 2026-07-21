import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { X, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config';

export default function FloatingContactForm() {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isDismissed, setIsDismissed] = useState<boolean>(false);
  
  const { scrollYProgress } = useScroll();

  // Elevate the popup when reaching the absolute bottom to avoid obstructing the footer
  const marginBottom = useTransform(scrollYProgress, [0.95, 1], [0, 100]);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      // Show when scrolling past 80%
      if (latest > 0.8 && !isDismissed) {
        setIsVisible(true);
      } else if (latest < 0.75 && !isDismissed) {
        // Hide it if the user scrolls back up
        setIsVisible(false);
      }
    });
  }, [scrollYProgress, isDismissed]);

  const [customerName, setCustomerName] = useState<string>('');
  const [eventType, setEventType] = useState<string>('Casamento');

  const closeForm = useCallback(() => {
    setIsVisible(false);
    setIsDismissed(true);
  }, []);

  const handleWhatsAppSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !eventType) return;

    const text = `${siteConfig.contact.messageTemplate}\n\n*Nome:* ${customerName}\n*Tipo de Evento:* ${eventType}`;
    const url = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    closeForm();
  }, [customerName, eventType, closeForm]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, y: 100, scale: 0.8, rotate: 5 }}
          transition={{ type: "spring", damping: 20, stiffness: 120, mass: 1 }}
          style={{ marginBottom }}
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 w-[calc(100%-3rem)] max-w-[340px] bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden transform-gpu"
        >
          <div className="bg-ink p-5 flex justify-between items-center text-white">
            <h4 className="font-serif text-xl flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-accent" />
              Vamos conversar?
            </h4>
            <button 
              onClick={closeForm}
              className="text-white/60 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 bg-surface">
            <p className="text-neutral-500 text-sm mb-5 leading-relaxed">
              Preencha rapidamente para iniciar seu atendimento personalizado via WhatsApp.
            </p>
            <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
              <input 
                type="text" 
                placeholder="Seu nome"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent transition-all placeholder:text-neutral-400 shadow-sm" 
              />
              <select 
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent transition-all appearance-none cursor-pointer shadow-sm"
              >
                <option value="Casamento">Casamento / Elopement</option>
                <option value="Editorial">Editorial / Moda</option>
                <option value="Retrato">Retrato / Fine Art</option>
                <option value="Outro">Outro</option>
              </select>
              <button type="submit" className="w-full liquid-glass-solid bg-ink text-white hover:bg-neutral-800 rounded-xl px-4 py-4 text-xs tracking-[0.2em] uppercase font-medium transition-colors shadow-lg mt-2">
                Enviar Mensagem
              </button>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

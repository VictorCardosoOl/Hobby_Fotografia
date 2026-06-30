import { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO, PortfolioItem } from '../data';
import { GalleryCard } from './GalleryCard';
import { ContentModal } from './ContentModal';
import { ArrowLeft } from 'lucide-react';

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const openModal = (item: PortfolioItem) => {
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-surface">
      <div className="px-4 md:px-8 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 flex justify-between items-end"
        >
          <h2 className="font-serif text-5xl md:text-7xl text-ink">Selected <span className="relative inline-block"><span className="absolute inset-0 bg-vibrant-yellow organic-shape scale-110 -z-10 opacity-80" /><span className="italic font-light">Works</span></span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {PORTFOLIO.map((item, idx) => (
            <GalleryCard 
              key={item.id} 
              item={item} 
              index={idx}
              onClick={() => openModal(item)} 
            />
          ))}
        </div>
      </div>

      <ContentModal 
        isOpen={!!selectedItem} 
        onClose={closeModal}
        layoutId={selectedItem?.id}
      >
        {selectedItem && (
          <div className="min-h-screen bg-[#F2F4F6] text-ink pb-32">
            {/* Hero Section of the Modal */}
            <div className="w-full relative h-[60vh] md:h-[80vh]">
              <motion.img 
                layoutId={`image-${selectedItem.id}`}
                src={selectedItem.url} 
                alt={selectedItem.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            <div className="max-w-5xl mx-auto px-6 md:px-12 -mt-24 relative z-10">
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl flex flex-col items-start"
              >
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-neutral-500 mb-4 block">
                  {selectedItem.category}
                </span>
                <motion.h2 
                  layoutId={`title-${selectedItem.id}`}
                  className="font-serif text-5xl md:text-7xl text-ink font-normal leading-tight mb-8"
                >
                  {selectedItem.title}
                </motion.h2>
                
                <div className="w-full h-px bg-neutral-200 mb-8" />
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
                  <div className="md:col-span-2 space-y-6">
                    <h3 className="font-serif text-2xl">Sobre o Projeto</h3>
                    <p className="text-neutral-600 leading-relaxed text-lg font-light">
                      Este projeto reflete uma abordagem focada na captura da essência orgânica e da luz natural. 
                      A direção de arte priorizou a simplicidade elegante, permitindo que a emoção crua guiasse cada frame.
                      A composição busca um equilíbrio entre o minimalismo editorial e a autenticidade documental.
                    </p>
                    <p className="text-neutral-600 leading-relaxed text-lg font-light">
                      Cada detalhe foi cuidadosamente planejado para transmitir uma atmosfera atemporal, 
                      reforçando a estética que define nossa assinatura visual.
                    </p>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-400 block mb-2">Cliente</span>
                      <p className="font-medium text-ink">Editorial Pessoal</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-400 block mb-2">Ano</span>
                      <p className="font-medium text-ink">2025</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-400 block mb-2">Papel</span>
                      <p className="font-medium text-ink">Direção Criativa & Fotografia</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Imagens Adicionais (Mock) */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl mx-auto px-6 md:px-12 mt-16 grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div className="w-full aspect-[4/5] bg-neutral-200 rounded-[2rem] overflow-hidden">
                <img src={selectedItem.url} className="w-full h-full object-cover grayscale opacity-80" alt="Detail 1" />
              </div>
              <div className="w-full aspect-[4/5] bg-neutral-200 rounded-[2rem] overflow-hidden md:mt-16">
                <img src={selectedItem.url} className="w-full h-full object-cover grayscale opacity-90" alt="Detail 2" />
              </div>
            </motion.div>
          </div>
        )}
      </ContentModal>
    </section>
  );
}

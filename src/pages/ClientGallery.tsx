import React, { useState, useCallback } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Share2, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';
import { PORTFOLIO } from '../data';
import Lightbox from '../components/Lightbox';
import { Image } from '../components/Image';

export default function ClientGallery() {
  const { id } = useParams<{ id: string }>();
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const gallery = PORTFOLIO.find(p => p.id === id);

  const handleDownload = useCallback((e: React.MouseEvent, imgUrl: string) => {
    e.stopPropagation();
    // Use an actual anchor download trigger instead of alert
    const link = document.createElement('a');
    link.href = imgUrl;
    link.download = `gallery-image-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  if (!id || !gallery) {
    return <Navigate to="/" />;
  }

  const galleryImages = gallery.images || [gallery.url];

  return (
    <div className="min-h-screen bg-surface text-ink">
      <SEO 
        title={`${gallery.title} | Álbum Digital`} 
        description={`Galeria exclusiva de fotos: ${gallery.title}`} 
        image={galleryImages[0]}
      />

      {/* Hero Header */}
      <header className="relative h-[60vh] w-full flex flex-col justify-end p-8 md:p-16 2xl:p-24 3xl:p-32">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image 
            layoutId={`image-${gallery.id}`}
            src={gallery.url} 
            alt="Cover" 
            className="w-full h-full opacity-30 mix-blend-luminosity"
            imageClassName="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full max-w-[2560px] mx-auto flex flex-col md:flex-row justify-between items-end gap-8"
        >
          <div>
            <Link to="/" className="inline-flex items-center text-[10px] font-medium tracking-[0.2em] uppercase text-neutral-500 hover:text-ink transition-colors mb-8 group">
              <ArrowLeft className="w-4 h-4 mr-3 transform group-hover:-translate-x-2 transition-transform" />
              Voltar ao Portfólio
            </Link>
            <motion.h1 layoutId={`title-${gallery.id}`} className="font-serif italic text-[clamp(3rem,8vw,7rem)] text-ink font-normal leading-[0.95] mb-6 tracking-normal">{gallery.title}</motion.h1>
            <p className="font-sans text-[10px] md:text-[11px] font-medium tracking-[0.2em] uppercase text-neutral-500 flex items-center gap-3">
              <span>{gallery.location || 'Brasil'}</span>
              <span className="text-neutral-300">/</span>
              <span>{gallery.date || '2026'}</span>
            </p>
          </div>

          <div className="flex gap-4">
            <button className="p-4 liquid-glass flex items-center justify-center text-ink group shadow-sm">
              <Share2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
            <button className="px-8 py-4 liquid-glass-solid flex items-center text-[10px] md:text-xs tracking-[0.2em] uppercase font-medium shadow-md">
              <Download className="w-4 h-4 mr-3" />
              Baixar Todas
            </button>
          </div>
        </motion.div>
      </header>

      {/* Masonry Image Grid */}
      <main className="max-w-[2560px] mx-auto p-4 md:p-8 2xl:px-12 3xl:px-20 py-20 2xl:py-32 3xl:py-48">
        <div className="columns-1 sm:columns-2 lg:columns-3 2xl:columns-4 3xl:columns-5 gap-4 md:gap-8 space-y-4 md:space-y-8">
          <AnimatePresence>
            {galleryImages.map((img: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "50px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                className="relative group break-inside-avoid cursor-pointer overflow-hidden rounded-3xl focus:outline-none focus-visible:ring-4 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                onClick={() => setActivePhotoIndex(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setActivePhotoIndex(i);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View photo ${i + 1} full screen`}
              >
                <Image 
                  src={img} 
                  alt={`Photo ${i + 1}`} 
                  className="w-full bg-neutral-100 min-h-[200px]"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                   <Download 
                     className="w-6 h-6 text-white scale-50 group-hover:scale-100 transition-transform duration-300" 
                     onClick={(e) => handleDownload(e, img)}
                   />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>
      
      <footer className="py-12 border-t border-neutral-200/50 text-center">
        <p className="text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase text-neutral-400">
          Entregue por <span className="text-ink">Victor Cunha</span>
        </p>
      </footer>

      {activePhotoIndex !== null && (
        <Lightbox 
          images={galleryImages} 
          activeIndex={activePhotoIndex} 
          onClose={() => setActivePhotoIndex(null)} 
          onNavigate={setActivePhotoIndex} 
        />
      )}
    </div>
  );
}

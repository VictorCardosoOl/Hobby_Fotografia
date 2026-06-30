import React, { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Download, Share2, ArrowLeft } from 'lucide-react';
import { CLIENT_GALLERIES } from '../data';
import Lightbox from '../components/Lightbox';

export default function ClientGallery() {
  const { id } = useParams<{ id: string }>();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  // If no gallery exists for this ID, redirect or show 404
  if (!id || !CLIENT_GALLERIES[id]) {
    return <Navigate to="/" />;
  }

  const gallery = CLIENT_GALLERIES[id];

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === gallery.pin) {
      setIsAuthenticated(true);
      setError(false);
      window.scrollTo(0, 0); // Reset scroll on auth
    } else {
      setError(true);
      setPin('');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Background Blur */}
        <div className="absolute inset-0 z-0">
          <img src={gallery.cover} alt="Cover" className="w-full h-full object-cover opacity-30 blur-md scale-105" />
          <div className="absolute inset-0 bg-surface/80" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-md bg-white/70 backdrop-blur-2xl p-10 md:p-14 border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-[3rem] flex flex-col items-center text-center"
        >
          <div className="w-16 h-16 organic-shape bg-surface flex items-center justify-center mb-6 shadow-sm">
            <Lock className="w-6 h-6 text-ink" />
          </div>
          <h1 className="font-serif text-3xl lg:text-4xl font-normal text-ink mb-2">{gallery.title}</h1>
          <p className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-neutral-400 mb-8">{gallery.date}</p>
          
          <form onSubmit={handlePinSubmit} className="w-full">
            <div className="flex flex-col gap-6">
              <input 
                type="password"
                placeholder="Insira seu PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className={`bg-surface-alt rounded-2xl text-center text-xl tracking-[0.5em] text-ink py-4 px-4 outline-none transition-all placeholder:text-neutral-400 placeholder:tracking-normal placeholder:text-sm border ${
                  error ? 'border-red-500 focus:border-red-500 ring-2 ring-red-500/20' : 'border-transparent focus:border-vibrant-yellow focus:ring-2 focus:ring-vibrant-yellow/30'
                }`}
              />
              {error && <p className="text-red-500 font-medium text-xs mt-2">PIN incorreto. Tente novamente.</p>}
              
              <button type="submit" className="mt-6 liquid-glass-solid py-4 text-xs tracking-widest uppercase font-medium">
                Acessar Galeria
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface text-ink">
      {/* Client Gallery Header */}
      <header className="relative h-[60vh] w-full flex flex-col justify-end p-8 md:p-16">
        <div className="absolute inset-0 z-0">
          <img src={gallery.cover} alt="Cover" className="w-full h-full object-cover opacity-30 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8"
        >
          <div>
            <a href="/" className="inline-flex items-center text-xs font-bold tracking-[0.2em] uppercase text-neutral-500 hover:text-ink transition-colors mb-8 group">
              <ArrowLeft className="w-4 h-4 mr-3 transform group-hover:-translate-x-2 transition-transform" />
              Voltar ao Portfólio
            </a>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-[7rem] text-ink font-normal leading-[0.9] mb-6">{gallery.title}</h1>
            <p className="font-sans text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-neutral-500 flex items-center gap-3">
              <span>{gallery.location}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-vibrant-yellow"></span>
              <span>{gallery.date}</span>
            </p>
          </div>

          <div className="flex gap-4">
            <button className="p-4 liquid-glass flex items-center justify-center text-ink group shadow-sm">
              <Share2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
            <button className="px-8 py-4 liquid-glass-solid flex items-center text-xs tracking-widest uppercase font-medium shadow-md">
              <Download className="w-4 h-4 mr-3" />
              Baixar Todas
            </button>
          </div>
        </motion.div>
      </header>

      {/* Masonry Grid */}
      <main className="max-w-7xl mx-auto p-4 md:p-8 py-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-8 space-y-4 md:space-y-8">
          <AnimatePresence>
            {gallery.images.map((img: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "50px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                className="relative group break-inside-avoid cursor-pointer"
                onClick={() => setActivePhoto(i)}
              >
                <img 
                  src={img} 
                  alt={`Photo ${i + 1}`} 
                  className="w-full bg-neutral-100 rounded-3xl"
                  loading="lazy" 
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px] rounded-3xl">
                   <Download 
                     className="w-6 h-6 text-white scale-50 group-hover:scale-100 transition-transform duration-300" 
                     onClick={(e) => {
                       e.stopPropagation();
                       // Simulate download
                       alert('Download iniciado: ' + img);
                     }}
                   />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>
      
      {/* Client Footer */}
      <footer className="py-12 border-t border-neutral-200 text-center">
        <p className="text-xs font-bold tracking-widest uppercase text-neutral-400">
          Entregue por <span className="text-ink">Victor Cunha</span>
        </p>
      </footer>

      {/* Lightbox / Expanded View */}
      {activePhoto !== null && (
        <Lightbox 
          images={gallery.images} 
          activeIndex={activePhoto} 
          onClose={() => setActivePhoto(null)} 
          onNavigate={setActivePhoto} 
        />
      )}
    </div>
  );
}

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useCallback } from 'react';
import { X, MessageCircle, Plus } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "Com quanta antecedência devo reservar?",
    a: "Para garantir a data desejada, recomendamos entrar em contato com pelo menos 6 a 8 meses de antecedência para casamentos e 2 meses para ensaios editoriais."
  },
  {
    q: "Você fotografa destination weddings?",
    a: "Sim. Tenho passaporte válido e disponibilidade para viajar por todo o Brasil e exterior. Os custos de deslocamento e hospedagem são calculados de forma transparente na proposta."
  },
  {
    q: "Qual o prazo de entrega das fotos?",
    a: "Uma prévia de 20 a 30 fotos é enviada em até 48 horas após o evento. A galeria completa é entregue entre 30 a 45 dias úteis, com curadoria e tratamento minucioso."
  },
  {
    q: "Como funciona a curadoria e edição?",
    a: "Cada imagem entregue passa por um tratamento de cor e luz, mantendo a estética orgânica e atemporal característica do meu trabalho. Não realizamos manipulações corporais severas."
  }
];

export default function Contact() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  
  const [customerName, setCustomerName] = useState<string>('');
  const [eventType, setEventType] = useState<string>('Casamento');
  const [eventDate, setEventDate] = useState<string>('');
  const [eventDetails, setEventDetails] = useState<string>('');

  const toggleFaq = useCallback((index: number) => {
    setOpenFaqIndex(prevIndex => (prevIndex === index ? null : index));
  }, []);

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const handleWhatsAppSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !eventType) return;

    const text = `Olá Victor! Gostaria de solicitar um orçamento.\n\n*Nome:* ${customerName}\n*Tipo de Evento:* ${eventType}\n*Data Prevista:* ${eventDate}\n*Detalhes:* ${eventDetails}`;
    const url = `https://wa.me/5511999999999?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    closeModal();
  }, [customerName, eventType, eventDate, eventDetails, closeModal]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 2xl:py-48 3xl:py-64 bg-surface-alt px-4 md:px-8 2xl:px-12 3xl:px-20">
      <div className="max-w-[2560px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 3xl:gap-16">
        
        {/* Left Column - Sticky Info */}
        <div className="lg:col-span-4 relative">
          <motion.div 
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-32"
          >
            <span className="text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase text-neutral-500 mb-6 block flex items-center gap-3">
              Suporte & Contato
            </span>
            <h2 className="font-serif text-[clamp(3rem,6vw,5rem)] text-ink leading-[0.95] mb-8 tracking-normal">
              Dúvidas <br/>
              <span className="italic font-light opacity-50 relative inline-block mt-2 text-neutral-500">
                Frequentes
              </span>
            </h2>
            <p className="text-neutral-600 font-normal mb-12 text-[clamp(1rem,2vw,1.125rem)] leading-relaxed max-w-sm">
              Inicie um atendimento ágil e personalizado pelo WhatsApp. Entenderemos suas necessidades e montaremos uma proposta sob medida.
            </p>

            <button 
              onClick={openModal}
              className="liquid-glass-solid px-8 py-4 text-[10px] md:text-xs tracking-[0.2em] uppercase font-medium flex items-center justify-center sm:justify-start gap-3 w-full sm:w-auto shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Iniciar Orçamento
            </button>
          </motion.div>
        </div>

        {/* Right Column - FAQ List */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-7 lg:col-start-6 mt-12 lg:mt-0"
        >
          <div className="space-y-0">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <motion.div 
                  key={idx} 
                  variants={itemVariants}
                  className="border-b border-black/10 dark:border-white/10"
                >
                  <button 
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-8 md:py-10 flex items-center justify-between text-left group"
                  >
                    <span className={`font-serif text-[clamp(1.5rem,3vw,2.5rem)] font-normal transition-transform duration-500 ${isOpen ? 'text-ink translate-x-4' : 'text-neutral-500 group-hover:text-ink'}`}>
                      {faq.q}
                    </span>
                    <Plus className={`w-6 h-6 shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-45 text-ink' : 'text-neutral-400 group-hover:text-ink'}`} />
                  </button>
                  
                  <div 
                    className={`grid transition-all duration-500 ease-[0.16,1,0.3,1] ${isOpen ? 'grid-rows-[1fr] opacity-100 pb-10 pl-4' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-neutral-600 font-normal leading-relaxed text-[clamp(1rem,2vw,1.125rem)] max-w-2xl opacity-80">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="bg-white rounded-[2rem] border border-neutral-200 shadow-2xl w-full max-w-lg p-6 md:p-10 relative"
            >
              <button 
                onClick={closeModal}
                className="absolute top-6 right-6 text-neutral-400 hover:text-ink transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <h3 className="font-serif text-[clamp(1.5rem,3vw,2.5rem)] text-ink font-light mb-2 tracking-wide">Solicitar <span className="italic text-neutral-500">Orçamento</span></h3>
              <p className="text-neutral-500 font-normal text-sm mb-8">
                Preencha os detalhes abaixo. Você será redirecionado para o WhatsApp com uma mensagem pré-formatada.
              </p>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-medium tracking-[0.2em] uppercase text-neutral-400">Nome Completo</label>
                  <input 
                    type="text" 
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-surface-alt border-none rounded-2xl px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-accent transition-all" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-medium tracking-[0.2em] uppercase text-neutral-400">Tipo de Evento/Ensaio</label>
                  <select 
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full bg-surface-alt border-none rounded-2xl px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-accent transition-all appearance-none cursor-pointer"
                  >
                    <option value="Casamento" className="bg-white">Casamento / Elopement</option>
                    <option value="Editorial" className="bg-white">Editorial / Moda</option>
                    <option value="Retrato" className="bg-white">Retrato Corporativo / Fine Art</option>
                    <option value="Outro" className="bg-white">Outro</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-medium tracking-[0.2em] uppercase text-neutral-400">Data Prevista</label>
                  <input 
                    type="text" 
                    placeholder="Ex: 24/10/2026"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-surface-alt border-none rounded-2xl px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-accent transition-all placeholder:text-neutral-400" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-medium tracking-[0.2em] uppercase text-neutral-400">Mais Detalhes</label>
                  <textarea 
                    rows={3}
                    value={eventDetails}
                    onChange={(e) => setEventDetails(e.target.value)}
                    className="w-full bg-surface-alt border-none rounded-2xl px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
                  ></textarea>
                </div>
                <button type="submit" className="w-full liquid-glass-solid px-8 py-4 text-[10px] md:text-xs tracking-[0.2em] uppercase font-medium flex items-center justify-center gap-3 shadow-lg">
                  <MessageCircle className="w-5 h-5" />
                  Enviar via WhatsApp
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

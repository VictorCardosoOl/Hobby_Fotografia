import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface ServiceData {
  id: number;
  title: string;
  description: string;
}

const SERVICES: ServiceData[] = [
  {
    id: 1,
    title: 'Editorial & Moda',
    description: 'Imagens de alto padrão com foco em narrativa, textura e luz arquitetônica. Feito sob medida para marcas e revistas que buscam uma estética cinematográfica.',
  },
  {
    id: 2,
    title: 'Casamentos & Elopements',
    description: 'Uma abordagem documental infundida com glamour editorial. Capturando emoções autênticas com uma estética atemporal.',
  },
  {
    id: 3,
    title: 'Retratos & Direção de Arte',
    description: 'Ensaios individuais corporativos ou criativos. Planejamento minucioso de locação, luz e styling para comunicar a sua verdadeira essência.',
  }
];

const ServiceRow = ({ service, index }: { service: ServiceData, index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    className="group flex flex-col md:flex-row py-8 md:py-12 border-b border-neutral-300/40 hover:border-ink transition-colors duration-500 cursor-pointer"
  >
    <div className="md:w-1/5 font-sans text-[10px] md:text-xs tracking-[0.2em] uppercase text-neutral-400 group-hover:text-ink transition-colors mt-2 md:mt-4">
      0{index + 1}
    </div>
    <div className="md:w-2/5 font-serif text-[clamp(2rem,3.5vw,3rem)] text-ink mt-4 md:mt-0 leading-none">
      {service.title}
    </div>
    <div className="md:w-2/5 flex flex-col justify-between mt-6 md:mt-0 pl-0 md:pl-12">
      <p className="font-sans text-neutral-500 text-sm md:text-base leading-relaxed font-light group-hover:text-ink/80 transition-colors">
        {service.description}
      </p>
      <div className="mt-8 flex items-center justify-between md:justify-end gap-6">
         <span className="text-[10px] uppercase tracking-widest font-medium text-neutral-400 group-hover:text-ink transition-colors">
           Solicitar Proposta
         </span>
         <div className="p-3 rounded-full border border-neutral-200 group-hover:bg-ink group-hover:border-ink transition-colors duration-300">
           <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-surface transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
         </div>
      </div>
    </div>
  </motion.div>
);

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-20 lg:py-24 2xl:py-32 bg-[#fcf8f2] px-4 md:px-8 2xl:px-12 3xl:px-20 border-t border-neutral-200">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-8"
        >
          <div>
            <span className="block font-sans text-[10px] md:text-xs tracking-[0.2em] uppercase text-neutral-500 mb-6">
              Expertise
            </span>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,5rem)] text-ink tracking-tight leading-none">
              Serviços & <br />
              <span className="italic font-light text-neutral-500">Abordagem</span>
            </h2>
          </div>
          <p className="font-sans text-neutral-500 text-sm md:text-base font-light max-w-sm leading-relaxed">
            Nós não apenas tiramos fotos; nós esculpimos a luz para contar histórias duradouras. Descubra nossas especialidades.
          </p>
        </motion.div>

        <div className="border-t border-neutral-300/40 flex flex-col">
          {SERVICES.map((srv, idx) => (
            <ServiceRow key={srv.id} service={srv} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { siteConfig } from '../config';

interface ArticleData {
  publisher: string;
  title: string;
  excerpt: string;
  link: string;
}

const ARTICLES: ArticleData[] = [
  {
    publisher: "VOGUE",
    title: "A Luz e a Forma",
    excerpt: 'Na nossa edição especial de Primavera, exploramos como o trabalho do fotógrafo redefine a fotografia de moda contemporânea. Uma conversa sobre minimalismo, luz natural e a busca incessante pela autenticidade...',
    link: "#"
  },
  {
    publisher: "KINFOLK",
    title: "O Retrato do Silêncio",
    excerpt: "Mais do que fotografar casais, ele documenta o respiro entre os momentos. Uma entrevista exclusiva sobre a sua abordagem documental para casamentos, capturando emoções cruas com um glamour atemporal...",
    link: "#"
  },
  {
    publisher: "MONOCLE",
    title: "Arquitetura Visual",
    excerpt: "Da concepção estética à execução técnica, discutimos o papel da direção de arte na construção de campanhas memoráveis para grandes marcas globais. O encontro perfeito entre design e fotografia...",
    link: "#"
  }
];

export default function Publications() {
  return (
    <section id="publications" className="w-full bg-[#fcf8f2] text-[#8c3b3b] py-16 md:py-20 lg:py-24 2xl:py-32 flex flex-col font-sans">
      
      {/* Top Header / Magazine Title */}
      <div className="flex justify-between items-center px-6 md:px-12 3xl:px-20 pb-12 text-sm md:text-base font-bold tracking-widest uppercase">
        <div className="hidden md:block w-32">PUBLICATIONS</div>
        <div className="text-center font-normal normal-case max-w-2xl mx-auto text-[clamp(1.5rem,3vw,2.5rem)] leading-tight">
          Entrevistas & Editoriais
        </div>
        <div className="hidden md:block w-32 text-right">PRESS</div>
      </div>

      {/* 3-Column Editorial Layout */}
      <div className="border-t border-b border-[#8c3b3b]/30">
        <div className="max-w-[2560px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#8c3b3b]/30">
          {ARTICLES.map((article, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 md:p-12 3xl:p-20 flex flex-col items-start text-left"
            >
              <h3 className="font-serif text-[clamp(1.5rem,2vw,1.75rem)] font-medium mb-2">
                {article.title}
              </h3>
              <span className="font-sans text-[10px] md:text-xs tracking-[0.2em] font-bold uppercase mb-6 opacity-70">
                {article.publisher}
              </span>
              <p className="font-sans text-[clamp(0.875rem,1.2vw,1.125rem)] leading-relaxed font-medium mb-12 flex-grow">
                {article.excerpt}
              </p>
              <a href={article.link} className="text-[10px] font-bold tracking-[0.2em] uppercase hover:opacity-70 transition-opacity mt-auto">
                Ler Artigo
              </a>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
}

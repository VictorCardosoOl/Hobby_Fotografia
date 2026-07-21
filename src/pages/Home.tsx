import SEO from '../components/SEO';
import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Publications from '../components/Publications';

export default function Home() {
  return (
    <>
      <SEO 
        title="Fotografia e Direção Criativa" 
        description="Portfólio de fotografia e direção de arte com estética minimalista e editorial por Victor Cunha."
      />
      <main className="min-h-screen bg-surface">
        <NavBar />
        <Hero />
        <Gallery />
        <Services />
        <About />
        <Publications />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

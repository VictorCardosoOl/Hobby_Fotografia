import { Helmet } from 'react-helmet-async';
import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import FloatingContactForm from '../components/FloatingContactForm';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Victor Cunha | Fotografia e Direção Criativa</title>
        <meta name="description" content="Portfólio de fotografia e direção de arte com estética minimalista e editorial por Victor Cunha." />
      </Helmet>
      <main className="min-h-screen bg-surface">
        <NavBar />
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Contact />
        <Footer />
        <FloatingContactForm />
      </main>
    </>
  );
}

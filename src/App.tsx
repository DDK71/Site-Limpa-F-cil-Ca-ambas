import { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BenefitsBar from './components/BenefitsBar';
import Calculator from './components/Calculator';
import CatalogSection from './components/CatalogSection';
import HowItWorks from './components/HowItWorks';
import ObjectionsSection from './components/ObjectionsSection';
import Testimonials from './components/Testimonials';
import Coverage from './components/Coverage';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header isScrolled={isScrolled} />
      <HeroSection />
      <BenefitsBar />
      <Calculator />
      <CatalogSection />
      <HowItWorks />
      <ObjectionsSection />
      <Testimonials />
      <Coverage />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;

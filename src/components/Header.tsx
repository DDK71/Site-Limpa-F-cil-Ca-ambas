import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  isScrolled: boolean;
}

export default function Header({ isScrolled }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const whatsappLink = 'https://wa.me/5511983088017?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento%20para%20locação%20de%20caçamba.';

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0A1F44] shadow-lg' : 'bg-[#0A1F44]/95'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="flex justify-between items-center py-4">
    <div className="flex items-center space-x-2">
      {/* Logo da empresa */}
      <img 
        src="/images/logo-limpa-facil.png" 
        alt="Limpa Fácil Caçambas"
        className="w-12 h-12 object-contain"
      />
      <div>
        <div className="text-white font-bold text-xl leading-tight">
          Limpa Fácil
        </div>
        <div className="text-[#FFC000] font-semibold text-xs">
          Caçambas
        </div>
      </div>
    </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('calculadora')}
              className="text-white hover:text-[#FFC000] transition-colors"
            >
              Calculadora
            </button>
            <button
              onClick={() => scrollToSection('tamanhos')}
              className="text-white hover:text-[#FFC000] transition-colors"
            >
              Tamanhos
            </button>
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="text-white hover:text-[#FFC000] transition-colors"
            >
              Como Funciona
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-white hover:text-[#FFC000] transition-colors"
            >
              FAQ
            </button>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FFC000] text-[#0A1F44] px-6 py-2 rounded-lg font-semibold hover:bg-[#FFD633] transition-all transform hover:scale-105 flex items-center space-x-2"
            >
              <Phone size={18} />
              <span>WhatsApp</span>
            </a>
          </nav>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A1F44] border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={() => scrollToSection('calculadora')}
              className="block w-full text-left text-white hover:text-[#FFC000] py-2 transition-colors"
            >
              Calculadora
            </button>
            <button
              onClick={() => scrollToSection('tamanhos')}
              className="block w-full text-left text-white hover:text-[#FFC000] py-2 transition-colors"
            >
              Tamanhos
            </button>
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="block w-full text-left text-white hover:text-[#FFC000] py-2 transition-colors"
            >
              Como Funciona
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="block w-full text-left text-white hover:text-[#FFC000] py-2 transition-colors"
            >
              FAQ
            </button>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#FFC000] text-[#0A1F44] px-6 py-3 rounded-lg font-semibold text-center hover:bg-[#FFD633] transition-colors"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

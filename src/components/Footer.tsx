import { MapPin, Clock, Phone } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0A1F44] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-[#FFC000] rounded-lg flex items-center justify-center transform -rotate-12">
                <div className="w-7 h-5 border-2 border-[#0A1F44] rounded-sm"></div>
              </div>
              <div>
                <div className="text-white font-bold text-xl leading-tight">
                  Limpa Fácil
                </div>
                <div className="text-[#FFC000] font-semibold text-xs">
                  Caçambas
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Líder nacional em locação de caçambas com mais de 10.000 clientes satisfeitos.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('calculadora')}
                  className="text-gray-400 hover:text-[#FFC000] transition-colors text-sm"
                >
                  Calculadora
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('tamanhos')}
                  className="text-gray-400 hover:text-[#FFC000] transition-colors text-sm"
                >
                  Tamanhos
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('como-funciona')}
                  className="text-gray-400 hover:text-[#FFC000] transition-colors text-sm"
                >
                  Como Funciona
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="text-gray-400 hover:text-[#FFC000] transition-colors text-sm"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Phone className="text-[#FFC000] flex-shrink-0 mt-1" size={18} />
                <div>
                  <div className="text-sm text-gray-400">WhatsApp</div>
                  <a
                    href="https://wa.me/5511983088017"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#FFC000] transition-colors"
                  >
                    (11) 98799-7287
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Clock className="text-[#FFC000] flex-shrink-0 mt-1" size={18} />
                <div>
                  <div className="text-sm text-gray-400">Horário</div>
                  <div className="text-white text-sm">
                    Seg. a Sáb., 9h às 18h
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Cobertura</h3>
            <div className="flex items-start space-x-2">
              <MapPin className="text-[#FFC000] flex-shrink-0 mt-1" size={18} />
              <div>
                <div className="text-white text-sm mb-2">
                  Atendemos todo o Brasil
                </div>
                <div className="text-gray-400 text-sm">
                  27 estados • 200+ cidades
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Limpa Fácil Caçambas Express. Todos os direitos reservados.
            </div>
            <div className="flex items-center space-x-2">
              <div className="bg-[#FFC000] text-[#0A1F44] px-3 py-1 rounded-full text-xs font-bold">
                20% OFF
              </div>
              <span className="text-gray-400 text-sm">
                na primeira locação
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { MessageCircle, CheckCircle } from 'lucide-react';

export default function HeroSection() {
  const whatsappLink = 'https://wa.me/5511983088017?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento%20para%20locação%20de%20caçamba.';

  return (
    <section className="relative bg-gradient-to-br from-[#0A1F44] via-[#0A1F44] to-[#142d5c] pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-6">
            <div className="inline-block bg-[#FFC000] text-[#0A1F44] px-4 py-2 rounded-full font-semibold text-sm animate-bounce">
              🎉 20% DE DESCONTO na primeira locação
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Aluguel de Caçambas com{' '}
              <span className="text-[#FFC000]">Entrega em até 2h</span>
            </h1>

            <p className="text-xl text-gray-300">
              Temos filiais por todo Brasil!
            </p>

            <p className="text-lg text-gray-400">
              Preço justo, rapidez na entrega e atendimento que resolve. Líder nacional em locação de caçambas.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="text-[#FFC000]" size={20} />
                <span className="text-sm">Mais de 10.000 clientes</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="text-[#FFC000]" size={20} />
                <span className="text-sm">Atuação Nacional</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="text-[#FFC000]" size={20} />
                <span className="text-sm">Entrega Garantida</span>
              </div>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-[#FFC000] text-[#0A1F44] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#FFD633] transition-all transform hover:scale-105 shadow-2xl"
            >
              <MessageCircle size={28} />
              <span>Solicitar Orçamento Grátis via WhatsApp</span>
            </a>

            <p className="text-sm text-gray-400">
              Resposta em minutos durante horário comercial
            </p>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-[#FFC000] to-[#FFD633] rounded-2xl p-1 transform rotate-3 hover:rotate-0 transition-transform duration-300 shadow-2xl">
                <div className="rounded-xl overflow-hidden">
                  <img
                    src="./images/cacamba01.png"
                    alt="Caçamba profissional de entulho em obra"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-[#FFC000] opacity-10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

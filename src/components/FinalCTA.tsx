import { MessageCircle, Clock } from 'lucide-react';

export default function FinalCTA() {
  const whatsappLink = 'https://wa.me/5511983088017?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento%20para%20locação%20de%20caçamba.';

  return (
    <section className="py-20 bg-gradient-to-br from-[#FFC000] via-[#FFD633] to-[#FFC000]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white/10 backdrop-blur-sm rounded-full inline-block px-6 py-2 mb-6 border border-[#0A1F44]/20">
          <span className="text-[#0A1F44] font-semibold">
            Promoção válida por tempo limitado
          </span>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">
          Pronto para começar seu projeto?
        </h2>

        <p className="text-xl text-[#0A1F44]/80 mb-10 max-w-2xl mx-auto">
          Solicite seu orçamento grátis agora e ganhe{' '}
          <span className="font-bold text-[#0A1F44]">20% de desconto</span>{' '}
          na primeira locação
        </p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-3 bg-[#0A1F44] text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-[#0d2a5a] transition-all transform hover:scale-105 shadow-2xl mb-6"
        >
          <MessageCircle size={32} />
          <span>Falar com Especialista no WhatsApp</span>
        </a>

        <div className="flex items-center justify-center space-x-2 text-[#0A1F44]/70">
          <Clock size={20} />
          <span className="text-sm">
            Atendimento de seg. a sáb., das 9h às 18h
          </span>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-[#0A1F44] mb-2">
              -20%
            </div>
            <div className="text-gray-700 font-semibold">
              Desconto na 1ª locação
            </div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-[#0A1F44] mb-2">
              2h
            </div>
            <div className="text-gray-700 font-semibold">
              Entrega garantida
            </div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-[#0A1F44] mb-2">
              0800
            </div>
            <div className="text-gray-700 font-semibold">
              Orçamento grátis
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

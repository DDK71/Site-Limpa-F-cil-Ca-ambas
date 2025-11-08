import { MapPin, CheckCircle } from 'lucide-react';

export default function Coverage() {
  const regions = [
    { name: 'Sul', states: ['RS', 'SC', 'PR'] },
    { name: 'Sudeste', states: ['SP', 'RJ', 'MG', 'ES'] },
    { name: 'Centro-Oeste', states: ['GO', 'MT', 'MS', 'DF'] },
    { name: 'Nordeste', states: ['BA', 'PE', 'CE', 'RN', 'PB', 'AL', 'SE', 'MA', 'PI'] },
    { name: 'Norte', states: ['AM', 'PA', 'RO', 'AC', 'RR', 'AP', 'TO'] },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="bg-[#FFC000] p-3 rounded-full">
              <MapPin className="text-[#0A1F44]" size={32} />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">
            Cobertura Nacional
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Atendemos todo o Brasil com filiais estrategicamente localizadas nas principais regiões.
            De Norte a Sul, garantimos o mesmo padrão de qualidade e rapidez.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {regions.map((region, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-[#FFC000] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-[#FFC000]/10 p-2 rounded-lg">
                  <CheckCircle className="text-[#0A1F44]" size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#0A1F44]">
                  Região {region.name}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {region.states.map((state, idx) => (
                  <span
                    key={idx}
                    className="bg-[#0A1F44] text-white px-3 py-1 rounded-full text-sm font-semibold"
                  >
                    {state}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl h-80 sm:h-96">
          <img
            src="./images/cacamba01.png"
            alt="Frota de caçambas em ação"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1F44]/95 via-[#142d5c]/90 to-[#142d5c]/85"></div>
          <div className="relative h-full flex items-center justify-center z-10 px-4 sm:px-6">
            <div className="max-w-3xl w-full text-center">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 sm:mb-4">
                Entrega Rápida em Qualquer Região
              </h3>
              <p className="text-xs sm:text-sm md:text-lg text-gray-200 mb-6 sm:mb-8 line-clamp-3">
                Nossa logística nacional garante que você receba sua caçamba em até 24 horas,
                independentemente da sua localização. Frota própria e parceiros confiáveis em
                todos os estados brasileiros.
              </p>
              <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-2 sm:p-4 md:p-6 border border-white/20">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FFC000] mb-1">27</div>
                  <div className="text-white text-xs sm:text-sm md:text-base font-semibold">Estados Atendidos</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-2 sm:p-4 md:p-6 border border-white/20">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FFC000] mb-1">200+</div>
                  <div className="text-white text-xs sm:text-sm md:text-base font-semibold">Cidades Cobertas</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-2 sm:p-4 md:p-6 border border-white/20">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FFC000] mb-1">2h</div>
                  <div className="text-white text-xs sm:text-sm md:text-base font-semibold">Prazo de Entrega</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

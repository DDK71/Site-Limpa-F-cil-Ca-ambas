import { MessageCircle, Package } from 'lucide-react';

interface Cacamba {
  name: string;
  volume: string;
  dimensions: string;
  idealFor: string[];
  price: string;
  originalPrice: string;
  image: string;
}

export default function CatalogSection() {
  const cacambas: Cacamba[] = [
    {
      name: 'Caçamba Pequena',
      volume: '3m³',
      dimensions: '1,8m x 1,2m x 1,0m',
      idealFor: [
        'Pequenas reformas',
        'Limpeza residencial',
        'Descarte de móveis',
        'Jardins e quintais',
      ],
      price: 'R$ 200',
      originalPrice: 'R$ 250',
      image: './images/cacamba-pequena.png',
    },
    {
      name: 'Caçamba Média',
      volume: '5m³',
      dimensions: '2,5m x 1,5m x 1,2m',
      idealFor: [
        'Reformas de cômodos',
        'Construções pequenas',
        'Poda de árvores',
        'Entulho moderado',
      ],
      price: 'R$ 280',
      originalPrice: 'R$ 340',
      image: './images/cacamba-media.png',
    },
    {
      name: 'Caçamba Grande',
      volume: '8m³',
      dimensions: '3,0m x 1,8m x 1,4m',
      idealFor: [
        'Construções médias',
        'Demolições parciais',
        'Grandes reformas',
        'Obras comerciais',
      ],
      price: 'R$ 350',
      originalPrice: 'R$ 400',
      image: './images/cacamba-grande.png',
    },
    {
      name: 'Caçamba Extra-Grande',
      volume: '12m³',
      dimensions: '3,5m x 2,0m x 1,6m',
      idealFor: [
        'Grandes construções',
        'Demolições completas',
        'Obras industriais',
        'Projetos corporativos',
      ],
      price: 'R$ 420',
      originalPrice: 'R$ 550',
      image: './images/cacamba-extra-grande.png',
    },
  ];

  const getWhatsAppLink = (cacamba: Cacamba) => {
    return `https://wa.me/5511983088017?text=Olá!%20Gostaria%20de%20solicitar%20uma%20${encodeURIComponent(cacamba.name)}%20(${cacamba.volume})%20por%20${encodeURIComponent(cacamba.price)}.`;
  };

  return (
    <section id="tamanhos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="bg-[#FFC000] p-3 rounded-full">
              <Package className="text-[#0A1F44]" size={32} />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">
            Escolha o Tamanho Ideal
          </h2>
          <p className="text-gray-600 text-lg">
            Caçambas para todos os tipos de projeto com preços especiais
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cacambas.map((cacamba, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-[#FFC000] hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col"
            >
              <div className="relative mb-4 sm:mb-6 rounded-lg sm:rounded-xl overflow-visible bg-gray-200 h-32 sm:h-40 md:h-48">
                <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 bg-red-500 text-white px-2.5 sm:px-3 md:px-3.5 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-lg z-10 whitespace-nowrap">
                  -20%
                </div>
                <img
                  src={cacamba.image}
                  alt={cacamba.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#0A1F44] mb-1 sm:mb-2">
                {cacamba.name}
              </h3>
              <div className="text-2xl sm:text-3xl font-bold text-[#FFC000] mb-0.5 sm:mb-1">
                {cacamba.volume}
              </div>
              <div className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
                {cacamba.dimensions}
              </div>

              <div className="mb-3 sm:mb-4 flex-grow">
                <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                  Ideal para:
                </p>
                <ul className="space-y-0.5 sm:space-y-1">
                  {cacamba.idealFor.map((use, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-gray-600 flex items-start">
                      <span className="text-[#FFC000] mr-1.5 sm:mr-2 flex-shrink-0">•</span>
                      <span className="leading-tight">{use}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t pt-3 sm:pt-4 mt-auto">
                <div className="mb-2 sm:mb-3">
                  <div className="text-xs sm:text-sm text-gray-500 line-through">
                    {cacamba.originalPrice}
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-[#0A1F44]">
                    A partir de {cacamba.price}
                  </div>
                </div>
                <a
                  href={getWhatsAppLink(cacamba)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-1 sm:space-x-2 bg-[#0A1F44] text-white px-3 sm:px-4 py-2 sm:py-3 rounded-lg font-semibold text-xs sm:text-sm md:text-base hover:bg-[#0d2a5a] transition-all transform hover:scale-[1.02] active:scale-95"
                >
                  <MessageCircle size={16} className="hidden sm:block" />
                  <MessageCircle size={14} className="sm:hidden" />
                  <span className="leading-tight">Solicitar no WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            * Preços para locação de 7 dias. Valores podem variar conforme localidade e período de locação.
          </p>
        </div>
      </div>
    </section>
  );
}

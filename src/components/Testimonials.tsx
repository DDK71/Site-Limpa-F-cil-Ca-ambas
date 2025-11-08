import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, User, Building } from 'lucide-react';

interface Testimonial {
  type: 'pf' | 'pj';
  name: string;
  role: string;
  location?: string;
  text: string;
  rating: number;
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      type: 'pf',
      name: 'Maria Silva',
      role: 'Cliente',
      location: 'São Paulo, SP',
      text: 'Excelente serviço! A caçamba chegou no prazo combinado e o atendimento foi super atencioso. Recomendo muito para quem está reformando.',
      rating: 5,
    },
    {
      type: 'pf',
      name: 'João Santos',
      role: 'Cliente',
      location: 'Rio de Janeiro, RJ',
      text: 'Precisei limpar um terreno e a Guedes foi a melhor escolha. Preço justo e retirada rápida. Profissionais de confiança!',
      rating: 5,
    },
    {
      type: 'pf',
      name: 'Ana Costa',
      role: 'Cliente',
      location: 'Belo Horizonte, MG',
      text: 'Estava construindo minha casa e precisava de uma caçamba grande. O atendimento foi impecável e resolveram tudo muito rápido.',
      rating: 5,
    },
    {
      type: 'pj',
      name: 'Construtora Almeida',
      role: 'Engenheiro Responsável',
      text: 'Parceiros há 3 anos. Sempre cumprem os prazos e têm frota disponível mesmo em alta demanda. Essencial para nossas obras.',
      rating: 5,
    },
    {
      type: 'pj',
      name: 'Reformas Rápidas Ltda',
      role: 'Gerente de Operações',
      text: 'A documentação completa e o suporte dedicado fazem toda diferença. Nunca tivemos problemas com entregas ou retiradas.',
      rating: 5,
    },
    {
      type: 'pj',
      name: 'GR Empreiteira',
      role: 'Diretor de Obras',
      text: 'Atendimento profissional e confiável. Trabalham com várias obras simultaneamente e conseguem manter a qualidade.',
      rating: 5,
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return visible;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-gray-600 text-lg">
            Mais de 10.000 clientes satisfeitos em todo o Brasil
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-2xl p-6 hover:border-[#FFC000] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      testimonial.type === 'pf' ? 'bg-blue-100' : 'bg-green-100'
                    }`}>
                      {testimonial.type === 'pf' ? (
                        <User className="text-blue-600" size={24} />
                      ) : (
                        <Building className="text-green-600" size={24} />
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-[#0A1F44]">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {testimonial.role}
                      </div>
                      {testimonial.location && (
                        <div className="text-xs text-gray-400">
                          {testimonial.location}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="text-[#FFC000] fill-current"
                      size={18}
                    />
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed">
                  "{testimonial.text}"
                </p>
              </div>
            ))}
          </div>

          <div className="md:hidden">
            <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    testimonials[currentIndex].type === 'pf' ? 'bg-blue-100' : 'bg-green-100'
                  }`}>
                    {testimonials[currentIndex].type === 'pf' ? (
                      <User className="text-blue-600" size={24} />
                    ) : (
                      <Building className="text-green-600" size={24} />
                    )}
                  </div>
                  <div>
                    <div className="font-bold text-[#0A1F44]">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonials[currentIndex].role}
                    </div>
                    {testimonials[currentIndex].location && (
                      <div className="text-xs text-gray-400">
                        {testimonials[currentIndex].location}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex mb-3">
                {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="text-[#FFC000] fill-current"
                    size={18}
                  />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed">
                "{testimonials[currentIndex].text}"
              </p>
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white border-2 border-gray-200 rounded-full p-3 hover:bg-[#FFC000] hover:border-[#FFC000] transition-all shadow-lg"
            aria-label="Anterior"
          >
            <ChevronLeft className="text-[#0A1F44]" size={24} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white border-2 border-gray-200 rounded-full p-3 hover:bg-[#FFC000] hover:border-[#FFC000] transition-all shadow-lg"
            aria-label="Próximo"
          >
            <ChevronRight className="text-[#0A1F44]" size={24} />
          </button>
        </div>

        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-[#FFC000] w-8' : 'bg-gray-300'
              }`}
              aria-label={`Ir para depoimento ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

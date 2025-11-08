import { useState } from 'react';
import { ChevronDown, Check, X, Users, Building2 } from 'lucide-react';

interface Objection {
  before: string;
  after: string;
}

export default function ObjectionsSection() {
  const [activeTab, setActiveTab] = useState<'pf' | 'pj'>('pf');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const objectionsPF: Objection[] = [
    {
      before: 'Está muito caro',
      after: 'Menor preço com qualidade garantida + 20% OFF na 1ª locação',
    },
    {
      before: 'Não sei se a empresa é confiável',
      after: '+10.000 clientes, presença nacional, nota fiscal e contrato',
    },
    {
      before: 'Não tenho espaço na rua',
      after: 'Ajudamos a encontrar o melhor local + orientação gratuita',
    },
    {
      before: 'A prefeitura vai implicar',
      after: 'Orientamos sobre autorizações e documentação necessária',
    },
  ];

  const objectionsPJ: Objection[] = [
    {
      before: 'Preciso de cumprimento de prazos',
      after: 'Entrega garantida em até 2h com SLA documentado',
    },
    {
      before: 'Não sei se aguentam volume',
      after: 'Frota própria nacional, atendemos de pequenas reformas a grandes obras',
    },
    {
      before: 'Preciso de nota e contrato',
      after: 'Documentação completa, nota fiscal e contratos formais',
    },
    {
      before: 'Já tive problemas com fornecedores',
      after: 'Suporte dedicado e rastreamento em tempo real',
    },
  ];

  const currentObjections = activeTab === 'pf' ? objectionsPF : objectionsPJ;

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">
            Por que escolher a Limpa Fácil Caçambas?
          </h2>
          <p className="text-gray-600 text-lg">
            Resolvemos suas preocupações antes mesmo de começar
          </p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white rounded-xl p-1 shadow-md">
            <button
              onClick={() => setActiveTab('pf')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'pf'
                  ? 'bg-[#0A1F44] text-white'
                  : 'text-gray-600 hover:text-[#0A1F44]'
              }`}
            >
              <Users size={20} />
              <span>Pessoas Físicas</span>
            </button>
            <button
              onClick={() => setActiveTab('pj')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'pj'
                  ? 'bg-[#0A1F44] text-white'
                  : 'text-gray-600 hover:text-[#0A1F44]'
              }`}
            >
              <Building2 size={20} />
              <span>Empresas</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {currentObjections.map((objection, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                      <X className="text-red-600" size={20} />
                    </div>
                  </div>
                  <span className="font-semibold text-gray-700">
                    {objection.before}
                  </span>
                </div>
                <ChevronDown
                  className={`text-gray-400 transition-transform ${
                    expandedIndex === index ? 'transform rotate-180' : ''
                  }`}
                  size={24}
                />
              </button>

              {expandedIndex === index && (
                <div className="px-6 py-4 bg-gradient-to-br from-[#FFC000]/10 to-[#FFC000]/5 border-t border-gray-100">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                        <Check className="text-green-600" size={20} />
                      </div>
                    </div>
                    <p className="text-gray-700 font-medium pt-2">
                      {objection.after}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://wa.me/5511983088017?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento%20para%20locação%20de%20caçamba."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-[#0A1F44] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#0d2a5a] transition-all transform hover:scale-105 shadow-lg"
          >
            <span>Solicitar Orçamento Sem Compromisso</span>
          </a>
        </div>
      </div>
    </section>
  );
}

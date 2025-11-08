import { useState } from 'react';
import { Calculator as CalcIcon, MessageCircle } from 'lucide-react';

interface CalculatorResult {
  size: string;
  volume: string;
  dimensions: string;
  truckLoads: string;
  idealFor: string;
}

export default function Calculator() {
  const [projectType, setProjectType] = useState('');
  const [volumeEstimate, setVolumeEstimate] = useState('');
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const calculateSize = () => {
    if (!projectType || !volumeEstimate) {
      return;
    }

    let calculatedResult: CalculatorResult;

    if (volumeEstimate === 'small') {
      calculatedResult = {
        size: 'Caçamba Pequena',
        volume: '3m³',
        dimensions: '1,8m x 1,2m x 1,0m',
        truckLoads: 'Equivalente a 3-4 cargas de caminhão',
        idealFor: 'Pequenas reformas, limpezas residenciais e descarte de móveis',
      };
    } else if (volumeEstimate === 'medium') {
      calculatedResult = {
        size: 'Caçamba Média',
        volume: '5m³',
        dimensions: '2,5m x 1,5m x 1,2m',
        truckLoads: 'Equivalente a 5-6 cargas de caminhão',
        idealFor: 'Reformas de cômodos, construções pequenas e podas de árvores',
      };
    } else if (volumeEstimate === 'large') {
      calculatedResult = {
        size: 'Caçamba Grande',
        volume: '8m³',
        dimensions: '3,0m x 1,8m x 1,4m',
        truckLoads: 'Equivalente a 8-10 cargas de caminhão',
        idealFor: 'Construções médias, demolições parciais e grandes reformas',
      };
    } else {
      calculatedResult = {
        size: 'Caçamba Extra-Grande',
        volume: '12m³',
        dimensions: '3,5m x 2,0m x 1,6m',
        truckLoads: 'Equivalente a 12-15 cargas de caminhão',
        idealFor: 'Grandes construções, demolições completas e obras comerciais',
      };
    }

    setResult(calculatedResult);
  };

  const whatsappLink = result
    ? `https://wa.me/5511983088017?text=Olá!%20Gostaria%20de%20solicitar%20uma%20${encodeURIComponent(result.size)}%20(${result.volume})%20para%20meu%20projeto.`
    : 'https://wa.me/5511983088017?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento%20para%20locação%20de%20caçamba.';

  return (
    <section id="calculadora" className="py-12 md:py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-[#FFC000] p-3 rounded-full">
            <CalcIcon className="text-[#0A1F44] w-7 h-7 md:w-8 md:h-8" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A1F44] mb-2 md:mb-4 px-2">
            Qual tamanho ideal para seu projeto?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 px-2">
            Use nossa calculadora e descubra em segundos
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-5 sm:p-6 md:p-8 space-y-4 md:space-y-6">
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
              Tipo de projeto
            </label>
            <select
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg focus:border-[#FFC000] focus:outline-none transition-colors bg-white"
            >
              <option value="">Selecione o tipo de projeto</option>
              <option value="reforma">Reforma residencial</option>
              <option value="construcao">Construção nova</option>
              <option value="limpeza">Limpeza de terreno</option>
              <option value="demolicao">Demolição</option>
              <option value="poda">Poda de árvores</option>
              <option value="comercial">Descarte comercial</option>
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
              Volume estimado de entulho
            </label>
            <select
              value={volumeEstimate}
              onChange={(e) => setVolumeEstimate(e.target.value)}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg focus:border-[#FFC000] focus:outline-none transition-colors bg-white"
            >
              <option value="">Selecione o volume estimado</option>
              <option value="small">Pequeno - até 10m²</option>
              <option value="medium">Médio - até 30m²</option>
              <option value="large">Grande - até 60m²</option>
              <option value="xlarge">Muito grande - acima de 60m²</option>
            </select>
          </div>

          <button
            onClick={calculateSize}
            disabled={!projectType || !volumeEstimate}
            className="w-full bg-[#0A1F44] text-white py-3 sm:py-4 px-4 rounded-lg font-bold text-sm sm:text-base md:text-lg hover:bg-[#0d2a5a] transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 active:scale-95"
          >
            Calcular tamanho ideal
          </button>

          {result && (
            <div className="mt-6 md:mt-8 p-4 sm:p-6 bg-gradient-to-br from-[#FFC000]/10 to-[#FFC000]/5 border-2 border-[#FFC000] rounded-xl animate-fade-in">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0A1F44] mb-3 md:mb-4 break-words">
                Recomendamos: {result.size}
              </h3>
              <div className="space-y-2 md:space-y-3 text-gray-700 text-sm sm:text-base">
                <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-2">
                  <span className="font-semibold min-w-fit mb-0.5 sm:mb-0">Capacidade:</span>
                  <span className="break-words">{result.volume}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-2">
                  <span className="font-semibold min-w-fit mb-0.5 sm:mb-0">Dimensões:</span>
                  <span className="break-words">{result.dimensions}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-2">
                  <span className="font-semibold min-w-fit mb-0.5 sm:mb-0">Capacidade:</span>
                  <span className="break-words">{result.truckLoads}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-2">
                  <span className="font-semibold min-w-fit mb-0.5 sm:mb-0">Ideal para:</span>
                  <span className="break-words">{result.idealFor}</span>
                </div>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 md:mt-6 w-full inline-flex items-center justify-center space-x-2 bg-[#0A1F44] text-white px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg font-semibold hover:bg-[#0d2a5a] transition-all transform hover:scale-[1.02] active:scale-95"
              >
                <MessageCircle size={18} className="hidden sm:block" />
                <MessageCircle size={16} className="sm:hidden" />
                <span>Solicitar esta caçamba no WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

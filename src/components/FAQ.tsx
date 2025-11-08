import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'Qual o prazo de entrega?',
      answer: 'Garantimos a entrega em até 24 horas após a confirmação do pedido. Em muitos casos, conseguimos entregar no mesmo dia, dependendo da disponibilidade e localização.',
    },
    {
      question: 'Como funciona a cobrança?',
      answer: 'Cobramos um valor fixo por período de locação (geralmente 7 dias). Após esse período, há cobrança de diária adicional. O valor inclui entrega, retirada e destinação correta do entulho.',
    },
    {
      question: 'Preciso de autorização da prefeitura?',
      answer: 'Em algumas cidades, é necessário solicitar autorização para posicionar a caçamba em via pública. Orientamos você sobre os procedimentos necessários na sua região.',
    },
    {
      question: 'Qual tamanho ideal para minha obra?',
      answer: 'Use nossa calculadora online ou entre em contato. Nossos especialistas avaliam seu projeto e recomendam o tamanho ideal para evitar custos extras ou trocas desnecessárias.',
    },
    {
      question: 'O que pode ser descartado na caçamba?',
      answer: 'Aceitamos entulhos de construção, restos de reforma, móveis, terra, madeira e galhadas. NÃO aceitamos: lixo orgânico, produtos químicos, eletrônicos, pneus e materiais hospitalares.',
    },
    {
      question: 'Como funciona a retirada?',
      answer: 'Basta nos avisar quando a caçamba estiver cheia ou quando não precisar mais dela. Agendamos a retirada conforme sua disponibilidade, geralmente em até 24 horas.',
    },
    {
      question: 'Vocês emitem nota fiscal?',
      answer: 'Sim, emitimos nota fiscal para pessoas físicas e jurídicas. Também fornecemos contrato formal com todas as condições de locação.',
    },
    {
      question: 'Qual o horário de atendimento?',
      answer: 'Nosso atendimento via WhatsApp funciona de segunda a sábado, das 9h às 18h. Pedidos feitos fora do horário comercial são respondidos no próximo dia útil.',
    },
    {
      question: 'Posso trocar o tamanho da caçamba?',
      answer: 'Sim, caso perceba que o tamanho não está adequado, podemos fazer a troca. Entre em contato conosco o mais rápido possível para avaliarmos a melhor solução.',
    },
    {
      question: 'Quanto tempo posso ficar com a caçamba?',
      answer: 'O período padrão de locação é de 7 dias. Caso precise de mais tempo, basta solicitar a extensão e será cobrada uma diária adicional por dia extra.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="bg-[#FFC000] p-3 rounded-full">
              <HelpCircle className="text-[#0A1F44]" size={32} />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-gray-600 text-lg">
            Tire suas dúvidas sobre nossos serviços
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-[#FFC000] transition-colors"
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-[#0A1F44] pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`text-[#FFC000] flex-shrink-0 transition-transform ${
                    expandedIndex === index ? 'transform rotate-180' : ''
                  }`}
                  size={24}
                />
              </button>

              {expandedIndex === index && (
                <div className="px-6 py-5 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-gradient-to-br from-[#FFC000]/10 to-[#FFC000]/5 border-2 border-[#FFC000] rounded-2xl p-8">
          <h3 className="text-xl font-bold text-[#0A1F44] mb-3">
            Não encontrou sua resposta?
          </h3>
          <p className="text-gray-600 mb-6">
            Nossa equipe está pronta para te atender e esclarecer qualquer dúvida
          </p>
          <a
            href="https://wa.me/5511983088017?text=Olá!%20Tenho%20algumas%20dúvidas%20sobre%20a%20locação%20de%20caçambas."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-[#0A1F44] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#0d2a5a] transition-all transform hover:scale-105"
          >
            <span>Falar com Especialista</span>
          </a>
        </div>
      </div>
    </section>
  );
}

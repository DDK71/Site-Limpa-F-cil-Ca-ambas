import { MessageCircle, FileText, Truck, RotateCcw } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: MessageCircle,
      title: 'Solicite pelo WhatsApp',
      description: 'Resposta em minutos no horário comercial',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FileText,
      title: 'Receba seu orçamento',
      description: 'Sem compromisso, claro e detalhado',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Truck,
      title: 'Agendamos a entrega',
      description: 'Em até 2h na sua obra',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: RotateCcw,
      title: 'Retiramos quando precisar',
      description: 'Basta nos avisar, fazemos a coleta',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <section id="como-funciona" className="py-20 bg-gradient-to-br from-[#0A1F44] to-[#142d5c] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="./images/cacamba01.png"
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Como Funciona
          </h2>
          <p className="text-gray-300 text-lg">
            Processo simples e rápido em 4 passos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className={`bg-gradient-to-br ${step.color} p-3 rounded-xl shadow-lg`}>
                    <step.icon className="text-white" size={28} />
                  </div>
                  <div className="bg-[#FFC000] text-[#0A1F44] w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg">
                    {index + 1}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 flex-grow">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <div className="w-8 h-0.5 bg-[#FFC000]"></div>
                  <div className="absolute -right-1 -top-1 w-0 h-0 border-t-4 border-t-transparent border-l-8 border-l-[#FFC000] border-b-4 border-b-transparent"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://wa.me/5511983088017?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento%20para%20locação%20de%20caçamba."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-[#FFC000] text-[#0A1F44] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#FFD633] transition-all transform hover:scale-105 shadow-2xl"
          >
            <MessageCircle size={24} />
            <span>Começar Agora</span>
          </a>
        </div>
      </div>
    </section>
  );
}

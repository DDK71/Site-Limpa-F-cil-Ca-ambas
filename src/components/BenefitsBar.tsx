import { Zap, DollarSign, Phone, MapPin } from 'lucide-react';

export default function BenefitsBar() {
  const benefits = [
    {
      icon: Zap,
      text: 'Entrega em até 2h',
    },
    {
      icon: DollarSign,
      text: 'Melhor preço do mercado',
    },
    {
      icon: Phone,
      text: 'Atendimento especializado',
    },
    {
      icon: MapPin,
      text: 'Cobertura nacional',
    },
  ];

  return (
    <section className="bg-white border-y border-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center space-y-2 group cursor-default"
            >
              <div className="bg-[#FFC000]/10 p-4 rounded-full group-hover:bg-[#FFC000]/20 transition-colors">
                <benefit.icon className="text-[#0A1F44]" size={28} />
              </div>
              <p className="text-sm font-semibold text-gray-800">
                {benefit.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

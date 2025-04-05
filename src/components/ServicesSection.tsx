import { ArrowRight, ArrowRightCircle, Shield, Droplets, Clock } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      id: 'jateamento',
      title: 'Hidrojateamento para Peças Encrustadas',
      description: 'Removemos eficientemente sujeira, ferrugem e contaminantes de suas peças com nossa tecnologia de hidrojateamento de alta pressão, garantindo um acabamento impecável sem danificar os materiais.',
      icon: <Droplets size={48} className="text-[#1E3A8A]" />,
      features: [
        'Limpeza profunda sem danos à superfície',
        'Ideal para peças com sujeira resistente',
        'Compatível com diversos materiais',
        'Ecologicamente responsável',
      ]
    },
    {
      id: 'manutencao',
      title: 'Manutenção Preventiva e Corretiva',
      description: 'Oferecemos serviços completos de manutenção para equipamentos de hidrojateamento, garantindo maior vida útil e desempenho consistente dos seus sistemas.',
      icon: <Shield size={48} className="text-[#1E3A8A]" />,
      features: [
        'Visitas técnicas programadas',
        'Substituição de componentes desgastados',
        'Ajustes e calibrações precisas',
        'Diagnóstico preventivo de falhas',
      ]
    },
    {
      id: 'consultoria',
      title: 'Consultoria e Treinamento',
      description: 'Capacitamos sua equipe com treinamentos especializados e oferecemos consultoria para implementação das melhores práticas de hidrojateamento em seu negócio.',
      icon: <Clock size={48} className="text-[#1E3A8A]" />,
      features: [
        'Treinamento personalizado',
        'Consultoria em processos de hidrojateamento',
        'Otimização de recursos e custos',
        'Implementação de protocolos de segurança',
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#F3F4F6]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="heading-lg text-[#1E3A8A] mb-4">Nossos Serviços</h2>
          <p className="body-lg text-[#4B5563] max-w-3xl mx-auto">
            Oferecemos soluções completas em hidrojateamento, desde serviços especializados 
            até treinamento e manutenção, tudo com a qualidade e excelência Aquablast.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="bg-white flex rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-lg border border-gray-100"
            >
              <div className="p-8 flex flex-col justify-between">
                <div className="mb-6 flex justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1E3A8A] text-center mb-4">{service.title}</h3>
                <p className="text-[#4B5563] text-center mb-6">
                  {service.description}
                </p>
                <div className="mb-6">
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <ArrowRightCircle size={16} className="text-[#EF4444] mr-2 mt-1 flex-shrink-0" />
                        <span className="text-[#4B5563]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex justify-center">
                  <a 
                    href="#contact" 
                    className="inline-flex items-center justify-center px-6 py-3 bg-[#EF4444] text-white rounded-md transition-all duration-300 hover:bg-[#1E3A8A]"
                  >
                    Solicitar serviço
                    <ArrowRight size={16} className="ml-2" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="#contact" 
            className="inline-flex items-center text-[#1E3A8A] font-medium hover:text-[#EF4444] transition-colors"
          >
            Precisa de um serviço personalizado? Entre em contato conosco
            <ArrowRight size={18} className="ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

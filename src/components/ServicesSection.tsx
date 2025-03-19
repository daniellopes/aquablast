
import { useRef, useEffect } from 'react';
import { Wrench, School, Settings } from 'lucide-react';

const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const servicesRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    servicesRefs.current.forEach((service) => {
      if (service) observer.observe(service);
    });

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: <Wrench className="h-8 w-8 text-primary" />,
      title: "Manutenção e Suporte Técnico",
      description: "Oferecemos serviços de manutenção preventiva e corretiva para garantir o perfeito funcionamento dos equipamentos, maximizando sua vida útil e minimizando tempo de inatividade.",
      features: [
        "Atendimento técnico especializado",
        "Peças de reposição originais",
        "Planos de manutenção preventiva",
        "Diagnóstico remoto de problemas"
      ]
    },
    {
      icon: <Settings className="h-8 w-8 text-primary" />,
      title: "Personalização de Equipamentos",
      description: "Desenvolvemos soluções sob medida para atender às necessidades específicas de cada cliente, criando equipamentos adaptados aos seus processos produtivos e espaços disponíveis.",
      features: [
        "Projetos customizados",
        "Adaptação à linha de produção",
        "Dimensionamento ideal",
        "Integração com sistemas existentes"
      ]
    },
    {
      icon: <School className="h-8 w-8 text-primary" />,
      title: "Treinamento para Operadores",
      description: "Realizamos treinamentos completos para operadores, garantindo a utilização correta dos equipamentos, maximizando a eficiência e segurança nas operações.",
      features: [
        "Capacitação técnica",
        "Operação segura e eficiente",
        "Melhores práticas de utilização",
        "Certificação de operadores"
      ]
    }
  ];

  return (
    <section id="services" ref={sectionRef} className="py-24 px-6 bg-slate-50">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16 opacity-0">
          <span className="inline-block px-3 py-1 mb-4 text-sm bg-blue-50 text-primary font-medium rounded-full">
            Serviços
          </span>
          <h2 className="heading-lg mb-6 text-gray-900">
            Suporte Completo para Seu Negócio
          </h2>
          <p className="body-md text-gray-600 max-w-2xl mx-auto">
            Além de equipamentos de alta qualidade, oferecemos serviços especializados para garantir o melhor desempenho e longevidade das suas máquinas de jateamento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => (servicesRefs.current[index] = el)}
              className="bg-white rounded-2xl p-8 shadow-md transition-all duration-300 hover:shadow-lg hover:translate-y-[-5px] opacity-0"
              style={{ animationDelay: `${0.2 * (index + 1)}s` }}
            >
              <div className="bg-blue-50 inline-flex items-center justify-center rounded-xl p-3 mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-700">
                    <span className="mr-2 text-primary">•</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

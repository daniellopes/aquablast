import { useRef, useEffect } from 'react';
import { Check, Target, Eye, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);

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

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (contentRef.current) observer.observe(contentRef.current);
    if (imageRef.current) observer.observe(imageRef.current);
    if (missionRef.current) observer.observe(missionRef.current);

    return () => observer.disconnect();
  }, []);

  const differentials = [
    "Solução eficiente de hidrojateamento para diversos tipos de peças",
    "Abrasivos específicos para diferentes necessidades de limpeza",
    "Suporte técnico especializado e manutenção preventiva",
    "Máquinas com alta eficiência energética",
    "Sistema de decantação e recuperação de abrasivos"
  ];

  const values = [
    {
      title: "Qualidade",
      description: "Compromisso com resultados impecáveis e consistentes."
    },
    {
      title: "Atendimento",
      description: "Um atendimento humanizado e dedicado para entender as necessidades específicas de cada cliente."
    },
    {
      title: "Treinamento",
      description: "Capacitação contínua de nossa equipe, com treinamentos práticos liderados por William, nosso fundador, para garantir o uso correto e eficiente do maquinário."
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 bg-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image Side */}
          <div 
            ref={imageRef} 
            className="order-2 lg:order-1 opacity-0"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img 
                  src="/gallery/fábrica.jpg" 
                  alt="Fábrica Aquablast" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-primary rounded-2xl p-6 shadow-xl max-w-xs hidden md:block">
                <p className="text-white font-medium text-lg">
                  "Mais de 2 anos de experiência em soluções de jateamento para o setor industrial"
                </p>
              </div>
              <div className="absolute -top-8 -left-8 h-24 w-24 bg-primary rounded-full z-[1]"></div>
            </div>
          </div>
          
          {/* Content Side */}
          <div 
            ref={contentRef} 
            className="order-1 lg:order-2 opacity-0"
            style={{ animationDelay: '0.4s' }}
          >
            <span className="inline-block px-3 py-1 mb-4 text-sm bg-blue-50 text-primary font-medium rounded-full">
              Sobre a Aquablast
            </span>
            <h2 className="heading-lg mb-6 text-gray-900">
              Soluções Eficientes para o Mercado
            </h2>
            <p className="body-md text-gray-600 mb-6">
              Onde um acabamento fino é necessário em alumínio, ligas, aço e a maioria dos outros metais, o jateamento com água é a resposta perfeita para trazer peças e componentes de volta a uma "condição de novo". O processo é ideal para uma ampla variedade de componentes de bicicletas e carros - carcaças de motor e caixa de câmbio, cabeçotes de cilindro, blocos, carburadores, cárteres, cubos de rodas de motocicleta, plásticos, borracha, cilindros, suportes, tampas laterais, componentes aeronáuticos e outros.
            </p>
            
            <p className="body-md text-gray-600 mb-8">
              O processo de jateamento com água/vapor é adequado para alumínio, bronze, magnésio, titânio, latão, cobre, etc. Ele limpa suavemente a superfície sem danificar as faces das juntas, etc., produz um acabamento acetinado que pode ser manuseado sem deixar marcas de dedos e atingindo suavemente a superfície, o que pode ajudar a reduzir a porosidade em peças fundidas, sendo muito fácil de manter limpo.
            </p>
            
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Nossos Diferenciais</h3>
            <ul className="space-y-3 mb-8">
              {differentials.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="mt-1 mr-3 flex-shrink-0 p-1 bg-primary/10 rounded-full">
                    <Check size={16} className="text-primary" />
                  </span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mission, Vision, Values Section */}
        <div className="mt-20 mb-12">
          <h2 className="heading-lg text-[#1E3A8A] text-center mb-16">Missão, Visão e Valores</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission Card */}
            <div className="bg-[#F3F4F6] p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-[#1E3A8A] rounded-full flex items-center justify-center">
                  <Target size={32} className="text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1E3A8A] text-center mb-4">Nossa Missão</h3>
              <p className="text-[#4B5563] text-center">
                Oferecer soluções de hidrojateamento de alta qualidade, com atendimento personalizado e 
                resultados superiores, transformando o mercado de limpeza industrial com técnicas eficientes 
                e ecologicamente responsáveis.
              </p>
            </div>
            
            {/* Vision Card */}
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-[#F3F4F6]">
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-[#1E3A8A] rounded-full flex items-center justify-center">
                  <Eye size={32} className="text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1E3A8A] text-center mb-4">Nossa Visão</h3>
              <p className="text-[#4B5563] text-center">
                Ser reconhecida como líder no mercado de hidrojateamento no Brasil, estabelecendo 
                novos padrões de excelência, inovação e sustentabilidade, e tornando-se referência 
                para clientes, fornecedores e concorrentes.
              </p>
            </div>
            
            {/* Values Card */}
            <div className="bg-[#F3F4F6] p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-[#1E3A8A] rounded-full flex items-center justify-center">
                  <Heart size={32} className="text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1E3A8A] text-center mb-4">Nossos Valores</h3>
              <ul className="text-[#4B5563] space-y-2">
                <li className="flex items-start">
                  <span className="text-[#EF4444] mr-2">•</span>
                  <span>Excelência em todos os processos e resultados</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#EF4444] mr-2">•</span>
                  <span>Compromisso com a satisfação do cliente</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#EF4444] mr-2">•</span>
                  <span>Responsabilidade ambiental e práticas sustentáveis</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#EF4444] mr-2">•</span>
                  <span>Inovação constante em produtos e serviços</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#EF4444] mr-2">•</span>
                  <span>Ética e transparência em todas as relações</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Company Story */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading-md text-[#1E3A8A] mb-6">Nossa História</h2>
            <p className="body-md text-[#4B5563] mb-4">
              Fundada com o propósito de revolucionar o mercado de limpeza industrial, a Aquablast 
              nasceu da paixão por entregar resultados superiores e sustentáveis. Nossa jornada começou 
              com uma visão clara: oferecer soluções de hidrojateamento que superassem as expectativas dos clientes.
            </p>
            <p className="body-md text-[#4B5563] mb-4">
              Ao longo dos anos, investimos em tecnologia, capacitação da equipe e otimização de processos 
              para garantir que cada projeto seja executado com excelência. Hoje, somos reconhecidos pela 
              qualidade de nossos serviços e pelo compromisso com a satisfação do cliente.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center mt-4 text-[#1E3A8A] font-medium hover:text-[#EF4444] transition-colors"
            >
              Entre em contato conosco
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 ml-2" 
                viewBox="0 0 20 20" 
                fill="currentColor"
              >
                <path 
                  fillRule="evenodd" 
                  d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" 
                  clipRule="evenodd" 
                />
              </svg>
            </a>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img 
              src="/gallery/_DSC0155.jpg" 
              alt="Aquablast History" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

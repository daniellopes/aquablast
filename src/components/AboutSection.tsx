
import { useRef, useEffect } from 'react';
import { Check } from 'lucide-react';

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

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

    return () => observer.disconnect();
  }, []);

  const differentials = [
    "Tecnologia de ponta com sistemas automatizados",
    "Equipamentos personalizados para necessidades específicas",
    "Suporte técnico especializado e manutenção preventiva",
    "Máquinas com alta eficiência energética",
    "Sistemas avançados de filtragem e recuperação de abrasivos"
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 bg-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div 
            ref={imageRef} 
            className="order-2 lg:order-1 opacity-0"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1626813566183-77bd90a586a2?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="Fábrica Aquablast" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-primary rounded-2xl p-6 shadow-xl max-w-xs hidden md:block">
                <p className="text-white font-medium text-lg">
                  "Mais de 15 anos de experiência em soluções de jateamento para o setor automotivo"
                </p>
              </div>
              <div className="absolute -top-8 -left-8 h-24 w-24 bg-accent rounded-full z-[-1]"></div>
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
              Liderando Inovações em Equipamentos de Jateamento
            </h2>
            <p className="body-md text-gray-600 mb-8">
              A Aquablast é uma empresa especializada no desenvolvimento, fabricação e manutenção de máquinas de jateamento para o setor automotivo. Com uma trajetória de excelência e inovação, nossos equipamentos são reconhecidos por sua qualidade, eficiência e precisão.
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
            
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-6">
              <h4 className="text-gray-900 font-semibold mb-2">Nossa Missão</h4>
              <p className="text-gray-700">
                Fornecer soluções inovadoras e de alta qualidade para o tratamento de superfícies, contribuindo para a eficiência e produtividade de nossos clientes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

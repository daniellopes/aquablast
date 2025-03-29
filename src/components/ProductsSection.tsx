import { useRef, useEffect } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { cn } from "@/lib/utils";

const ProductsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const productRefs = useRef<(HTMLDivElement | null)[]>([]);
  const infoRef = useRef<HTMLDivElement>(null);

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

    if (infoRef.current) {
      observer.observe(infoRef.current);
    }

    productRefs.current.forEach((product) => {
      if (product) observer.observe(product);
    });

    return () => observer.disconnect();
  }, []);

  const products = [
    {
      id: 1,
      name: "Jateadora Automática AQ-5000",
      description: "Sistema automático de jateamento para peças industriais com tecnologia avançada de precisão e controle digital.",
      image: "JateadoraAutomática.jpg",
      features: ["Ciclo automático", "Painel digital", "Cabine pressurizada", "Baixo consumo"]
    },
    {
      id: 2,
      name: "Cabine de Jateamento AQ-3000",
      description: "Cabine de jateamento com sistema de filtragem e recuperação de abrasivos, ideal para oficinas e pequinas indústrias.",
      image: "CabinedeJateamento.jpg",
      features: ["Iluminação LED interna", "Sistema de filtragem", "Recuperação de abrasivos", "Luvas de alta durabilidade"]
    },
    {
      id: 3,
      name: "Sistema Portátil AQ-1000",
      description: "Equipamento compacto e portátil para jateamento em qualquer localidade, com alta eficiência e facilidade de transporte.",
      image: "SistemaPortátil.png",
      features: ["Compacto e leve", "Fácil transporte", "Controle de pressão", "Múltiplos bicos"]
    }
  ];

  const productBenefits = [
    "Limpeza eficiente de peças com sujeiras encrustadas ou resíduos",
    "Preservação da integridade e acabamento das peças",
    "Resultados rápidos, eficazes e sustentáveis",
    "Processo úmido que reduz a poeira e resíduos no ambiente",
    "Solução completa com equipamentos de alta qualidade"
  ];

  const idealFor = [
    "Peças industriais",
    "Componentes automotivos",
    "Equipamentos pesados",
    "Superfícies delicadas"
  ];

  return (
    <section id="products" ref={sectionRef} className="py-24 px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-3 py-1 mb-4 text-sm bg-blue-50 text-primary font-medium rounded-full">
            Produtos
          </span>
          <h2 className="heading-lg mb-6 text-gray-900">
            Soluções de Jateamento de Alta Performance
          </h2>
          <p className="body-md text-gray-600 max-w-2xl mx-auto">
            Nossas máquinas são projetadas para oferecer máxima eficiência, precisão e durabilidade, atendendo às necessidades específicas de diversos setores industriais.
          </p>
        </div>

        {/* What the Product Offers Section */}
        <div 
          ref={infoRef}
          className="bg-white rounded-2xl shadow-lg p-8 mb-16 opacity-0"
          style={{ animationDelay: '0.2s' }}
        >
          <h3 className="text-2xl font-semibold mb-6 text-gray-900">O que o Produto Oferece</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-gray-700 mb-6">
                O Jateamento Úmido Aquablast é a solução ideal para remover sujeiras incrustadas,
                resíduos difíceis e outras impurezas de peças e superfícies, sem danificar a integridade
                ou acabamento. Nossos processos são eficazes e sustentáveis, garantindo uma
                limpeza profunda, ecológica e segura para diversos tipos de materiais.
              </p>
              
              <ul className="space-y-3 mb-6">
                {productBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mt-1 mr-3 flex-shrink-0 p-1 bg-primary/10 rounded-full">
                      <Check size={16} className="text-primary" />
                    </span>
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
              
              <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                <h4 className="font-semibold text-gray-900 mb-3">Ideal para:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {idealFor.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <span className="text-primary mr-2">•</span>
                      <span className="text-gray-800">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-md">
              <img 
                src="blastcabinet.png" 
                alt="Jateamento Úmido Aquablast em ação" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => (productRefs.current[index] = el)}
              className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:translate-y-[-5px] opacity-0"
              style={{ animationDelay: `${0.2 * (index + 1)}s` }}
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                
                <div className="mb-5">
                  <ul className="space-y-2">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-700">
                        <span className="mr-2 text-primary">•</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <a
                  href="#contact"
                  className={cn(
                    "inline-flex items-center text-primary font-medium",
                    "transition-all duration-200",
                    "hover:text-primary/80"
                  )}
                >
                  Saiba mais <ArrowRight size={16} className="ml-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;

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
      name: "Hidrojateadora AB-900",
      description: "Equipamento de hidrojateamento ajustável para diversos tipos de limpeza, com controle de pressão e adaptação para diferentes abrasivos.",
      image: "/gallery/cabin.jpg",
      features: ["Controle de pressão", "Ajuste de abrasivos", "Cabine durável", "Baixo consumo"]
    },
    {
      id: 2,
      name: "Cabine de Hidrojateamento AB-900",
      description: "Cabine de hidrojateamento com sistema de decantação e recuperação de abrasivos, ideal para oficinas e pequenas indústrias.",
      image: "/gallery/jato.jpg",
      features: ["Iluminação LED interna", "Sistema de decantação", "Recuperação de abrasivos", "Luvas de alta durabilidade"]
    },
    // {
    //   id: 3,
    //   name: "Sistema Portátil AB-900",
    //   description: "Equipamento compacto para hidrojateamento com alta eficiência e facilidade de transporte, adaptável a diferentes ambientes de trabalho.",
    //   image: "/gallery/portatil.jpg",
    //   features: ["Compacto e leve", "Fácil transporte", "Controle de pressão", "Múltiplos bicos"]
    // }
  ];

  const productBenefits = [
    "Limpeza eficiente de peças com sujeiras encrustadas, resíduos e oleosidade",
    "Preservação da integridade e acabamento das peças",
    "Resultados rápidos, eficazes e sustentáveis",
    // "Processo úmido que reduz a poeira e resíduos no ambiente",
    "Solução completa com equipamentos de qualidade"
  ];

  const idealFor = [
    "Peças industriais",
    "Componentes automotivos",
    // "Equipamentos pesados",
    "Superfícies delicadas"
  ];

  return (
    <section id="products" ref={sectionRef} className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
          <span className="inline-block px-3 py-1 mb-3 sm:mb-4 text-xs sm:text-sm bg-blue-50 text-primary font-medium rounded-full">
            Produtos
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-gray-900 font-display tracking-tight leading-tight">
            Soluções de Hidrojateamento de Alta Performance
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Nossas máquinas são projetadas para oferecer eficiência, precisão e durabilidade, atendendo às necessidades específicas de diversos setores industriais.
          </p>
        </div>

        {/* What the Product Offers Section */}
        <div 
          ref={infoRef}
          className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-5 sm:p-8 mb-10 sm:mb-16 opacity-0"
          style={{ animationDelay: '0.2s' }}
        >
          <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-gray-900">O que o Produto Oferece</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-center">
            <div>
              <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 leading-relaxed">
                O Hidrojateamento Aquablast é a solução ideal para remover sujeiras incrustadas,
                resíduos difíceis, oleosidade e outras impurezas de peças e superfícies, sem danificar a integridade
                ou acabamento. Nossos processos são eficazes e sustentáveis, garantindo uma
                limpeza profunda, ecológica e segura para diversos tipos de materiais.
              </p>
              
              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                {productBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mt-1 mr-2 sm:mr-3 flex-shrink-0 p-1 bg-primary/10 rounded-full">
                      <Check size={14} className="sm:w-4 sm:h-4 text-primary" />
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
              
              <div className="bg-primary/5 p-3 sm:p-4 rounded-lg border border-primary/10">
                <h4 className="font-semibold text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">Ideal para:</h4>
                <div className="grid grid-cols-2 gap-1 sm:gap-2">
                  {idealFor.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <span className="text-primary mr-1 sm:mr-2">•</span>
                      <span className="text-xs sm:text-sm text-gray-800">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-md mt-4 md:mt-0">
              <img 
                src="/gallery/cabin2.jpg" 
                alt="Hidrojateamento Aquablast em ação" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-around gap-6 flex-col md:flex-row">
          {products.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => (productRefs.current[index] = el)}
              className="bg-white rounded-xl sm:rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:translate-y-[-5px] opacity-0"
              style={{ animationDelay: `${0.2 * (index + 1)}s` }}
            >
              <div className="h-36 sm:h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-gray-900">{product.name}</h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 leading-relaxed">{product.description}</p>
                
                <div className="mb-4 sm:mb-5">
                  <ul className="space-y-1 sm:space-y-2">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-xs sm:text-sm text-gray-700">
                        <span className="mr-1 sm:mr-2 text-primary">•</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <a
                  href="#contact"
                  className={cn(
                    "inline-flex items-center text-primary font-medium text-sm sm:text-base",
                    "transition-all duration-200",
                    "hover:text-primary/80"
                  )}
                >
                  Saiba mais <ArrowRight size={14} className="ml-1 sm:w-4 sm:h-4" />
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


import { useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from "@/lib/utils";

const ProductsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const productRefs = useRef<(HTMLDivElement | null)[]>([]);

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

    productRefs.current.forEach((product) => {
      if (product) observer.observe(product);
    });

    return () => observer.disconnect();
  }, []);

  const products = [
    {
      id: 1,
      name: "Jateadora Automática AQ-5000",
      description: "Sistema automático de jateamento para peças automotivas com tecnologia avançada de precisão e controle digital.",
      image: "https://i.ytimg.com/vi/kn6I5vP-8OI/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD_dRm-VTQXzHBBQISXkJ2zZJR6vg",
      features: ["Ciclo automático", "Painel digital", "Cabine pressurizada", "Baixo consumo"]
    },
    {
      id: 2,
      name: "Cabine de Jateamento AQ-3000",
      description: "Cabine de jateamento com sistema de filtragem e recuperação de abrasivos, ideal para oficinas e pequinas indústrias.",
      image: "https://www.manutencaoesuprimentos.com.br/wp-content/uploads/2018/05/pistola-para-jateamento-jato-de-areia-14407-MLB3962748979_032013-F-1.jpg",
      features: ["Iluminação LED interna", "Sistema de filtragem", "Recuperação de abrasivos", "Luvas de alta durabilidade"]
    },
    {
      id: 3,
      name: "Sistema Portátil AQ-1000",
      description: "Equipamento compacto e portátil para jateamento em qualquer localidade, com alta eficiência e facilidade de transporte.",
      image: "https://ae01.alicdn.com/kf/He6a0e15b20ee4ff4bd004704c648cff5n.jpg",
      features: ["Compacto e leve", "Fácil transporte", "Controle de pressão", "Múltiplos bicos"]
    }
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
            Nossas máquinas são projetadas para oferecer máxima eficiência, precisão e durabilidade, atendendo às necessidades específicas da indústria automotiva.
          </p>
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


import { ArrowRight } from 'lucide-react';
import { cn } from "@/lib/utils";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-6 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1640595637454-067c7d60de23?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")', 
          backgroundPosition: 'center 30%'
        }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
      </div>

      {/* Content Container */}
      <div className="container mx-auto z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block px-3 py-1 mb-6 rounded-full bg-white/10 backdrop-blur-md border border-white/20 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <span className="text-white/90 font-medium text-sm">
              Tecnologia de ponta para peças automotivas
            </span>
          </div>
          
          <h1 className="heading-xl text-white mb-6 opacity-0 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            Máquinas de Jateamento de Precisão
          </h1>
          
          <p className="body-lg text-white/80 mb-10 max-w-2xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            Elevando o padrão de qualidade na limpeza e tratamento de superfícies para o setor automotivo com tecnologia avançada e resultados impecáveis.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.7s' }}>
            <a 
              href="#products" 
              className={cn(
                "inline-flex items-center justify-center gap-2",
                "px-6 py-3 rounded-full",
                "bg-primary text-white font-medium",
                "transition-all duration-300 ease-in-out",
                "hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20",
                "active:scale-[0.98]"
              )}
            >
              Conheça nossos produtos
              <ArrowRight size={18} className="ml-1" />
            </a>
            <a 
              href="#contact" 
              className={cn(
                "inline-flex items-center justify-center gap-2",
                "px-6 py-3 rounded-full",
                "bg-white/10 backdrop-blur-md text-white font-medium",
                "border border-white/20",
                "transition-all duration-300 ease-in-out",
                "hover:bg-white/20 hover:shadow-lg hover:shadow-black/5",
                "active:scale-[0.98]"
              )}
            >
              Solicite um orçamento
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-70">
        <div className="w-8 h-12 rounded-full border-2 border-white/50 flex justify-center items-start p-1">
          <div className="w-1 h-3 bg-white/80 rounded-full animate-[slide-down_1.5s_infinite]"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

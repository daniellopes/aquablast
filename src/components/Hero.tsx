import { ArrowRight } from 'lucide-react';
import { cn } from "@/lib/utils";

const Hero = () => {
  return (
    <section id='hero' className="relative min-h-screen flex items-center justify-center py-20 px-6 overflow-hidden">
      {/* Light gray background (#F3F4F6) as specified */}
      <div className="absolute inset-0 bg-[#F3F4F6]"></div>
      
      {/* Content Container */}
      <div className="container mx-auto z-10 pt-24">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* Large Prominent Logo */}
          <div className="mb-10 opacity-0 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="logo-container h-48 flex items-center justify-center">
              <div className="max-w-[380px] mx-auto">
                <img 
                  src="/aquablast-logo.svg" 
                  alt="Aquablast Logo" 
                  className="h-40 md:h-44 max-h-full w-auto"
                  style={{ objectFit: 'contain', padding: '10px 20px' }}
                />
              </div>
            </div>
          </div>
          
          <h1 className="heading-xl text-[#1E3A8A] mb-6 opacity-0 animate-fade-in font-display tracking-tight" style={{ animationDelay: '0.3s' }}>
            Aquablast – Soluções de Jateamento Úmido para Peças Impecáveis
          </h1>
          
          <p className="body-lg text-[#4B5563] mb-10 max-w-3xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            Oferecemos um serviço de Jateamento Úmido para Peças Encrustadas ou Sujas,
            ideal para uma ampla gama de aplicações industriais. Confie na Aquablast para um
            resultado impecável, rápido e eficaz!
          </p>
          
          {/* Prominent WhatsApp CTA Button */}
          <div className="opacity-0 animate-fade-in" style={{ animationDelay: '0.7s' }}>
            <a 
              href="https://wa.me/5521991239221" 
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center justify-center gap-2",
                "px-8 py-4 rounded-md",
                "bg-[#EF4444] text-white font-medium text-lg",
                "transition-all duration-300 ease-in-out",
                "hover:bg-[#EF4444]/90 hover:shadow-lg",
                "active:scale-[0.98]"
              )}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="mr-2">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Fale comigo agora no WhatsApp
            </a>
          </div>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 opacity-0 animate-fade-in" style={{ animationDelay: '0.9s' }}>
            <a 
              href="#products" 
              className={cn(
                "inline-flex items-center justify-center gap-2",
                "px-6 py-3 rounded-md",
                "bg-[#1E3A8A] text-white font-medium",
                "transition-all duration-300 ease-in-out",
                "hover:bg-[#1E3A8A]/90 hover:shadow-lg",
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
                "px-6 py-3 rounded-md",
                "bg-[#EF4444] text-white font-medium",
                "transition-all duration-300 ease-in-out",
                "hover:bg-[#1E3A8A] hover:shadow-lg",
                "active:scale-[0.98]"
              )}
            >
              Entre em contato
            </a>
          </div>
        </div>
        
        {/* Image Carousel Section */}
        <div className="mt-16 opacity-0 animate-fade-in" style={{ animationDelay: '1.1s' }}>
          <div className="max-w-5xl mx-auto">
            <Carousel />
          </div>
        </div>
      </div>
    </section>
  );
};

// Carousel Component
const Carousel = () => {
  return (
    <div className="relative overflow-hidden rounded-xl shadow-md bg-white">
      <h3 className="text-xl font-semibold py-4 text-center text-[#1E3A8A]">Conheça nossas máquinas e soluções</h3>
      
      <div className="relative">
        {/* Navigation dots */}
        <div className="absolute bottom-4 left-0 right-0 z-10 flex justify-center gap-2">
          <button className="w-3 h-3 rounded-full bg-[#1E3A8A]" aria-label="Slide 1"></button>
          <button className="w-3 h-3 rounded-full bg-gray-300 hover:bg-[#EF4444]" aria-label="Slide 2"></button>
          <button className="w-3 h-3 rounded-full bg-gray-300 hover:bg-[#EF4444]" aria-label="Slide 3"></button>
          <button className="w-3 h-3 rounded-full bg-gray-300 hover:bg-[#EF4444]" aria-label="Slide 4"></button>
          <button className="w-3 h-3 rounded-full bg-gray-300 hover:bg-[#EF4444]" aria-label="Slide 5"></button>
        </div>
        
        {/* Arrows */}
        <button className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md" aria-label="Previous slide">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="#1E3A8A" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md" aria-label="Next slide">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="#1E3A8A" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
        
        {/* Current slide - only showing the first slide as an example */}
        <div className="relative h-[400px] bg-gradient-to-r from-gray-900/40 to-gray-900/40">
          <img 
            src="blastcabinet.png" 
            alt="Jateamento Úmido Eficiente" 
            className="w-full h-full object-cover absolute inset-0 z-0"
          />
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center p-6">
            <h4 className="text-2xl md:text-3xl font-bold text-white mb-2">Limpeza Profunda com Jateamento Úmido</h4>
            <p className="text-white text-lg mb-6 max-w-xl">Elimine sujeiras incrustadas e resíduos com a nossa solução eficiente e ecológica.</p>
            <a 
              href="#services" 
              className="px-6 py-3 bg-[#EF4444] text-white rounded-md hover:bg-[#EF4444]/90 transition-colors"
            >
              Saiba mais
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

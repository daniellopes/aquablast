import { ArrowRight } from 'lucide-react';
import { cn } from "@/lib/utils";
import Index from '@/pages/Index';
import { useEffect, useState } from 'react';

const Hero = () => {
  return (
    <section id='hero' className="relative min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 overflow-hidden">
      {/* Light gray background (#F3F4F6) as specified */}
      <div className="absolute inset-0 bg-[#F3F4F6]"></div>
      
      {/* Content Container */}
      <div className="container pr-0 pl-0 sm:pr-8 sm:pl-8 mx-auto z-10 pt-16  ">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* Large Prominent Logo */}
          <div className="mb-6 sm:mb-10 opacity-0 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="logo-container h-32 sm:h-48 flex items-center justify-center">
              <div className="max-w-[280px] sm:max-w-[450px] mx-auto">
                <img 
                  src="/aquablast-logo.png" 
                  alt="Aquablast Logo" 
                  className="h-28 sm:h-40 md:h-44 max-h-full w-auto"
                />
              </div>
            </div>
          </div>
          
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#1E3A8A] mb-4 sm:mb-6 opacity-0 animate-fade-in font-display tracking-tight leading-tight" style={{ animationDelay: '0.3s' }}>
            Aquablast – Soluções de Hidrojateamento para Peças Perfeitas
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-[#4B5563] mb-6 sm:mb-10 max-w-3xl mx-auto opacity-0 animate-fade-in leading-relaxed" style={{ animationDelay: '0.5s' }}>
            Oferecemos produtos de Hidrojateamento para Peças Encrustadas, Sujas ou Oleosas,
            ideal para uma ampla gama de aplicações industriais. Confie na Aquablast para um
            resultado perfeito, rápido e eficaz!
          </p>
          
          {/* Prominent WhatsApp CTA Button */}
          <div className="opacity-0 animate-fade-in w-full max-w-xs sm:max-w-none" style={{ animationDelay: '0.7s' }}>
            <a 
              href="https://wa.me/5521991239221" 
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center justify-center gap-2 w-full sm:w-auto",
                "px-6 sm:px-8 py-3 sm:py-4 rounded-md",
                "bg-[#EF4444] text-white font-medium text-base sm:text-lg",
                "transition-all duration-300 ease-in-out",
                "hover:bg-[#EF4444]/90 hover:shadow-lg",
                "active:scale-[0.98]"
              )}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-2 sm:w-6 sm:h-6">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Fale comigo agora no WhatsApp
            </a>
          </div>
          
          <div className="mt-6 sm:mt-10 w-full flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 opacity-0 animate-fade-in" style={{ animationDelay: '0.9s' }}>
            <a 
              href="#products" 
              className={cn(
                "inline-flex items-center justify-center gap-2 w-full sm:w-auto",
                "px-4 sm:px-6 py-3 rounded-md",
                "bg-[#1E3A8A] text-white font-medium text-sm sm:text-base",
                "transition-all duration-300 ease-in-out",
                "hover:bg-[#1E3A8A]/90 hover:shadow-lg",
                "active:scale-[0.98]"
              )}
            >
              Conheça nossos produtos
              <ArrowRight size={16} className="ml-1" />
            </a>
            <a 
              href="#contact" 
              className={cn(
                "inline-flex items-center justify-center gap-2 w-full sm:w-auto",
                "px-4 sm:px-6 py-3 rounded-md",
                "bg-[#EF4444] text-white font-medium text-sm sm:text-base",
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
        <div className="mt-10 sm:mt-16 opacity-0 animate-fade-in" style={{ animationDelay: '1.1s' }}>
          <div className="max-w-5xl mx-auto">
            <Carousel />
          </div>
        </div>
      </div>
    </section>
  );
};

const Carousel = () => {
  const images = [
    "public/carrossel/_DSC0151.jpg",
    "public/carrossel/_DSC0151.JPG",
    "public/carrossel/_DSC0155.jpg",
    "public/carrossel/_DSC0156.jpg",
    "public/carrossel/_DSC0160.jpg",
    "public/carrossel/_DSC0161.jpg",
    "public/carrossel/_DSC0162.jpg",
    "public/carrossel/_DSC0164.jpg",
    "public/carrossel/_DSC0165.jpg",
    "public/carrossel/_DSC0168.jpg",
    "public/carrossel/_DSC0169.jpg",
    "public/carrossel/_DSC0190.jpg",
    "public/carrossel/_DSC0196.jpg",
    "public/carrossel/_DSC0197.jpg",
    "public/carrossel/_DSC0208.jpg",
  ];

  const imagesMobile = [
    "public/carrossel-mobile/_DSC0169.jpg",
    "public/carrossel-mobile/_DSC0177.jpg",
    "public/carrossel-mobile/_DSC0185.jpg",
    "public/carrossel-mobile/_DSC0186.jpg",
    "public/carrossel-mobile/_DSC0190.jpg",
    "public/carrossel-mobile/_DSC0216.jpg",
    "public/carrossel-mobile/_DSC0219.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showIndicators, setShowIndicators] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 650);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % (isMobile ? imagesMobile.length : images.length));
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + (isMobile ? imagesMobile.length : images.length)) % (isMobile ? imagesMobile.length : images.length));
  };

  // Efeito para avançar automaticamente
  useEffect(() => {
    const interval = setInterval(nextSlide, 3000); // Muda a imagem a cada 3 segundos
    return () => clearInterval(interval); // Limpa o intervalo ao desmontar
  }, [isMobile]);

  // Efeito para verificar a largura da tela
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 650);
      setShowIndicators(window.innerWidth >= 650);
    };

    handleResize(); // Verifica a largura inicial
    window.addEventListener('resize', handleResize); // Adiciona o listener

    return () => window.removeEventListener('resize', handleResize); // Limpa o listener ao desmontar
  }, []);

  const currentImages = isMobile ? imagesMobile : images;

  return (
    <div className="carousel-container bg-white">
      <h3 className="text-center text-[#1E3A8A] text-lg sm:text-xl font-semibold py-2 sm:py-3 md:py-4 bg-white">Conheça nossas máquinas e soluções</h3>
      
      <div
        className="carousel-slide relative h-[750px] sm:h-[280px] md:h-[400px] bg-cover bg-center"
        style={{ backgroundImage: `url(${currentImages[currentIndex]})` }}
      >
        <div className="carousel-overlay"></div>
        
        {/* Botões de navegação */}
        <button 
          className="carousel-nav-button left-1 sm:left-3" 
          aria-label="Previous slide"
          onClick={prevSlide}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="#1E3A8A" className="w-5 h-5 sm:w-6 sm:h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button 
          className="carousel-nav-button right-1 sm:right-3" 
          aria-label="Next slide"
          onClick={nextSlide}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="#1E3A8A" className="w-5 h-5 sm:w-6 sm:h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      {/* Indicadores de navegação */}
      {showIndicators && (
        <div className="carousel-dots absolute bottom-2.5 sm:bottom-4 left-0 right-0 z-20 flex justify-center gap-2 sm:gap-3">
          {images.map((_, index) => (
            <button 
              key={index} 
              className={`carousel-nav-dot ${currentIndex === index ? 'bg-[#EF4444]' : 'bg-white/70 hover:bg-[#EF4444]/70'}`} 
              aria-label={`Slide ${index + 1}`} 
              onClick={() => setCurrentIndex(index)}
            ></button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Hero;

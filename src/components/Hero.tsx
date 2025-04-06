import { ArrowRight } from 'lucide-react';
import { cn } from "@/lib/utils";
import { useEffect, useState, useRef, memo } from 'react';

const Hero = () => {
  // Add state to track when initial content is visible
  const [contentVisible, setContentVisible] = useState(false);
  
  // Mark First Paint metrics when component mounts
  useEffect(() => {
    // Mark content visible as soon as possible
    setContentVisible(true);
    
    // Report performance metric for first content paint
    if ('performance' in window && 'mark' in performance) {
      performance.mark('first-content-visible');
    }
    
    // Mark a visual completeness metric
    if (document.visibilityState === 'visible') {
      const markVisuallyComplete = () => {
        if ('performance' in window && 'mark' in performance) {
          performance.mark('visually-complete');
        }
      };
      
      // Mark when the first animation completes
      setTimeout(markVisuallyComplete, 1000);
    }
  }, []);

  return (
    <section id='hero' className="relative min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 overflow-hidden">
      {/* Light gray background (#F3F4F6) as specified */}
      <div className="absolute inset-0 bg-[#F3F4F6]"></div>
      
      {/* Content Container */}
      <div className="container pr-0 pl-0 sm:pr-8 sm:pl-8 mx-auto z-10 pt-16">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* Large Prominent Logo - FCP and LCP Element - Remove animation delay for first content */}
          <div className="mb-6 sm:mb-10 animate-fade-in" style={{ animationDuration: '0.5s' }}>
            <div className="logo-container h-32 sm:h-48 flex items-center justify-center">
              <div className="max-w-[280px] sm:max-w-[450px] mx-auto">
                <img 
                  src="/aquablast-logo.png" 
                  alt="Aquablast Logo" 
                  className="h-28 sm:h-40 md:h-44 max-h-full w-auto"
                  width="280"
                  height="112"
                  fetchPriority="high"
                  decoding="async"
                  loading="eager"
                  style={{ contentVisibility: 'auto' }}
                />
              </div>
            </div>
          </div>
          
          {/* First meaningful text - Display immediately without animation delay */}
          <h1 
            className={cn(
              "text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#1E3A8A] mb-4 sm:mb-6 font-display tracking-tight leading-tight",
              contentVisible ? "opacity-100" : "opacity-0"
            )} 
            style={{ 
              transition: 'opacity 0.3s ease-in',
              willChange: 'opacity'
            }}
          >
            Aquablast – Soluções de Hidrojateamento para Peças Perfeitas
          </h1>
          
          {/* Description - Show quickly after header */}
          <p 
            className={cn(
              "text-base sm:text-lg md:text-xl text-[#4B5563] mb-6 sm:mb-10 max-w-3xl mx-auto leading-relaxed",
              contentVisible ? "opacity-100" : "opacity-0"
            )}
            style={{ 
              transition: 'opacity 0.5s ease-in',
              transitionDelay: '0.1s',
              willChange: 'opacity'
            }}
          >
            Oferecemos produtos de Hidrojateamento para Peças Encrustadas, Sujas ou Oleosas,
            ideal para uma ampla gama de aplicações industriais. Confie na Aquablast para um
            resultado perfeito, rápido e eficaz!
          </p>
          
          {/* Prominent WhatsApp CTA Button */}
          <div className="opacity-0 animate-fade-in w-full max-w-xs sm:max-w-none" style={{ animationDelay: '0.7s', willChange: 'opacity, transform' }}>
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
          
          <div className="opacity-0 animate-fade-in mt-6 sm:mt-10 w-full flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6" style={{ animationDelay: '0.9s', willChange: 'opacity, transform' }}>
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
        
        {/* Image Carousel Section - Defer loading with content-visibility */}
        <div className="mt-10 sm:mt-16 opacity-0 animate-fade-in" style={{ 
          animationDelay: '1.1s', 
          willChange: 'opacity, transform',
          contentVisibility: 'auto',
          containIntrinsicSize: '0 400px' 
        }}>
          <div className="max-w-5xl mx-auto">
            <MemoizedCarousel />
          </div>
        </div>
      </div>
    </section>
  );
};

const Carousel = () => {
  // Define the base paths and extensions for our images
  const carouselBasePath = "/carrossel/";
  const mobileBasePath = "/carrossel-mobile/";
  
  // Define image names without extensions
  const imageNames = [
    "_DSC0151",
    "_DSC0155",
    "_DSC0156",
    "_DSC0160",
    "_DSC0161",
    "_DSC0162",
    "_DSC0164",
    "_DSC0165",
    "_DSC0168",
    "_DSC0169",
    "_DSC0190",
    "_DSC0196",
    "_DSC0197",
    "_DSC0208",
  ];

  const mobileImageNames = [
    "_DSC0169",
    "_DSC0177",
    "_DSC0185",
    "_DSC0186",
    "_DSC0190",
    "_DSC0216",
    "_DSC0219",
  ];

  // Generate image paths for WebP with JPG fallback
  const getImagePaths = (basePath: string, imageName: string) => {
    return {
      webp: `${basePath}${imageName}.webp`,
      jpg: `${basePath}${imageName}.jpg`
    };
  };

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showIndicators, setShowIndicators] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 650);
  const [imagesLoaded, setImagesLoaded] = useState<{[key: string]: boolean}>({});
  const [isCarouselVisible, setIsCarouselVisible] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [imageSizes, setImageSizes] = useState<{[key: string]: {width: number, height: number}}>({});

  // Setup intersection observer to detect when carousel is visible
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '200px', // Increase this to start loading earlier
      threshold: 0.1
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsCarouselVisible(true);
          
          // Start preloading images when carousel becomes visible
          preloadFirstFewImages();
          
          // Stop observing once visible
          if (observer && carouselRef.current) {
            observer.unobserve(carouselRef.current);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    if (carouselRef.current) {
      observer.observe(carouselRef.current);
    }

    return () => {
      if (observer && carouselRef.current) {
        observer.unobserve(carouselRef.current);
      }
    };
  }, []);

  // Get the current image paths based on device type
  const getCurrentImagePaths = () => {
    const names = isMobile ? mobileImageNames : imageNames;
    const basePath = isMobile ? mobileBasePath : carouselBasePath;
    return names.map(name => getImagePaths(basePath, name));
  };

  // Function to preload the first few images
  const preloadFirstFewImages = () => {
    const currentImages = getCurrentImagePaths();
    
    // Load the current image immediately with WebP and JPG fallback
    loadImage(currentImages[currentIndex], true);
    
    // Preload the next 2 images with low priority
    const numToPreload = Math.min(3, currentImages.length);
    for (let i = 1; i < numToPreload; i++) {
      const idx = (currentIndex + i) % currentImages.length;
      loadImage(currentImages[idx], false);
    }
  };

  // Function to load an image
  const loadImage = (imagePaths: {webp: string, jpg: string}, isPriority: boolean = false) => {
    // Try to load WebP first
    const webpLoaded = imagesLoaded[imagePaths.webp] || false;
    const jpgLoaded = imagesLoaded[imagePaths.jpg] || false;
    
    if (!webpLoaded && !jpgLoaded) {
      // Try WebP first
      const imgWebp = new Image();
      imgWebp.src = imagePaths.webp;
      imgWebp.loading = isPriority ? 'eager' : 'lazy';
      imgWebp.fetchPriority = isPriority ? 'high' : 'low';
      
      imgWebp.onload = () => {
        setImagesLoaded(prev => ({...prev, [imagePaths.webp]: true}));
        setImageSizes(prev => ({
          ...prev, 
          [imagePaths.webp]: {width: imgWebp.naturalWidth, height: imgWebp.naturalHeight}
        }));
      };
      
      imgWebp.onerror = () => {
        // Fallback to JPG if WebP fails
        const imgJpg = new Image();
        imgJpg.src = imagePaths.jpg;
        imgJpg.loading = isPriority ? 'eager' : 'lazy';
        imgJpg.fetchPriority = isPriority ? 'high' : 'low';
        
        imgJpg.onload = () => {
          setImagesLoaded(prev => ({...prev, [imagePaths.jpg]: true}));
          setImageSizes(prev => ({
            ...prev, 
            [imagePaths.jpg]: {width: imgJpg.naturalWidth, height: imgJpg.naturalHeight}
          }));
        };
      };
    }
  };

  // Preload the next image when the current one changes
  useEffect(() => {
    if (!isCarouselVisible) return;
    
    const currentImages = getCurrentImagePaths();
    
    // Load the current image with high priority
    loadImage(currentImages[currentIndex], true);
    
    // Preload the next image with lower priority
    const nextIndex = (currentIndex + 1) % currentImages.length;
    loadImage(currentImages[nextIndex], false);
    
    // Also preload the one after that with even lower priority
    const nextNextIndex = (currentIndex + 2) % currentImages.length;
    setTimeout(() => {
      loadImage(currentImages[nextNextIndex], false);
    }, 500);
    
  }, [currentIndex, isMobile, isCarouselVisible]);

  const nextSlide = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setCurrentIndex((prevIndex) => (prevIndex + 1) % (isMobile ? mobileImageNames.length : imageNames.length));
  };

  const prevSlide = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setCurrentIndex((prevIndex) => (prevIndex - 1 + (isMobile ? mobileImageNames.length : imageNames.length)) % (isMobile ? mobileImageNames.length : imageNames.length));
  };

  // Effect for auto advancing the carousel
  useEffect(() => {
    if (!isCarouselVisible) return;
    
    // Only start the timer if the current image is loaded
    const currentImages = getCurrentImagePaths();
    const currentImage = currentImages[currentIndex];
    
    if (imagesLoaded[currentImage.webp] || imagesLoaded[currentImage.jpg]) {
      timerRef.current = window.setTimeout(nextSlide, 3000); // Change image every 3 seconds
    }
    
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    }; 
  }, [currentIndex, isMobile, isCarouselVisible, imagesLoaded]);

  // Effect to check screen width
  useEffect(() => {
    const handleResize = () => {
      const newIsMobile = window.innerWidth < 650;
      
      // Only update if the mobile state has changed to prevent unnecessary renders
      if (newIsMobile !== isMobile) {
        setIsMobile(newIsMobile);
        setShowIndicators(!newIsMobile);
        
        // Reset the current index to 0 when switching between mobile and desktop
        setCurrentIndex(0);
        
        // Load the appropriate image for the new screen size
        const currentImages = getCurrentImagePaths();
        loadImage(currentImages[0], true);
      }
    };

    handleResize(); // Check initial width
    window.addEventListener('resize', handleResize, { passive: true }); // Passive listener for better performance

    return () => window.removeEventListener('resize', handleResize); // Clean up listener when unmounting
  }, [isMobile]);

  const currentImages = getCurrentImagePaths();
  const currentImage = currentImages[currentIndex];
  const imageLoaded = imagesLoaded[currentImage.webp] || imagesLoaded[currentImage.jpg] || false;

  // Choose the image source based on what's loaded
  const imageSrc = imagesLoaded[currentImage.webp] ? currentImage.webp : currentImage.jpg;
  const imageDimensions = imageSizes[imageSrc] || { width: 1200, height: 800 };

  return (
    <div ref={carouselRef} className="carousel-container bg-white rounded-lg shadow-md overflow-hidden">
      <h3 className="text-center text-[#1E3A8A] text-lg sm:text-xl font-semibold py-2 sm:py-3 md:py-4 bg-white">
        Conheça nossas máquinas e soluções
      </h3>
      
      <div className="relative overflow-hidden">
        <div 
          className={`carousel-slide relative h-[280px] md:h-[400px] bg-gray-200 transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ contain: 'paint' }}
        >
          {/* Main visible image with <picture> for WebP support */}
          {imageLoaded && (
            <picture>
              <source srcSet={currentImage.webp} type="image/webp" />
              <img 
                src={currentImage.jpg} 
                alt={`Equipamento Aquablast slide ${currentIndex + 1}`}
                className="w-full h-full object-cover object-center"
                loading="eager"
                fetchPriority="high"
                width={imageDimensions.width}
                height={imageDimensions.height}
              />
            </picture>
          )}
          
          {/* Loading indicator */}
          {!imageLoaded && (
            <div className="loading-indicator absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
            </div>
          )}
          
          {/* Hidden preload container */}
          <div style={{ display: 'none' }}>
            {isCarouselVisible && currentImages.map((paths, idx) => (
              // Only preload next few images, not all of them at once
              (idx === currentIndex || idx === (currentIndex + 1) % currentImages.length || idx === (currentIndex + 2) % currentImages.length) && (
                <picture key={paths.jpg}>
                  <source srcSet={paths.webp} type="image/webp" />
                  <img 
                    src={paths.jpg} 
                    alt={`Preload ${idx + 1}`} 
                    loading="lazy" 
                    width="10" 
                    height="10"
                    onLoad={() => setImagesLoaded(prev => ({...prev, [idx === currentIndex ? paths.webp : paths.jpg]: true}))}
                  />
                </picture>
              )
            ))}
          </div>
        </div>
        
        {/* Navigation buttons */}
        <button 
          className="carousel-nav-button left-2 sm:left-4" 
          aria-label="Previous slide"
          onClick={prevSlide}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="#1E3A8A" className="w-5 h-5 sm:w-6 sm:h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button 
          className="carousel-nav-button right-2 sm:right-4" 
          aria-label="Next slide"
          onClick={nextSlide}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="#1E3A8A" className="w-5 h-5 sm:w-6 sm:h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      {/* Navigation indicators */}
      {showIndicators && (
        <div className="carousel-dots pt-3 pb-2 flex justify-center gap-2 sm:gap-3">
          {imageNames.map((_, index) => (
            <button 
              key={index} 
              className={`carousel-nav-dot ${currentIndex === index ? 'bg-[#EF4444]' : 'bg-gray-300 hover:bg-[#EF4444]/70'}`} 
              aria-label={`Go to slide ${index + 1}`}
              aria-current={currentIndex === index ? 'true' : 'false'}
              onClick={() => setCurrentIndex(index)}
            ></button>
          ))}
        </div>
      )}
    </div>
  );
};

// Memoize the carousel to prevent unnecessary re-renders
const MemoizedCarousel = memo(Carousel);

export default Hero;

import { useEffect, useCallback, lazy, Suspense, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
// Import non-critical components using lazy loading
const ProductsSection = lazy(() => import('../components/ProductsSection'));
const AboutSection = lazy(() => import('../components/AboutSection'));
const ServicesSection = lazy(() => import('../components/ServicesSection'));
const ContactSection = lazy(() => import('../components/ContactSection'));
const Footer = lazy(() => import('../components/Footer'));

// Simple loading fallback that doesn't cause layout shifts
const LoadingFallback = () => <div className="min-h-[20vh]"></div>;

const Index = () => {
  // Track sections that should be visible based on viewport
  const [visibleSections, setVisibleSections] = useState({
    about: false,
    products: false,
    services: false,
    contact: false
  });
  
  // Memoize the event handler to prevent recreating it on every render
  const handleSmoothScroll = useCallback((e: Event) => {
    e.preventDefault();
    
    const target = e.currentTarget as HTMLAnchorElement;
    const targetId = target.getAttribute('href');
    if (!targetId) return;
    
    document.querySelector(targetId)?.scrollIntoView({
      behavior: 'smooth'
    });
  }, []);

  useEffect(() => {
    // Use a single event delegation listener on the document level
    // This is more efficient than adding listeners to each anchor
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      
      if (anchor) {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        if (targetId) {
          const element = document.querySelector(targetId);
          if (element) {
            // Request animation frame for smooth performance
            requestAnimationFrame(() => {
              element.scrollIntoView({
                behavior: 'smooth'
              });
            });
          }
        }
      }
    };
    
    // Add passive listeners for better performance
    document.addEventListener('click', handleDocumentClick, { passive: false });
    
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  // Set up intersection observer to load components only when needed
  useEffect(() => {
    // Hide splash screen once first meaningful content is loaded
    const hideSplash = () => {
      const splashElement = document.getElementById('splash-screen');
      if (splashElement) {
        splashElement.style.opacity = '0';
        setTimeout(() => {
          splashElement.remove();
        }, 500);
      }
    };

    // Call this once Hero is loaded and rendered
    setTimeout(hideSplash, 500);
    
    // Set up intersection observer for lazy sections
    const observerOptions = {
      rootMargin: '200px', // Load when within 200px of viewport
      threshold: 0.1
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // When section is approaching viewport, mark it for loading
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          
          if (sectionId === 'about') {
            setVisibleSections(prev => ({ ...prev, about: true }));
          } else if (sectionId === 'products') {
            setVisibleSections(prev => ({ ...prev, products: true }));
          } else if (sectionId === 'services') {
            setVisibleSections(prev => ({ ...prev, services: true }));
          } else if (sectionId === 'contact') {
            setVisibleSections(prev => ({ ...prev, contact: true }));
          }
          
          // Stop observing this section
          sectionObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    // Add section placeholders to be observed
    const sectionPlaceholders = document.querySelectorAll('.section-placeholder');
    sectionPlaceholders.forEach(section => {
      sectionObserver.observe(section);
    });
    
    return () => {
      sectionObserver.disconnect();
    };
  }, []);

  // Prefetch the below-the-fold sections after LCP
  useEffect(() => {
    // Function to check if LCP has occurred
    const lcpComplete = () => {
      // Report to analytics if needed
      if ('performance' in window && 'mark' in performance) {
        performance.mark('lcp-complete');
      }
      
      // Schedule prefetching of other sections
      const prefetchSections = () => {
        // Create hidden links to prefetch the JS chunks
        const prefetchLink = (href: string) => {
          const link = document.createElement('link');
          link.rel = 'prefetch';
          link.href = href;
          link.as = 'script';
          document.head.appendChild(link);
        };
        
        // Prefetch non-LCP components in the correct order
        if (import.meta.env.PROD) {
          // Find script tags in the document that match our chunk names
          const findAndPrefetchScript = (chunkNamePattern: string) => {
            // Look for script tags in the document
            const scripts = document.querySelectorAll('script[src]');
            for (const script of Array.from(scripts)) {
              const src = script.getAttribute('src');
              if (src && src.includes(chunkNamePattern)) {
                prefetchLink(src);
                break;
              }
            }
          };
          
          // Prefetch in the correct dependency order
          findAndPrefetchScript('react');
          findAndPrefetchScript('react-primitives');
          findAndPrefetchScript('radix-ui');
          findAndPrefetchScript('ui-libs');
          findAndPrefetchScript('components');
        }
      };
      
      // Use requestIdleCallback or setTimeout as fallback
      if ('requestIdleCallback' in window) {
        (window as Window & typeof globalThis & { requestIdleCallback: (callback: () => void, options?: { timeout: number }) => void })
          .requestIdleCallback(prefetchSections, { timeout: 2000 });
      } else {
        setTimeout(prefetchSections, 2000);
      }
    };
    
    // Listen for LCP event or fallback to load event
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          if (entries.length > 0) {
            lcpComplete();
            observer.disconnect();
          }
        });
        observer.observe({ type: 'largest-contentful-paint', buffered: true });
      } catch (e) {
        // Fallback if PerformanceObserver fails
        (window as Window).addEventListener('load', lcpComplete);
      }
    } else {
      // Fallback for older browsers
      (window as Window).addEventListener('load', lcpComplete);
    }
    
    // Cleanup event listener
    return () => {
      // Type assertion to avoid TS error
      (window as Window).removeEventListener('load', lcpComplete);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      {/* Critical path components - render immediately for first content */}
      <Navbar />
      <main>
        <Hero />
        
        {/* Section placeholders for intersection observer */}
        <div id="about" className="section-placeholder"></div>
        {/* Load About section only when needed or when explicitly triggered */}
        {visibleSections.about && (
          <Suspense fallback={<LoadingFallback />}>
            <AboutSection />
          </Suspense>
        )}
        
        <div id="products" className="section-placeholder"></div>
        {visibleSections.products && (
          <Suspense fallback={<LoadingFallback />}>
            <ProductsSection />
          </Suspense>
        )}
        
        <div id="services" className="section-placeholder"></div>
        {visibleSections.services && (
          <Suspense fallback={<LoadingFallback />}>
            <ServicesSection />
          </Suspense>
        )}
        
        <div id="contact" className="section-placeholder"></div>
        {visibleSections.contact && (
          <Suspense fallback={<LoadingFallback />}>
            <ContactSection />
          </Suspense>
        )}
      </main>
      
      <Suspense fallback={<LoadingFallback />}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;

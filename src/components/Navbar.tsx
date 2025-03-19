
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuItems = [
    { label: 'Home', href: '#hero' },
    { label: 'Sobre', href: '#about' },
    { label: 'Produtos', href: '#products' },
    { label: 'Serviços', href: '#services' },
    { label: 'Contato', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12 hidden md:block ",
          scrolled ? "bg-gray-100/80 backdrop-blur-lg shadow-md" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#hero" className="flex items-center space-x-2">
            <span className={`text-2xl font-display font-bold tracking-tight ${scrolled ? "text-primary" : "text-blue-600"}`}>
              AQUABLAST
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-10">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`font-medium ${scrolled ? "text-gray-800 hover:text-blue-600" : "text-gray-200 hover:text-blue-500"} transition-colors duration-200`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12 md:hidden ",
          scrolled ? "bg-gray-100/100" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#hero" className="flex items-center space-x-2">
            <span className={`text-2xl font-display font-bold tracking-tight ${scrolled ? "text-primary" : "text-blue-600"}`}>
              AQUABLAST
            </span>
          </a>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden ${scrolled ? "text-black" : "text-gray-200"}   focus:outline-none`}
            onClick={toggleMenu}
            aria-label="Menu"
          >
            {isOpen ? <X size={24} className='text-black z-50 relative' /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "fixed inset-0 bg-white flex flex-col justify-center items-center space-y-6 md:hidden transition-all duration-300 ease-in-out z-40",
            isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
          )}
        >
          {menuItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="text-2xl font-medium text-black hover:text-blue-500 transition-colors"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navbar;

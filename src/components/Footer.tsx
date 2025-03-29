import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();
  
  return (
    <footer className="bg-[#1E3A8A] text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-1">
            <div className="mb-6">
              <div className="h-16 flex items-center">
                <div className="logo-container max-w-[200px]">
                  <img 
                    src="/aquablast-logo.svg" 
                    alt="Aquablast Logo" 
                    className="h-14 max-h-full w-auto filter brightness-0 invert"
                    style={{ objectFit: 'contain', padding: '4px 12px' }}
                  />
                </div>
              </div>
            </div>
            <p className="text-gray-300 mb-6">
              Soluções de jateamento úmido com tecnologia de ponta e compromisso com a 
              qualidade, atendendo diversas indústrias.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-6 border-b border-blue-500 pb-2">Links Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a href="#hero" className="text-gray-300 hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-white transition-colors">Sobre Nós</a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-white transition-colors">Serviços</a>
              </li>
              <li>
                <a href="#products" className="text-gray-300 hover:text-white transition-colors">Produtos</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contato</a>
              </li>
            </ul>
          </div>
          
          {/* Services */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-6 border-b border-blue-500 pb-2">Nossos Serviços</h3>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-gray-300 hover:text-white transition-colors">Jateamento Úmido</a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-white transition-colors">Manutenção de Equipamentos</a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-white transition-colors">Consultoria e Treinamento</a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-white transition-colors">Projetos Personalizados</a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-6 border-b border-blue-500 pb-2">Informações de Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 mt-1 text-gray-300" />
                <span className="text-gray-300">
                  Rua das Indústrias, 1500<br />
                  Rio de Janeiro - RJ<br />
                  CEP: 21000-000
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-gray-300" />
                <a href="tel:+5521991239221" className="text-gray-300 hover:text-white transition-colors">
                  +55 21 99123-9221
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-gray-300" />
                <a href="mailto:contato@aquablast.com.br" className="text-gray-300 hover:text-white transition-colors">
                  contato@aquablast.com.br
                </a>
              </li>
            </ul>
            
            <div className="mt-6">
              <a 
                href="https://wa.me/5521991239221" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-3 bg-[#EF4444] hover:bg-[#EF4444]/90 text-white rounded-md transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-2">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                </svg>
                Fale Conosco
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-blue-800 mt-12 pt-8 text-center text-gray-300">
          <p>© {year} Aquablast Inovações. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

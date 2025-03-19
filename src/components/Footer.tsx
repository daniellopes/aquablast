
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = [
    {
      title: "Produtos",
      links: [
        { label: "Jateadoras Automáticas", href: "#products" },
        { label: "Cabines de Jateamento", href: "#products" },
        { label: "Sistemas Portáteis", href: "#products" },
        { label: "Peças e Acessórios", href: "#products" }
      ]
    },
    {
      title: "Empresa",
      links: [
        { label: "Sobre Nós", href: "#about" },
        { label: "Nossa Equipe", href: "#about" },
        { label: "Infraestrutura", href: "#about" },
        { label: "Trabalhe Conosco", href: "#contact" }
      ]
    },
    {
      title: "Suporte",
      links: [
        { label: "Contato", href: "#contact" },
        { label: "Manutenção", href: "#services" },
        { label: "FAQ", href: "#" },
        { label: "Documentação Técnica", href: "#" }
      ]
    }
  ];
  
  const socialLinks = [
    { icon: <Facebook size={20} />, href: "https://facebook.com", label: "Facebook" },
    { icon: <Instagram size={20} />, href: "https://instagram.com", label: "Instagram" },
    { icon: <Linkedin size={20} />, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: <Youtube size={20} />, href: "https://youtube.com", label: "YouTube" }
  ];

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-12 mb-16">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <span className="text-2xl font-display font-bold tracking-tight text-white">
                AQUABLAST
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Soluções inovadoras em máquinas de jateamento para o setor automotivo, com tecnologia avançada e resultados superiores.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 hover:bg-primary transition-colors duration-300 p-2.5 rounded-full"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          
          {/* Footer Links */}
          {footerLinks.map((group, idx) => (
            <div key={idx}>
              <h3 className="text-lg font-semibold mb-6">{group.title}</h3>
              <ul className="space-y-4">
                {group.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a 
                      href={link.href} 
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contato</h3>
            <ul className="space-y-4 text-gray-400">
              <li>(11) 5555-1234</li>
              <li>contato@aquablast.com.br</li>
              <li>Rua Industrial, 1000<br />São Paulo, SP</li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Aquablast. Todos os direitos reservados.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">Termos de Uso</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

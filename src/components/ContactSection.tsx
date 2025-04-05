import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { cn } from "@/lib/utils";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    service: 'jateamento'
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      
      // Reset form after submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        service: 'jateamento'
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <Phone size={20} className="text-primary" />,
      title: "Telefones",
      value: "(21) 99123-9221 / (21) 97035-5775",
      link: "tel:+5521991239221"
    },
    {
      icon: <Mail size={20} className="text-primary" />,
      title: "Email",
      value: "contato@aquablast.com.br",
      link: "mailto:contato@aquablast.com.br"
    },
    {
      icon: <MapPin size={20} className="text-primary" />,
      title: "Endereço",
      value: "Av. Itaóca, 1089 - Bonsucesso, Rio de Janeiro - RJ, 21061-021",
      link: "https://maps.google.com/maps?q=Av.+Itaóca,+1089+-+Bonsucesso,+Rio+de+Janeiro+-+RJ,+21061-021"
    }
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 bg-[#6B7280]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4 font-display tracking-tight">Entre em Contato</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Estamos prontos para atender suas necessidades de hidrojateamento.
              Preencha o formulário abaixo e entraremos em contato o mais breve possível.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
            {/* Contact Info */}
            <div className="bg-white rounded-xl p-5 sm:p-8 shadow-md order-2 lg:order-1 h-full">
              <h3 className="text-xl font-bold text-[#1E3A8A] mb-5 sm:mb-6">Informações de Contato</h3>
              
              <div className="space-y-5 sm:space-y-6">
                <div className="flex items-start">
                  <div className="bg-[#1E3A8A]/10 p-3 rounded-full mr-3 sm:mr-4 shrink-0">
                    <Phone size={18} className="text-[#1E3A8A]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1E3A8A]">Telefone/WhatsApp</h4>
                    <a href="tel:+5521991239221" className="text-[#4B5563] hover:text-[#1E3A8A] transition-colors text-sm sm:text-base">
                      +55 21 99123-9221
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-[#1E3A8A]/10 p-3 rounded-full mr-3 sm:mr-4 shrink-0">
                    <Mail size={18} className="text-[#1E3A8A]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1E3A8A]">Email</h4>
                    <a href="mailto:contato@aquablast.com.br" className="text-[#4B5563] hover:text-[#1E3A8A] transition-colors text-sm sm:text-base break-words">
                      contato@aquablast.com.br
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-[#1E3A8A]/10 p-3 rounded-full mr-3 sm:mr-4 shrink-0">
                    <MapPin size={18} className="text-[#1E3A8A]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1E3A8A]">Endereço</h4>
                    <address className="text-[#4B5563] not-italic text-sm sm:text-base">
                      Rua das Indústrias, 1500<br />
                      Rio de Janeiro - RJ<br />
                      CEP: 21000-000
                    </address>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 sm:mt-8">
                <h4 className="font-medium text-[#1E3A8A] mb-2 sm:mb-3">Horário de Atendimento</h4>
                <p className="text-[#4B5563] text-sm sm:text-base">
                  Segunda a Sexta: 08:00 - 18:00<br />
                  Sábado: 08:00 - 12:00
                </p>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="lg:col-span-2 order-1 lg:order-2">
              <form onSubmit={handleSubmit} className="bg-white rounded-xl p-5 sm:p-8 shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div>
                    <label htmlFor="name" className="block text-[#4B5563] font-medium mb-1 text-sm sm:text-base">
                      Nome completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md border border-[#F3F4F6] focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 outline-none transition-all"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-[#4B5563] font-medium mb-1 text-sm sm:text-base">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md border border-[#F3F4F6] focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 outline-none transition-all"
                      placeholder="seu.email@exemplo.com"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div>
                    <label htmlFor="phone" className="block text-[#4B5563] font-medium mb-1 text-sm sm:text-base">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md border border-[#F3F4F6] focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 outline-none transition-all"
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="service" className="block text-[#4B5563] font-medium mb-1 text-sm sm:text-base">
                      Serviço de interesse *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md border border-[#F3F4F6] focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 outline-none transition-all bg-white"
                    >
                      <option value="outros">Outro Assunto</option>
                      <option value="comercial">Comercial</option>
                      <option value="suporte">Suporte Técnico</option>
                      <option value="jateamento">Hidrojateamento</option>
                    </select>
                  </div>
                </div>
                
                <div className="mb-4 sm:mb-6">
                  <label htmlFor="message" className="block text-[#4B5563] font-medium mb-1 text-sm sm:text-base">
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md border border-[#F3F4F6] focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 outline-none transition-all resize-none"
                    placeholder="Descreva sua necessidade em detalhes..."
                  ></textarea>
                </div>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-[#4B5563]">* Campos obrigatórios</p>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-[#EF4444] text-white font-medium rounded-md transition-all duration-300 hover:bg-[#EF4444]/90 disabled:opacity-70 disabled:cursor-not-allowed text-sm sm:text-base"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar mensagem
                        <Send size={16} className="ml-2" />
                      </>
                    )}
                  </button>
                </div>
                
                {/* Success message */}
                {submitStatus === 'success' && (
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-md text-sm sm:text-base">
                    Mensagem enviada com sucesso! Entraremos em contato em breve.
                  </div>
                )}
                
                {/* Error message */}
                {submitStatus === 'error' && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm sm:text-base">
                    Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

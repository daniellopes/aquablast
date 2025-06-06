
import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { cn } from "@/lib/utils";

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [mensagem, setMensagem] = useState("")
  const [telefone, setTelefone] = useState("")

  const fetchData = (e) => {
    e.preventDefault()
    setIsSubmitting(true);

    // Simulate form submission
    fetch("http://localhost:5000/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        from: email,
        subject: `Mensagem de ${nome},`,
        text: `${mensagem}\n\ntelefone: ${telefone} \nemail: ${email}`,
      }),
    })
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      // Reset form after showing success message
      setTimeout(() => {
        setSubmitted(false);
        setEmail("")
        setMensagem("")
        setNome("")
        setTelefone("")
      }, 5000);
    }, 1500);

  }

  const contactInfo = [
    {
      icon: <Phone size={20} className="text-primary" />,
      title: "Telefone",
      value: "(21) 97035-5775",
      link: "tel:+5521970355775"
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
      value: "Av Itaoca, nº 1089, Loja A, Bonsucesso, Rio de Janeiro/RJ",
      link: "https://maps.app.goo.gl/8UouzPGJtYEFSQob6"
    }
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-50 rounded-full opacity-70 blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-50 rounded-full opacity-70 blur-3xl transform translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-3 py-1 mb-4 text-sm bg-blue-50 text-primary font-medium rounded-full">
            Contato
          </span>
          <h2 className="heading-lg mb-6 text-gray-900">
            Entre em Contato Conosco
          </h2>
          <p className="body-md text-gray-600 max-w-2xl mx-auto">
            Estamos prontos para atender às suas necessidades. Entre em contato para obter mais informações, solicitar um orçamento ou agendar uma demonstração.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            {contactInfo.map((item, index) => (
              <div key={index} className="flex items-start">
                <div className="mr-4 p-3 bg-blue-50 rounded-full">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <a
                    href={item.link}
                    className="text-gray-600 hover:text-primary transition-colors duration-200"
                    target={item.title === "Endereço" ? "_blank" : undefined}
                    rel={item.title === "Endereço" ? "noopener noreferrer" : undefined}
                  >
                    {item.value}
                  </a>
                </div>
              </div>
            ))}

            {/* Map Preview */}
            <div className="mt-8">
              <div className="aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3676.233331891454!2d-43.26786702380784!3d-22.867837436481857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997c11dcd7eaaf%3A0xb8f9941f26d6c8e3!2sAv.%20Ita%C3%B3ca%2C%201089%20-%20Bonsucesso%2C%20Rio%20de%20Janeiro%20-%20RJ%2C%2021061-040!5e0!3m2!1spt-BR!2sbr!4v1746637906635!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização Aquablast"
                />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white shadow-lg rounded-2xl p-8 border border-gray-100">
              <h3 className="text-xl font-semibold mb-6 text-gray-900">Envie sua mensagem</h3>

              {submitted ? (
                <div className="bg-green-50 border border-green-100 rounded-xl p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                    <Check size={24} className="text-green-600" />
                  </div>
                  <h4 className="text-lg font-medium text-green-800 mb-2">Mensagem enviada com sucesso!</h4>
                  <p className="text-green-700">
                    Agradecemos o seu contato. Nossa equipe retornará em breve.
                  </p>
                </div>
              ) : (
                <form onSubmit={fetchData} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Nome completo *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200"
                        placeholder="Seu nome"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200"
                        placeholder="seu@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Telefone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={telefone}
                        onChange={(e) => setTelefone(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200"
                        placeholder="(00) 00000-0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Mensagem *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={mensagem}
                      onChange={(e) => setMensagem(e.target.value)}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200"
                      placeholder="Como podemos ajudar?"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      "inline-flex items-center justify-center gap-2",
                      "px-6 py-3 rounded-lg w-full",
                      "bg-primary text-white font-medium",
                      "transition-all duration-300 ease-in-out",
                      "hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20",
                      "active:scale-[0.98]",
                      isSubmitting && "opacity-70 cursor-not-allowed"
                    )}
                  >
                    {isSubmitting ? (
                      <>Enviando <Loader size={16} className="animate-spin" /></>
                    ) : (
                      <>Enviar mensagem <Send size={16} /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper components
const Check = ({ size, className }: { size: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const Loader = ({ size, className }: { size: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
  </svg>
);

export default ContactSection;
import { motion } from 'motion/react';
import {
  Smartphone,
  Headphones,
  BatteryCharging,
  ShieldCheck,
  Star,
  MapPin,
  Truck,
  MessageCircle,
  CheckCircle2,
  ChevronRight,
  Menu,
  X,
  Instagram,
  Phone,
  Clock,
  ThumbsUp,
  Award,
  Zap
} from 'lucide-react';
import { useState } from 'react';

const WHATSAPP_NUMBER = '5547991106757';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20produtos%20da%20Enjoy%20Tech!`;

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white font-display font-bold text-xl shadow-lg shadow-red-600/20">
                ET
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-slate-900">
                Enjoy Tech
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#sobre" className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors">Sobre</a>
              <a href="#produtos" className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors">Produtos</a>
              <a href="#avaliacoes" className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors">Avaliações</a>
              <a href="#contato" className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors">Contato</a>
              <a 
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-full transition-all shadow-sm hover:shadow-md"
              >
                Falar no WhatsApp
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-slate-900 focus:outline-none p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-1 shadow-lg"
          >
            <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-red-600 hover:bg-slate-50 rounded-lg">Sobre</a>
            <a href="#produtos" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-red-600 hover:bg-slate-50 rounded-lg">Produtos</a>
            <a href="#avaliacoes" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-red-600 hover:bg-slate-50 rounded-lg">Avaliações</a>
            <a href="#contato" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-red-600 hover:bg-slate-50 rounded-lg">Contato</a>
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center w-full px-5 py-3 text-base font-medium text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors"
            >
              Falar no WhatsApp
            </a>
          </motion.div>
        )}
      </nav>

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-50 via-white to-white"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-700 text-sm font-medium mb-6">
                <Star className="w-4 h-4 fill-red-700" />
                <span>5.0 no Google Avaliações</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-display font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
                Celulares e acessórios com atendimento que <span className="text-red-600">faz a diferença.</span>
              </h1>
              
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
                Na Enjoy Tech você encontra variedade, qualidade e preços justos em Balneário Camboriú. A tecnologia que você precisa, com a confiança que você merece.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-red-600 hover:bg-red-700 rounded-full transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/40 hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Falar no WhatsApp
                </a>
                <a 
                  href="#produtos"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-full transition-all"
                >
                  Ver produtos
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-medium text-slate-500">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  Loja em Balneário Camboriú
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-slate-400" />
                  Opção de entrega
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative lg:ml-auto"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 aspect-[4/3] lg:aspect-square max-w-md mx-auto bg-slate-100">
                <img 
                  src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwerPGaFaKc7lWOFGWIvYft3sKI1rbHV-l9kRLcFqOirtsn6qkexeSk4OyJOhJNOL7oDbjCyu-y9c7kPsOzvAEgKm5OSRu_tYFippa7UNqvEamesGMie-vHVOxB9donHt2jhyayzT-A=w1000-h800-k-no" 
                  alt="Loja Enjoy Tech" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Pronta Entrega</p>
                  <p className="text-xs text-slate-500">Diversos modelos</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SOBRE A LOJA */}
      <section id="sobre" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=1000&auto=format&fit=crop" 
                  alt="Interior de loja de tecnologia" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-red-600 rounded-full blur-3xl opacity-20"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-emerald-500 rounded-full blur-3xl opacity-20"></div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
                Quem é a Enjoy Tech?
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                A Enjoy Tech é uma loja especializada em celulares e acessórios localizada em Balneário Camboriú. Nosso foco é oferecer produtos de qualidade, preços justos e um atendimento que realmente ajuda o cliente a encontrar a melhor opção.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Variedade de Produtos</h3>
                    <p className="text-slate-600 mt-1">As melhores marcas e os últimos lançamentos do mercado.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <ThumbsUp className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Atendimento Especializado</h3>
                    <p className="text-slate-600 mt-1">Nossa equipe entende do assunto e te ajuda na escolha certa.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Loja Local Confiável</h3>
                    <p className="text-slate-600 mt-1">Garantia, procedência e suporte de quem está perto de você.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUTOS E SERVIÇOS */}
      <section id="produtos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
              Tudo o que seu celular precisa
            </h2>
            <p className="text-lg text-slate-600">
              Trabalhamos com uma linha completa de aparelhos e acessórios das melhores marcas.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 mb-12">
            {[
              { icon: Smartphone, name: 'Celulares', desc: 'Novos e Seminovos' },
              { icon: ShieldCheck, name: 'Capinhas', desc: 'Proteção e Estilo' },
              { icon: Zap, name: 'Películas', desc: 'Vidro, Gel e Privacidade' },
              { icon: BatteryCharging, name: 'Carregadores', desc: 'Cabos e Fontes Turbo' },
              { icon: Headphones, name: 'Fones de Ouvido', desc: 'Bluetooth e Com Fio' },
              { icon: Award, name: 'Acessórios', desc: 'Suportes, Ring Lights e mais' },
            ].map((item, idx) => (
              <div key={idx} className="group p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-red-200 hover:bg-red-50/50 transition-all text-center">
                <div className="w-16 h-16 mx-auto bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-8 h-8 text-slate-700 group-hover:text-red-600 transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{item.name}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-full transition-colors"
            >
              Consultar disponibilidade no WhatsApp
              <ChevronRight className="w-5 h-5 ml-1" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. AVALIAÇÕES DE CLIENTES */}
      <section id="avaliacoes" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              O que dizem nossos clientes
            </h2>
            <p className="text-lg text-slate-400">
              Temos orgulho de manter 5.0 estrelas no Google, fruto do nosso compromisso com você.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Atendimento maravilhoso e grande variedade de produtos com ótimos preços.",
              "Produtos de ótima qualidade.",
              "Ótimo atendimento, muita variedade de produtos."
            ].map((review, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-slate-800 border border-slate-700">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg text-slate-300 leading-relaxed font-medium">"{review}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-400 font-bold">
                    {['C', 'C', 'C'][idx]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Cliente Local</p>
                    <p className="text-xs text-slate-400">Avaliação no Google</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. POR QUE ESCOLHER A ENJOY TECH */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
              Por que escolher a Enjoy Tech?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ThumbsUp, title: 'Atendimento de qualidade', desc: 'Equipe pronta para ajudar na escolha' },
              { icon: Smartphone, title: 'Grande variedade', desc: 'Diversos modelos e acessórios' },
              { icon: Award, title: 'Preços competitivos', desc: 'Ótimo custo-benefício' },
              { icon: ShieldCheck, title: 'Loja local confiável', desc: '5 estrelas no Google' },
            ].map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FORMULÁRIO DE CONTATO & 7. MAPA */}
      <section id="contato" className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
              <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">
                Fale Conosco
              </h2>
              <p className="text-slate-600 mb-8">
                Preencha o formulário abaixo ou nos chame no WhatsApp.
              </p>

              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Recebemos sua mensagem. Em breve entraremos em contato.');
                  (e.target as HTMLFormElement).reset();
                }} 
                className="space-y-5"
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Nome completo</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Telefone / WhatsApp</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="(47) 90000-0000"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Mensagem</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-slate-50 focus:bg-white resize-none"
                    placeholder="Como podemos ajudar?"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 px-6 text-white bg-slate-900 hover:bg-slate-800 rounded-xl font-medium transition-colors"
                >
                  Solicitar atendimento
                </button>
              </form>
            </div>

            {/* Map & Info */}
            <div className="flex flex-col">
              <div className="mb-8">
                <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">
                  Nossa Localização
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <MapPin className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Endereço</h4>
                      <p className="text-slate-600">R. Dinamarca, 101 – Nações<br/>Balneário Camboriú – SC, 88338-315<br/><span className="text-sm text-slate-500">(Dentro da Rom Cell)</span></p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <Clock className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Horário</h4>
                      <p className="text-slate-600">Aberto – fecha às 19h</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-grow rounded-3xl overflow-hidden shadow-lg border border-slate-200 min-h-[300px] relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3554.437936712345!2d-48.6366119!3d-26.9850556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94d8b67137f88123%3A0x123456789abcdef!2sR.%20Dinamarca%2C%20101%20-%20Na%C3%A7%C3%B5es%2C%20Balne%C3%A1rio%20Cambori%C3%BA%20-%20SC%2C%2088338-315!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa Enjoy Tech"
                ></iframe>
              </div>
              <div className="mt-6">
                <a 
                  href="https://maps.google.com/?q=R.+Dinamarca,+101+-+Nações,+Balneário+Camboriú+-+SC" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-red-600 font-medium hover:text-red-700"
                >
                  Abrir rota no Google Maps
                  <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION FINAL */}
      <section className="py-24 bg-red-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Precisa de celular ou acessório?
          </h2>
          <p className="text-xl text-red-100 mb-10">
            Fale agora com a Enjoy Tech e descubra as melhores opções disponíveis.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-red-600 bg-white hover:bg-slate-50 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chamar no WhatsApp
            </a>
            <a 
              href="#contato"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white border border-white/30 hover:bg-white/10 rounded-full transition-all"
            >
              Enviar mensagem
            </a>
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white font-display font-bold">
                  ET
                </div>
                <span className="font-display font-bold text-xl text-white">
                  Enjoy Tech
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-6 max-w-xs">
                Sua loja de confiança em Balneário Camboriú para celulares, acessórios e muito mais.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Contato</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-slate-500 shrink-0" />
                  <span>R. Dinamarca, 101 – Nações<br/>Balneário Camboriú – SC</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-slate-500 shrink-0" />
                  <span>(47) 99110-6757</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-slate-500 shrink-0" />
                  <span>Aberto – fecha às 19h</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </li>
                <li>
                  <a href="https://maps.google.com/?q=R.+Dinamarca,+101+-+Nações,+Balneário+Camboriú+-+SC" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Google Maps
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                    <Instagram className="w-4 h-4" /> Instagram
                  </a>
                </li>
              </ul>
            </div>

          </div>
          
          <div className="border-t border-slate-800 mt-12 pt-8 text-sm text-center flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} Enjoy Tech. Todos os direitos reservados.</p>
            <p>Desenvolvido com tecnologia e design.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg shadow-[#25D366]/30 flex items-center justify-center hover:scale-110 hover:shadow-xl transition-all z-50"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}

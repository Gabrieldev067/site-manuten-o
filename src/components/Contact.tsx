import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contato" className="py-24 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl shadow-gray-200/50">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-display font-bold mb-8">Vamos conversar?</h2>
              <p className="text-gray-600 text-lg mb-12">
                Estamos localizados no coração da cidade, prontos para receber seu equipamento. Se preferir, solicite um orçamento via WhatsApp.
              </p>

              <div className="space-y-8">
                <div className="flex gap-6 items-center">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-brand-primary">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Endereço</p>
                    <p className="text-lg font-bold">Av. Paulista, 1000 - Bela Vista, São Paulo - SP</p>
                  </div>
                </div>

                <div className="flex gap-6 items-center">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-brand-primary">
                    <Phone size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Telefone</p>
                    <p className="text-lg font-bold">(11) 3456-7890</p>
                  </div>
                </div>

                <div className="flex gap-6 items-center">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-brand-primary">
                    <Mail size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">E-mail</p>
                    <p className="text-lg font-bold">contato@techfix.com.br</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex items-center gap-4">
                <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-brand-primary hover:text-white transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-brand-primary hover:text-white transition-all">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-brand-primary hover:text-white transition-all">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="bg-green-50 rounded-[2.5rem] p-10 text-center border border-green-100">
                <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-500/20">
                  <MessageCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Atendimento via WhatsApp</h3>
                <p className="text-gray-600 mb-8">
                  Dúvidas rápidas ou orçamentos imediatos? Chame nossa equipe agora mesmo no WhatsApp.
                </p>
                <a
                  href="https://wa.me/551134567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full bg-green-500 text-white py-5 rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-xl shadow-green-500/20"
                >
                  Iniciar Conversa
                </a>
                <p className="mt-6 text-sm text-green-700 font-medium flex items-center justify-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Online agora
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

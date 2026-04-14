import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react';
import { servicesData } from '../servicesData';
import Header from './Header';
import Footer from './Footer';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <h1 className="text-4xl font-display font-bold mb-4">Serviço não encontrado</h1>
        <Link to="/" className="text-brand-primary font-bold hover:underline">Voltar para o início</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-grow pt-24">
        {/* Hero Section for Service */}
        <section className="relative py-20 overflow-hidden bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Link 
                to="/" 
                className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-brand-primary mb-8 transition-colors group"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Voltar para Início
              </Link>
              <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-brand-primary/10`}>
                {service.icon}
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
                {service.title}
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                {service.fullDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="/#agendamento"
                  className="bg-brand-secondary text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-brand-primary transition-all shadow-xl shadow-brand-secondary/10"
                >
                  Agendar este Serviço
                  <ArrowRight size={20} />
                </a>
                <a
                  href="https://wa.me/551134567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-green-600 transition-all shadow-xl shadow-green-500/10"
                >
                  <MessageCircle size={20} />
                  Orçamento via WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative badge */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Qualidade</p>
                  <p className="text-lg font-bold text-gray-900">Garantida</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Benefits & Process */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-20">
              {/* Benefits */}
              <div>
                <h2 className="text-3xl font-display font-bold mb-10">Por que realizar este serviço?</h2>
                <div className="space-y-6">
                  {service.benefits.map((benefit, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-4 items-start"
                    >
                      <div className="mt-1 text-brand-primary">
                        <CheckCircle2 size={24} />
                      </div>
                      <p className="text-lg text-gray-700 font-medium">{benefit}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div className="bg-gray-50 rounded-[3rem] p-10 md:p-16">
                <h2 className="text-3xl font-display font-bold mb-10">Como trabalhamos</h2>
                <div className="space-y-10">
                  {service.process.map((step, i) => (
                    <div key={i} className="flex gap-8 relative">
                      {i !== service.process.length - 1 && (
                        <div className="absolute left-6 top-12 bottom-0 w-px bg-gray-200" />
                      )}
                      <div className="w-12 h-12 rounded-full bg-white border-2 border-brand-primary flex items-center justify-center text-brand-primary font-bold shrink-0 z-10">
                        {step.step}
                      </div>
                      <div className="pt-2">
                        <p className="text-lg text-gray-800 font-semibold leading-tight">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-brand-secondary text-white text-center">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
              Não deixe para depois. Proteja seu investimento hoje.
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              Nossos técnicos estão prontos para realizar o melhor serviço de {service.title.toLowerCase()} do mercado.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a
                href="/#agendamento"
                className="bg-brand-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-brand-accent transition-all shadow-xl shadow-brand-primary/20"
              >
                Agendar Agora
              </a>
              <a
                href="https://wa.me/551134567890"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
              >
                Falar com Especialista
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

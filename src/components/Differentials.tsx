import { motion } from 'motion/react';
import { Zap, Shield, Award, Headphones } from 'lucide-react';

const differentials = [
  {
    icon: <Zap className="w-10 h-10" />,
    title: 'Atendimento Rápido',
    description: 'Diagnóstico em até 24h e reparos expressos para que você não fique parado.',
  },
  {
    icon: <Award className="w-10 h-10" />,
    title: 'Profissionais Qualificados',
    description: 'Técnicos certificados com anos de experiência em hardware e software.',
  },
  {
    icon: <Shield className="w-10 h-10" />,
    title: 'Garantia de Serviço',
    description: 'Todos os nossos serviços possuem garantia mínima de 90 dias para sua tranquilidade.',
  },
  {
    icon: <Headphones className="w-10 h-10" />,
    title: 'Suporte Técnico',
    description: 'Acompanhamento pós-serviço e suporte remoto para dúvidas rápidas.',
  },
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              Por que escolher a <span className="text-brand-primary">TECHFIX</span>?
            </h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Não somos apenas uma assistência técnica. Somos parceiros da sua produtividade. Entendemos que seu computador é sua principal ferramenta de trabalho e lazer.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {differentials.map((item, i) => (
                <div key={i} className="space-y-4">
                  <div className="text-brand-primary">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-xl">{item.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/tech-workspace/800/800"
                alt="Nosso Laboratório"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-10 -right-10 bg-brand-primary text-white p-10 rounded-[2.5rem] shadow-2xl hidden md:block">
              <div className="text-5xl font-display font-bold mb-2">10+</div>
              <div className="text-sm font-bold uppercase tracking-widest opacity-80">Anos de Experiência</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

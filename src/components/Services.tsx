import { motion } from 'motion/react';
import { Monitor, ShieldCheck, Zap, HardDrive, RefreshCw, Layers } from 'lucide-react';

const services = [
  {
    slug: 'formatacao',
    title: 'Formatação',
    description: 'Instalação limpa do sistema operacional com backup de dados e drivers atualizados.',
    icon: <Monitor className="w-8 h-8" />,
    color: 'bg-blue-500',
  },
  {
    slug: 'limpeza-interna',
    title: 'Limpeza Interna',
    description: 'Remoção de poeira e troca de pasta térmica para evitar superaquecimento.',
    icon: <RefreshCw className="w-8 h-8" />,
    color: 'bg-indigo-500',
  },
  {
    slug: 'troca-de-pecas',
    title: 'Troca de Peças',
    description: 'Substituição de componentes defeituosos como telas, teclados e baterias.',
    icon: <Layers className="w-8 h-8" />,
    color: 'bg-purple-500',
  },
  {
    slug: 'remocao-de-virus',
    title: 'Remoção de Vírus',
    description: 'Eliminação completa de malwares e otimização de segurança do sistema.',
    icon: <ShieldCheck className="w-8 h-8" />,
    color: 'bg-red-500',
  },
  {
    slug: 'upgrade-de-hardware',
    title: 'Upgrade de Hardware',
    description: 'Aumento de memória RAM e instalação de SSD para máxima velocidade.',
    icon: <Zap className="w-8 h-8" />,
    color: 'bg-yellow-500',
  },
  {
    slug: 'recuperacao-de-dados',
    title: 'Recuperação de Dados',
    description: 'Recuperação de arquivos perdidos em HDs, SSDs e pendrives corrompidos.',
    icon: <HardDrive className="w-8 h-8" />,
    color: 'bg-green-500',
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Nossos Serviços Especializados
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            Oferecemos soluções completas para manter seu equipamento funcionando com o máximo desempenho e segurança.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.a
              key={service.title}
              href={`/servicos/${service.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-2xl hover:shadow-brand-primary/5 transition-all group block"
            >
              <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 flex items-center text-brand-primary font-bold text-sm group-hover:gap-2 transition-all">
                Ver detalhes <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

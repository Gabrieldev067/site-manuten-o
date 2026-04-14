import { Monitor, ShieldCheck, Zap, HardDrive, RefreshCw, Layers } from 'lucide-react';
import { ReactNode } from 'react';

export interface ServiceData {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: ReactNode;
  color: string;
  image: string;
  benefits: string[];
  process: { step: string; description: string }[];
}

export const servicesData: ServiceData[] = [
  {
    slug: 'formatacao',
    title: 'Formatação e Reinstalação',
    shortDescription: 'Instalação limpa do sistema operacional com backup de dados e drivers atualizados.',
    fullDescription: 'Recupere a velocidade original do seu computador com uma instalação limpa e otimizada. Removemos arquivos desnecessários, configuramos os drivers mais recentes e garantimos que seu sistema esteja pronto para o trabalho.',
    icon: <Monitor className="w-12 h-12" />,
    color: 'bg-blue-500',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=1000&auto=format&fit=crop',
    benefits: [
      'Eliminação de erros do sistema',
      'Aumento significativo de velocidade',
      'Backup seguro dos seus arquivos',
      'Drivers atualizados para melhor performance',
      'Instalação de softwares essenciais'
    ],
    process: [
      { step: '01', description: 'Backup completo de documentos, fotos e arquivos importantes.' },
      { step: '02', description: 'Limpeza lógica do disco e criação de novas partições.' },
      { step: '03', description: 'Instalação da versão mais estável do Sistema Operacional.' },
      { step: '04', description: 'Configuração de drivers e atualizações de segurança.' },
      { step: '05', description: 'Restauração do backup e testes finais.' }
    ]
  },
  {
    slug: 'limpeza-interna',
    title: 'Limpeza Interna e Térmica',
    shortDescription: 'Remoção de poeira e troca de pasta térmica para evitar superaquecimento.',
    fullDescription: 'O superaquecimento é o maior inimigo dos componentes eletrônicos. Nossa limpeza preventiva remove toda a sujeira acumulada e renova a interface térmica do processador, prolongando a vida útil do seu PC ou Notebook.',
    icon: <RefreshCw className="w-12 h-12" />,
    color: 'bg-indigo-500',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=1000&auto=format&fit=crop',
    benefits: [
      'Redução imediata da temperatura',
      'Fim dos desligamentos repentinos',
      'Operação mais silenciosa (coolers)',
      'Prevenção de queima de componentes',
      'Melhora na estabilidade do sistema'
    ],
    process: [
      { step: '01', description: 'Desmontagem técnica completa do equipamento.' },
      { step: '02', description: 'Remoção de poeira com ar comprimido e pincéis antiestáticos.' },
      { step: '03', description: 'Limpeza química dos contatos e componentes.' },
      { step: '04', description: 'Aplicação de pasta térmica de alta condutividade (Prata/Cerâmica).' },
      { step: '05', description: 'Montagem e teste de estresse térmico.' }
    ]
  },
  {
    slug: 'troca-de-pecas',
    title: 'Troca de Peças e Reparos',
    shortDescription: 'Substituição de componentes defeituosos como telas, teclados e baterias.',
    fullDescription: 'Seu hardware parou de funcionar? Realizamos a substituição de qualquer componente com peças originais ou de primeira linha, garantindo a compatibilidade e o retorno imediato das funcionalidades do seu dispositivo.',
    icon: <Layers className="w-12 h-12" />,
    color: 'bg-purple-500',
    image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?q=80&w=1000&auto=format&fit=crop',
    benefits: [
      'Peças com garantia de fábrica',
      'Instalação profissional sem riscos',
      'Diagnóstico preciso do defeito',
      'Opções de peças originais e compatíveis',
      'Testes rigorosos de funcionamento'
    ],
    process: [
      { step: '01', description: 'Análise técnica para identificar o componente defeituoso.' },
      { step: '02', description: 'Cotação e aprovação do orçamento pelo cliente.' },
      { step: '03', description: 'Aquisição da peça específica para o modelo.' },
      { step: '04', description: 'Substituição técnica seguindo padrões do fabricante.' },
      { step: '05', description: 'Verificação de integridade e entrega.' }
    ]
  },
  {
    slug: 'remocao-de-virus',
    title: 'Remoção de Vírus e Segurança',
    shortDescription: 'Eliminação completa de malwares e otimização de segurança do sistema.',
    fullDescription: 'Proteja sua privacidade e seus dados bancários. Nossa varredura profunda identifica e elimina spywares, adwares, cavalos de troia e ransomwares, além de blindar seu sistema contra futuras invasões.',
    icon: <ShieldCheck className="w-12 h-12" />,
    color: 'bg-red-500',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop',
    benefits: [
      'Remoção de ameaças invisíveis',
      'Proteção de senhas e dados bancários',
      'Otimização do desempenho do navegador',
      'Instalação de antivírus profissional',
      'Configuração de firewall e segurança'
    ],
    process: [
      { step: '01', description: 'Análise profunda de processos e arquivos do sistema.' },
      { step: '02', description: 'Isolamento e eliminação de arquivos infectados.' },
      { step: '03', description: 'Reparo de registros do sistema danificados por vírus.' },
      { step: '04', description: 'Limpeza de extensões e plug-ins maliciosos.' },
      { step: '05', description: 'Implementação de camadas de proteção ativa.' }
    ]
  },
  {
    slug: 'upgrade-de-hardware',
    title: 'Upgrade de Performance',
    shortDescription: 'Aumento de memória RAM e instalação de SSD para máxima velocidade.',
    fullDescription: 'Não precisa comprar um computador novo para ter velocidade. Com um upgrade estratégico de SSD e Memória RAM, seu equipamento atual pode ficar até 10x mais rápido, economizando seu dinheiro e tempo.',
    icon: <Zap className="w-12 h-12" />,
    color: 'bg-yellow-500',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1000&auto=format&fit=crop',
    benefits: [
      'Inicialização do Windows em segundos',
      'Abertura instantânea de programas',
      'Fim dos travamentos em multitarefa',
      'Melhor desempenho em jogos e edição',
      'Vida útil do PC estendida por anos'
    ],
    process: [
      { step: '01', description: 'Avaliação da placa-mãe e limites de upgrade.' },
      { step: '02', description: 'Indicação dos melhores componentes custo-benefício.' },
      { step: '03', description: 'Clonagem do sistema atual para o novo SSD (opcional).' },
      { step: '04', description: 'Instalação física e configuração de BIOS/UEFI.' },
      { step: '05', description: 'Otimização do sistema para o novo hardware.' }
    ]
  },
  {
    slug: 'recuperacao-de-dados',
    title: 'Recuperação de Dados',
    shortDescription: 'Recuperação de arquivos perdidos em HDs, SSDs e pendrives corrompidos.',
    fullDescription: 'Perdeu fotos de família ou documentos de trabalho importantes? Utilizamos ferramentas avançadas de laboratório para tentar recuperar dados de dispositivos que pararam de funcionar ou foram formatados acidentalmente.',
    icon: <HardDrive className="w-12 h-12" />,
    color: 'bg-green-500',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=1000&auto=format&fit=crop',
    benefits: [
      'Alta taxa de sucesso em recuperação',
      'Sigilo absoluto dos seus dados',
      'Recuperação de arquivos deletados',
      'Suporte a HD, SSD, SD e Pendrives',
      'Análise técnica sem compromisso'
    ],
    process: [
      { step: '01', description: 'Diagnóstico da integridade física do dispositivo.' },
      { step: '02', description: 'Criação de imagem bit-a-bit para segurança.' },
      { step: '03', description: 'Varredura profunda com softwares de nível forense.' },
      { step: '04', description: 'Extração e verificação da integridade dos arquivos.' },
      { step: '05', description: 'Transferência dos dados recuperados para nova mídia.' }
    ]
  }
];

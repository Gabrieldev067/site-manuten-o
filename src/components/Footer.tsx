import { Cpu } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-brand-primary p-1.5 rounded-lg text-white">
              <Cpu size={20} />
            </div>
            <span className="text-lg font-display font-bold tracking-tighter">
              TECH<span className="text-brand-primary">FIX</span>
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-gray-500">
            <a href="#inicio" className="hover:text-brand-primary transition-colors">Início</a>
            <a href="#servicos" className="hover:text-brand-primary transition-colors">Serviços</a>
            <a href="#agendamento" className="hover:text-brand-primary transition-colors">Agendamento</a>
            <a href="#contato" className="hover:text-brand-primary transition-colors">Contato</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Privacidade</a>
          </div>

          <p className="text-sm text-gray-400">
            © {currentYear} TECHFIX. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

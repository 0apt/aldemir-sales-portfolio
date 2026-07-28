import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft } from 'lucide-react';

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResumind?: () => void;
}

interface CommandHistory {
  cmd: string;
  output: string | React.ReactNode;
}

export default function TerminalDrawer({ isOpen, onClose, onOpenResumind }: TerminalDrawerProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      cmd: 'welcome',
      output: (
        <div className="space-y-1 text-xs font-mono text-white/80">
          <p className="text-emerald-400 font-bold">▶ Aldemir Sales CLI Portfolio [v2026.07]</p>
          <p>Digite <span className="text-white font-bold">help</span> para ver os comandos disponíveis.</p>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return;

    let output: string | React.ReactNode = '';

    switch (trimmed) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs font-mono text-white/80">
            <p className="text-white font-bold">Comandos disponíveis:</p>
            <p><span className="text-emerald-400">help</span> - Exibe esta lista de comandos</p>
            <p><span className="text-emerald-400">1</span> / <span className="text-emerald-400">resumind</span> - Abre o projeto Resumind | Análise ATS</p>
            <p><span className="text-emerald-400">2</span> / <span className="text-emerald-400">livros</span> - Exibe o Sistema de Gerenciamento em C</p>
            <p><span className="text-emerald-400">about</span> - Resumo profissional de Aldemir Sales</p>
            <p><span className="text-emerald-400">skills</span> - Habilidades técnicas e stack principal</p>
            <p><span className="text-emerald-400">projects</span> - Lista todos os projetos disponíveis</p>
            <p><span className="text-emerald-400">contact</span> - E-mail, LinkedIn e GitHub</p>
            <p><span className="text-emerald-400">whoami</span> - Identificação do visitante</p>
            <p><span className="text-emerald-400">clear</span> - Limpa a tela do terminal</p>
          </div>
        );
        break;

      case '1':
      case '01':
      case 'resumind':
      case 'open 1':
      case 'open resumind':
      case 'resumind.site':
        if (onOpenResumind) {
          onOpenResumind();
        }
        output = (
          <div className="space-y-1.5 text-xs font-mono text-white/90">
            <p className="text-emerald-400 font-bold">🚀 Resumind | Análise ATS</p>
            <p className="text-white/80">Abrindo a apresentação e os detalhes do projeto Resumind...</p>
            <div className="pt-1 flex flex-wrap gap-2">
              <a 
                href="https://resumind.site" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-white text-black font-semibold rounded text-[11px] hover:bg-white/90"
              >
                Visitar site ao vivo (resumind.site)
              </a>
              <a 
                href="https://github.com/aldemirsalesdev/resumind" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/10 border border-white/20 text-white rounded text-[11px] hover:bg-white/20"
              >
                Repositório GitHub
              </a>
            </div>
          </div>
        );
        break;

      case '2':
      case '02':
      case 'livros':
      case 'open 2':
      case 'open livros':
      case 'gerenciamento':
        output = (
          <div className="space-y-1.5 text-xs font-mono text-white/90">
            <p className="text-emerald-400 font-bold">📚 Sistema de Gerenciamento de Livros em C</p>
            <p className="text-white/80">Projeto acadêmico com nota máxima em C utilizando Structs, Bubble Sort e Pesquisa Binária.</p>
            <div className="pt-1">
              <a 
                href="https://github.com/aldemirsalesdev" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/10 border border-white/20 text-white rounded text-[11px] hover:bg-white/20"
              >
                Ver no GitHub
              </a>
            </div>
          </div>
        );
        break;

      case 'about':
        output = (
          <p className="text-xs font-mono text-white/90">
            Aldemir Sales • Estudante de ADS (3º período) e desenvolvedor Web & Back-end com foco em APIs REST, aplicações web, ambientes Linux e segurança da informação. Co-Founder da VELLOR IT.
          </p>
        );
        break;

      case 'skills':
        output = (
          <div className="text-xs font-mono text-white/90 space-y-1">
            <p><strong className="text-white">Back-end & Dev:</strong> Python, TypeScript, Node.js, REST APIs, React</p>
            <p><strong className="text-white">Cloud & Infra:</strong> AWS, Firebase, Git Flow, n8n</p>
            <p><strong className="text-white">Linux & Segurança:</strong> Shell/Servidores Linux, Redes, Controle de Acesso</p>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="text-xs font-mono text-white/90 space-y-2.5">
            <div>
              <p className="text-emerald-400 font-bold">1. Resumind | Análise ATS (resumind.site)</p>
              <p className="text-text-muted">Plataforma Full Stack & IA para otimização de currículos com Python, TS, Node, Firebase e Gemini API.</p>
              <p className="text-[11px] text-white/50 mt-0.5">↳ Digite <span className="text-white font-bold">1</span> ou <span className="text-white font-bold">resumind</span> para abrir a apresentação</p>
            </div>
            <div>
              <p className="text-emerald-400 font-bold">2. Sistema de Gerenciamento de Livros em C</p>
              <p className="text-text-muted">Projeto acadêmico nota máxima em C com Structs, Bubble Sort e Pesquisa Binária.</p>
              <p className="text-[11px] text-white/50 mt-0.5">↳ Digite <span className="text-white font-bold">2</span> ou <span className="text-white font-bold">livros</span> para ver detalhes</p>
            </div>
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="text-xs font-mono text-white/90 space-y-1">
            <p>E-mail: <a href="mailto:aldemirsalesmoreira@gmail.com" className="underline text-emerald-400">aldemirsalesmoreira@gmail.com</a></p>
            <p>GitHub: <a href="https://github.com/aldemirsalesdev" target="_blank" rel="noreferrer" className="underline text-emerald-400">github.com/aldemirsalesdev</a></p>
            <p>LinkedIn: <a href="https://www.linkedin.com/in/aldemirsales/" target="_blank" rel="noreferrer" className="underline text-emerald-400">linkedin.com/in/aldemirsales</a></p>
          </div>
        );
        break;

      case 'whoami':
        output = <p className="text-xs font-mono text-emerald-400">guest@aldemirsales-dev (Visitante / Recrutador)</p>;
        break;

      case 'sudo':
      case 'sudo su':
        output = <p className="text-xs font-mono text-red-400">Access denied: Permission granted only to hire Aldemir Sales as Back-end / Systems Dev! 😉</p>;
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        output = (
          <p className="text-xs font-mono text-red-400">
            Comando não reconhecido: "{trimmed}". Digite <span className="text-white font-bold underline">help</span> para ver os comandos.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { cmd: trimmed, output }]);
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-black border border-white/20 rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Terminal Header */}
        <div className="bg-[#1A1A1A] px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-white/70 ml-2 flex items-center gap-1.5">
              <TerminalIcon size={12} className="text-emerald-400" />
              aldemir@dev-linux:~
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors p-1"
            title="Fechar Terminal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Terminal Body */}
        <div className="p-4 overflow-y-auto flex-1 font-mono text-xs space-y-4 bg-black">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1">
              {item.cmd !== 'welcome' && (
                <div className="flex items-center gap-2 text-white/60">
                  <span className="text-emerald-400">guest@aldemir:~$</span>
                  <span className="text-white font-semibold">{item.cmd}</span>
                </div>
              )}
              <div className="pl-2 border-l border-white/10 my-1">{item.output}</div>
            </div>
          ))}

          {/* Active Input Line */}
          <form onSubmit={handleCommand} className="flex items-center gap-2 pt-2">
            <span className="text-emerald-400 font-mono font-bold">guest@aldemir:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="digite help..."
              className="flex-1 bg-transparent text-white font-mono text-xs focus:outline-none placeholder-white/20"
            />
            <button type="submit" className="text-white/40 hover:text-white transition-colors">
              <CornerDownLeft size={12} />
            </button>
          </form>
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}

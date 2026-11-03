import { useState } from 'react';
import { 
  Server, 
  Layers, 
  Cpu, 
  Database, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  ExternalLink,
  Sparkles
} from 'lucide-react';

interface BentoArchitectureProps {
  onOpenResumind: () => void;
}

export default function BentoArchitecture({ onOpenResumind }: BentoArchitectureProps) {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'standards' | 'data'>('pipeline');

  return (
    <div className="h-full flex flex-col justify-between p-6 md:p-7 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Server size={17} />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold block">
              Core Engineering
            </span>
            <h2 className="text-lg font-bold text-white tracking-tight">
              Arquitetura Back-end & APIs
            </h2>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Produção & Alta Disponibilidade</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono">
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`flex-1 py-1.5 px-2.5 rounded-lg text-center transition-all cursor-pointer ${
            activeTab === 'pipeline'
              ? 'bg-white/10 text-white font-semibold shadow-sm'
              : 'text-zinc-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Pipeline REST & IA
        </button>
        <button
          onClick={() => setActiveTab('standards')}
          className={`flex-1 py-1.5 px-2.5 rounded-lg text-center transition-all cursor-pointer ${
            activeTab === 'standards'
              ? 'bg-white/10 text-white font-semibold shadow-sm'
              : 'text-zinc-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Padrões & Segurança
        </button>
        <button
          onClick={() => setActiveTab('data')}
          className={`flex-1 py-1.5 px-2.5 rounded-lg text-center transition-all cursor-pointer ${
            activeTab === 'data'
              ? 'bg-white/10 text-white font-semibold shadow-sm'
              : 'text-zinc-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Dados & Persistência
        </button>
      </div>

      {/* Dynamic Tab Content */}
      <div className="flex-1 min-h-[170px] rounded-xl bg-[#0d0d12] border border-white/10 p-4.5 flex flex-col justify-between">
        {activeTab === 'pipeline' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-emerald-400 font-semibold flex items-center gap-1.5">
                <Cpu size={14} />
                <span>Fluxo de Execução Assíncrona</span>
              </span>
              <span className="text-[11px] font-mono text-zinc-500">Resumind Engine</span>
            </div>

            {/* Architecture step visualization */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-500">01. Request</span>
                <p className="text-white font-semibold text-[11px]">Upload Payload</p>
                <p className="text-[10px] text-zinc-400 font-sans">Multipart PDF/DOCX via Express</p>
              </div>

              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-500">02. Parsing</span>
                <p className="text-white font-semibold text-[11px]">Python & Node</p>
                <p className="text-[10px] text-zinc-400 font-sans">Extração de texto e sanitização</p>
              </div>

              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                <span className="text-[10px] text-emerald-400">03. IA Engine</span>
                <p className="text-emerald-300 font-semibold text-[11px]">Gemini 2.5 Flash</p>
                <p className="text-[10px] text-zinc-400 font-sans">Prompt estruturado em JSON</p>
              </div>

              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-500">04. Response</span>
                <p className="text-white font-semibold text-[11px]">ATS Score & Dicas</p>
                <p className="text-[10px] text-zinc-400 font-sans">Score ponderado e métricas</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'standards' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-emerald-400 font-semibold flex items-center gap-1.5">
                <ShieldCheck size={14} />
                <span>Princípios de Desenvolvimento & Segurança</span>
              </span>
              <span className="text-[11px] font-mono text-zinc-500">Boas Práticas</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.02]">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-[11px]">Autenticação & Controle de Sessão</strong>
                  <span className="text-zinc-400 text-[10px]">Tokens JWT assinados, cookies seguros e proteção contra CSRF.</span>
                </div>
              </div>

              <div className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.02]">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-[11px]">Validação Rígida de Esquemas</strong>
                  <span className="text-zinc-400 text-[10px]">Validação de tipos no backend com Zod/DTOs contra payloads malformados.</span>
                </div>
              </div>

              <div className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.02]">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-[11px]">Rate Limiting & Middlewares</strong>
                  <span className="text-zinc-400 text-[10px]">Controle de tráfego contra abuso e tratamento centralizado de exceções.</span>
                </div>
              </div>

              <div className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.02]">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-[11px]">Clean Architecture & Separação</strong>
                  <span className="text-zinc-400 text-[10px]">Rotas, Controllers, Services e Repositories desacoplados e testáveis.</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'data' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-emerald-400 font-semibold flex items-center gap-1.5">
                <Database size={14} />
                <span>Bancos de Dados & Modelagem</span>
              </span>
              <span className="text-[11px] font-mono text-zinc-500">SQL & NoSQL</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-400 uppercase tracking-wide">Relacional</span>
                <p className="text-white font-semibold text-xs font-sans">PostgreSQL & SQL</p>
                <p className="text-[10px] text-zinc-400 font-sans">Normalização, chaves estrangeiras, índices e integridade ACID.</p>
              </div>

              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-400 uppercase tracking-wide">Documental</span>
                <p className="text-white font-semibold text-xs font-sans">Firestore & MongoDB</p>
                <p className="text-[10px] text-zinc-400 font-sans">Coleções estruturadas, regras de segurança granulares e sincronização.</p>
              </div>

              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-400 uppercase tracking-wide">Algoritmos</span>
                <p className="text-white font-semibold text-xs font-sans">Memória & Ponteiros (C)</p>
                <p className="text-[10px] text-zinc-400 font-sans">Estruturas de dados em baixo nível com complexidade logarítmica O(log n).</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer link to Resumind presentation */}
      <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-zinc-400 font-mono text-[11px]">
          <Layers size={13} className="text-emerald-400" />
          <span>Veja a arquitetura aplicada no Resumind</span>
        </div>

        <button
          onClick={onOpenResumind}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs transition-all cursor-pointer group"
        >
          <span>Abrir Resumind</span>
          <ArrowRight size={13} className="text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}

# Plano de Redesign: Painel Tecnológico & Módulos Dedicados

Reformulação completa da arquitetura visual e de navegação do portfólio de **Aldemir Sales**, migrando do layout Bento assimétrico (que causava distorções e buracos ao filtrar) para um **Painel de Controle Tecnológico Simétrico (Tech Command Console)** com **Abas e Visualizações Dedicadas por Módulo**.

---

## 1. Diagnóstico dos Problemas Atuais
- **Colapso ao filtrar**: Ao alternar as opções superiores, cards eram simplesmente ocultados via classes CSS (`hidden`), quebrando os spans do grid (`col-span-2`, `col-span-3`) e deixando lacunas vazias e desalinhamentos desarmônicos.
- **Assimetria e alturas desiguais**: Cards com tamanhos e alturas aleatórias geravam sensação de desordem visual e falta de acabamento de engenharia.
- **Falta de contraste e identidade tech pura**: Excesso de elementos genéricos em vez de um acabamento de alta precisão em preto, grafite e cinza com telemetria e arquitetura de software real.

---

## 2. Solução Proposta

### A. Navegação por Abas com Telas Dedicadas (Zero Buracos)
Cada módulo no cabeçalho terá sua própria visualização dedicada e ergonomicamente calibrada:
1. **Painel Geral (Console Tech)**: Visão unificada em **3 colunas verticais simétricas** perfeitamente alinhadas:
   - **Coluna 1 (Identidade & Stack)**: Card de Perfil com foto tech e status ativo + Matriz de Tecnologias (Back-end, Dados, Web) + Micro-telemetria do sistema.
   - **Coluna 2 (Projetos em Destaque)**: Card principal do **Resumind** (Full Stack, IA, métricas e botão de inspeção) + Card do **Sistema em C** (estruturas, busca binária e baixo nível).
   - **Coluna 3 (Trajetória & Conexões)**: Linha do tempo acadêmica (ADS UniCesumar) + Certificações & Formação + Bloco de Contato Direto & Redes.
2. **Módulo Resumind (Full Stack & IA)**:
   - Apresentação técnica imersiva do Resumind, especificações de microsserviços, pipeline de IA, métricas de performance e botão para abrir a galeria com as 7 capturas reais do produto.
3. **Módulo Arquitetura de Software**:
   - Diagrama interativo de arquitetura (`BentoArchitecture`), fluxo de dados, padrão de APIs RESTful, camadas de segurança e banco de dados relacional.
4. **Módulo Sistemas & C**:
   - Engenharia de baixo nível, alocação de memória, structs, algoritmos de ordenação e busca binária no Sistema de Gerenciamento de Livros.
5. **Módulo Perfil & Contato**:
   - Bio detalhada, formação em Análise e Desenvolvimento de Sistemas, certificados, canais de contato com botão direto de cópia de e-mail e links verificados para GitHub e LinkedIn.

### B. Paleta de Cores e Estética "Preto / Cinza / Tecnologia"
- **Fundo & Superfícies**: Preto profundo (`#08090C`, `#0B0D12`), grafite escuro (`#13161F`, `#1A1E29`) e bordas cirúrgicas com traço fino (`border-white/[0.08]` e `border-zinc-800`).
- **Acentos Tecnológicos**: Cinzas metálicos (`text-zinc-300`, `text-zinc-400`), acentos em ciano/esmeralda para LEDs de status e indicadores de compilação/latência.
- **Tipografia & HUD**: Numeração técnica de módulos (`[MOD_01]`, `[MOD_02]`), rótulos monospace limpos, sem pílulas coloridas infantis ou referências a comandos Linux.

---

## 3. Plano de Implementação

### Passo 1: Refatoração do `src/App.tsx`
- Substituir a filtragem destrutiva por renderização condicional de abas dedicadas (`'overview' | 'resumind' | 'architecture' | 'lowlevel' | 'about'`).
- Estruturar o **Painel Geral** em grid simétrico de 3 colunas de mesma proporção com alturas consistentes.
- Adicionar cabeçalho de navegação estilo Command Bar com indicador de aba ativa, status de disponibilidade e links de contato.

### Passo 2: Criação dos Componentes de Módulos Dedicados
- `OverviewModule.tsx`: As 3 colunas simétricas do painel principal de controle.
- `ResumindModule.tsx`: Showcase ampliado com métricas, fluxo de ponta a ponta e acesso rápido ao modal de imagens reais.
- `LowLevelModule.tsx`: Visão dedicada de algoritmos em C e engenharia de software com visual tech.
- `AboutContactModule.tsx`: Percurso profissional, UniCesumar, certificados e integração com cópia de e-mail.

### Passo 3: Ajustes Estéticos e Anti-Slop
- Remoção total de caixas pílula estáticas.
- Alinhamento de cantos, paddings e proporções matemáticas precisas.
- Paleta preto/cinza rigorosa com toques sutis de luz para criar profundidade de console tecnológico.

### Passo 4: Verificação & Compilação
- Executar `compile_applet` para garantir compilação TypeScript e Vite sem erros.

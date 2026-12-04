# Baremaximum

Estúdio audiovisual pessoal programável por IA, com **Remotion + React/TypeScript + Three.js**. Projeto novo e independente: não é fork, migração ou atualização do BareMinimum.

**Meta:** vídeos bonitos, originais e editáveis em poucos minutos quando a complexidade permitir. Qualidade visual antes de infraestrutura. Low-poly refinado, tipografia cinética, geometria premium, visualizações educativas e motion design; fotorrealismo não é requisito.

## Começar
1. Abra a pasta vazia dedicada ao Baremaximum no Codex e use [Prompt 01 — integração](orchestration/prompts/01-integration.md). Ele sincroniza esta main e verifica o ambiente, sem executar missão.
2. Use [Prompt 02 — execução](orchestration/prompts/02-execution.md) para executar a missão apontada por [CURRENT](orchestration/missions/CURRENT.md).
3. Ao trocar de conversa do ChatGPT, use [Prompt 03 — sucessão](orchestration/prompts/03-orchestrator.md). O repositório é a memória do projeto.

## Estado inicial
A estrutura e a cena-fonte de teste estão publicadas. **Ainda não existe instalação validada, lockfile, MP4 renderizado ou CI**. A MAX-000 instala a stack oficial, valida o seed e entrega um filme real de 20 s. Não apresentar a cena-fonte como vídeo concluído. A documentação de comandos operacionais será atualizada com os comandos realmente testados.

- [Arquitetura](orchestration/ARCHITECTURE.md) · [Direção visual](orchestration/STYLE-BIBLE.md) · [Roadmap](orchestration/ROADMAP.md) · [Estado](orchestration/STATUS.md)
- [Regras de manutenção](AGENTS.md) · [Skill de produção](.agents/skills/baremaximum-video/SKILL.md) · [Teste visual fixo](benchmarks/PREMIUM-20.md)
- src/ contém seed TSX nativo; projetos e componentes de produção crescerão conforme resultados reais. public/local/ e out/ são locais e ignorados.

Uso exclusivamente pessoal; repo público não implica licença de redistribuição de dependências, fontes, modelos ou mídia. Não há serviço pago obrigatório, contas de terceiros, SaaS, motor gráfico próprio ou editor próprio planejados como pré-requisitos.

## Direção artística e acervo de referência
A [Skill artística](.agents/skills/baremaximum-art-direction/SKILL.md) complementa a produção desde MAX-000: decupagem, luz, materiais, tipografia e revisão. [Acervo TubeMakers](references/tubemakers/README.md) contém auditoria, inventário e importador para os pacotes originais, separados do runtime; nenhum segundo motor é obrigatório. Os binários só estarão no clone após importação local.

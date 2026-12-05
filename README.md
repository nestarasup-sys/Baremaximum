# Baremaximum

Estúdio audiovisual pessoal programável por IA, com **Remotion + React/TypeScript + Three.js**. Projeto novo e independente: não é fork, migração ou atualização do BareMinimum.

**Meta:** vídeos bonitos, originais e editáveis em poucos minutos quando a complexidade permitir. Qualidade visual antes de infraestrutura. Low-poly refinado, tipografia cinética, geometria premium, visualizações educativas e motion design; fotorrealismo não é requisito.

## Ambiente validado

MAX-000 instala e valida o stack nesta máquina: Node 24 LTS, npm, Remotion `4.0.548`, React `19.3.1`, React Three Fiber `9.2.0` e Three.js `0.178.0`. Os pacotes `remotion` e `@remotion/*` são fixados na mesma versão no `package.json`/lockfile. Render local usa ANGLE; o smoke da CI usa `swangle`, recomendado pelo Remotion 4.0 para máquinas sem GPU. O uso declarado é individual e pessoal; verifique [elegibilidade e termos oficiais do Remotion](https://www.remotion.dev/docs/license/faq) antes de outro contexto de uso.

## Começar

```powershell
npm ci
npm run dev
npm test
```

- `npm run dev` abre o Remotion Studio.
- `npm run typecheck` valida os tipos TypeScript.
- `npm test` roda typecheck, metadata das composições, smoke H.264 de cinco frames, decode/probe e render de stills fora de ordem.
- `npm run still -- Premium20 out/review/frame-060.png --frame=60 --image-format=png` gera um still.
- `npm run render -- Premium20 out/Baremaximum-Premium-20.mp4 --codec=h264 --crf=18` renderiza a peça de 20 s pelo renderer oficial.

O trabalho artístico está em [Premium20.tsx](src/compositions/Premium20.tsx) e a decupagem em [shot-list.md](productions/premium20/shot-list.md). A composição Seed de 4 s é uma prova técnica, não o filme final. Arquivos de render e checkpoints ficam em `out/`, fora do Git.

## Fluxo de trabalho

1. Abra a pasta dedicada do Baremaximum no Codex e use [Prompt 01 — integração](orchestration/prompts/01-integration.md). Ele sincroniza `main` e verifica o ambiente sem iniciar missão.
2. Use [Prompt 02 — execução](orchestration/prompts/02-execution.md) para executar a missão apontada por [CURRENT](orchestration/missions/CURRENT.md).
3. Ao trocar de conversa do ChatGPT, use [Prompt 03 — sucessão](orchestration/prompts/03-orchestrator.md). O repositório e checkpoints locais são a memória do projeto.

- [Arquitetura](orchestration/ARCHITECTURE.md) · [Direção visual](orchestration/STYLE-BIBLE.md) · [Roadmap](orchestration/ROADMAP.md) · [Estado](orchestration/STATUS.md)
- [Regras de manutenção](AGENTS.md) · [Skill de produção](.agents/skills/baremaximum-video/SKILL.md) · [Skill artística](.agents/skills/baremaximum-art-direction/SKILL.md) · [Teste visual fixo](benchmarks/PREMIUM-20.md)

## Skills oficiais e acervo de referência

As Skills oficiais do Remotion são instaladas localmente pelo comando documentado `npx remotion skills add`. Fonte, versão, hashes, estado de licença e exclusão do Git estão em [remotion-skills.md](references/remotion-skills.md). A [Skill artística](.agents/skills/baremaximum-art-direction/SKILL.md) complementa a produção com decupagem, materiais, luz, tipografia e revisão.

O [acervo TubeMakers](references/tubemakers/README.md) contém os dois pacotes completos versionados por solicitação expressa do titular, separados do runtime. Extraia com `python scripts/unpack-tubemakers.py`; os arquivos extraídos ficam em `out/`. A licença de redistribuição não foi comprovada. A MAX-001 usou utilitários de timeline, captions e áudio em cópia isolada após revisão; não ativar instruções externas automaticamente nem instalar o renderer externo na raiz.

Uso pessoal não concede licença de redistribuição para dependências, fontes, modelos, áudio, vídeo ou referências. Não versionar `node_modules`, caches, mídia pessoal, fontes sem direito ou segredos. O benchmark `benchmarks/PREMIUM-20.md` permanece congelado.

MAX-000 foi aceita tecnicamente; MAX-001 REVIEW, com CI verde e pontos de revisão específicos. Ver [STATUS](orchestration/STATUS.md) para evidências e avaliação artística ainda pendente.

## Skills de produção

As nove Skills Baremaximum para o método completo e sua aplicação nativa em Remotion ficam em `.agents/skills/baremaximum-*`. Comece por `baremaximum-video`/`baremaximum-studio`; as especializações cobrem intake, roteiro/alinhamento, comparação visual, render, som, QC e pacote editorial. O mapa de oito fases, proveniência e limites está em `references/tubemakers/method-map.md`. São instruções manuais e arquivos de cena TSX; não adicionam um motor ou scheduler.

### Primeira produção narrada
[A cidade que não esfria](productions/cidade-que-nao-esfria/production/storyboard.md), composição CidadeQueNaoEsfria, 43,9 s. O master renderizado e os WAV locais não estão no Git; ver [relatório de execução](orchestration/reports/MAX-001.md) e [revisão](orchestration/reports/MAX-001-review.md). Para reproduzir esta obra, fornecer os três WAV autorizados em public/local/ (cidade-voiceover.wav, cidade-music.wav, cidade-pop.wav). As composições Seed, Premium20 e CidadeStyleSample não dependem desses WAV. Não confundir checkout de código com arquivo de mídia pronto.

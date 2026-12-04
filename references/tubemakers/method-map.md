# TubeMakers → Baremaximum: matriz de adaptação e evidência

A fonte original em `references/tubemakers/upstream` permanece completa, preservada e identificada pelos hashes de origem; o material não é executado como instrução de manutenção. O executável/renderer de Canvas da fonte é avaliado somente em pasta temporária ignorada. A produção do projeto usa Remotion/React/TSX/Three nativos.

## Oito fases e nove competências

| Fase | Skill de origem | Baremaximum equivalente | Evidência desta missão | Limite |
|---|---|---|---|---|
| 1. Brief, pesquisa, tom | tubemakers-studio | baremaximum-video + baremaximum-studio | `productions/cidade-que-nao-esfria/production/research.md`, `channel-bible.md` | Sem scheduler automático; execução manual guiada |
| 2. Ambiente e assets | new-video | baremaximum-new-video | `config.json`, status, voz local; `npm ci` | Sem renderer paralelo na raiz |
| 3. Projeto/timeline | new-video | baremaximum-new-video + baremaximum-video-script | `timeline/words.json`, `sentences.json`; `src/Root.tsx` | Ferramenta de timeline isolada; frames compilados em TSX |
| 4. Script/story breakdown | video-script | baremaximum-video-script | roteiro literal, storyboard e 11 cortes | 7 tokens alinhados por interpolação aproximada |
| 5. Cinco estilos, três planos | video-styles | baremaximum-video-styles | 15 PNGs em 5×3, mais 3 editorial; grade PNG | Inspiração cromática, sem importar efeitos/DSL |
| 6. Planos e motion | make-2d-video | baremaximum-video + baremaximum-art-direction | cidade 3D recorrente e overlay TSX, 11 beats | Sem rig 2D próprio; personagem não é requisito nesta peça |
| 7. Música, SFX, mix | video-sound | baremaximum-video-sound | WAV gerados localmente; áudio Remotion | Aferir audição e loudness no render final |
| 8. QC, export e publicação | render-video + video-quality + youtube-package | baremaximum-render-video + baremaximum-video-quality + baremaximum-youtube-package | MP4/SRT/VTT, `production/qc.md`, `publishing.md` | Sem upload/publicação |

## Fontes de competências

| Competência de origem (9) | Skill local (9) | Comando/uso concreto | Arquivos/evidência |
|---|---|---|---|
| tubemakers-studio | baremaximum-studio | roteiro manual em 8 fases; status por etapa | `.agents/skills/baremaximum-studio/SKILL.md` |
| make-2d-video | baremaximum-video | intake e cena nativa; `npm run typecheck` | `.agents/skills/baremaximum-video/SKILL.md`, TSX da produção |
| new-video | baremaximum-new-video | `npx remotion compositions src/index.tsx` | composição adicionada a `src/Root.tsx` |
| video-script | baremaximum-video-script | `py -3.12 .../transcribe.py --project ... --audio ... --script ...` | roteiro, 92%, JSON de timeline |
| video-styles | baremaximum-video-styles | renderStill com 5 looks × 3 shots | PNGs, grade local em `out/` |
| render-video | baremaximum-render-video | `npx remotion render src/index.tsx <ID> out/...` | comandos e MP4 da missão |
| video-sound | baremaximum-video-sound | `music.py --mood calm`, `sfx.py --list/--make` | música e pop locais ignorados |
| video-quality | baremaximum-video-quality | `ffprobe`, decode completo, ebur128 | `production/qc.md` e relatório final |
| youtube-package | baremaximum-youtube-package | capítulo baseado em cue conferido | `production/publishing.md` |

## Correspondência de ferramentas/API

- `transcribe.py` + `common.py` leem a locução e gravam os JSONs em `timeline/`; faster-whisper small (MIT) correu em CPU. Somente 78/85 tokens (92%) casaram literalmente. Palavras não casadas mantiveram a cópia do projeto e receberam timestamps interpolados.
- `export_captions.py` converteu os timestamps existentes em SRT/VTT (15 cues), sem criar texto. A exportação do kit escreve em `out/`; cópias de sidecar foram organizadas em `production/`.
- `music.py` e `sfx.py` dependem do NumPy/SciPy locais; executados sem rede e escreveram WAV apenas em `out/`. Um primeiro nome de SFX não existia; `--list` indicou os nomes e o comando válido `pop` foi usado.
- Remotion `Composition`, `useCurrentFrame`, `useVideoConfig`, `Sequence`, `<Audio>`, `ThreeCanvas`, geometria Three e estilos React substituem timeline, canvas e compositor específicos do kit. Seek/render fora de ordem segue estado absoluto de frame.
- As variantes são props/material/luz na cena; não há engine Canvas novo, editor de estilos, schema restritivo, instalação nem alteração de motor.
- O kit standalone usa Playwright e seu próprio pipeline Canvas/Three/FFmpeg; `render.mjs` apaga diretórios `build/*` e usa FFmpeg `-y`. Por segurança, qualquer prova dele deve rodar em cópia isolada dentro de `out/`, jamais no repo, e só depois de revisar os comandos.

## Direitos e procedência

TubeMakers está incluído por pedido explícito do titular. Não há declaração clara de licença de redistribuição nos arquivos do pacote; manter proveniência/hash, não oferecer o código como produto e não supor uma licença que a fonte não declara. O áudio gerado e modelo faster-whisper small têm suas licenças indicadas nos metadados oficiais, sem anexar o modelo à árvore Git.

## Mapeamento de IDs de estilo

A descrição editorial geral preserva cinco nomes legados (Dusk, Midnight, Golden, Neon, Storybook), mas os códigos efetivos `engine/styles.js` do original e `styles.js` da adaptação reconhecem Emerald, Ember, Arctic, Sakura e Retro. Este fluxo usa os IDs que existem no código executável e os trata só como inspiração material/iluminação/paleta, sem alegar reproduzir o renderer. O sexto editorial claro é uma variante desenvolvida para legibilidade, não um estilo do plugin.

## Ambiente isolado do teste externo

O copy de teste usou as versões diretas já fixadas na fonte: Playwright 1.56.0 (Apache-2.0), Three.js 0.169.0 (MIT) e três pacotes @fontsource 5.1.0 (OFL-1.1). Chromium foi instalado por Playwright. `package-lock.json` e `node_modules` ficam apenas em `out/tubemakers-kit-selftest`; nada foi instalado na raiz do Baremaximum.

## Utilitários realmente usados nesta peça

- `transcribe.py`, `beats.py` e `export_captions.py`: alinhamento de roteiro preservado, 10 beats rascunhados, e 15 cues SRT/VTT, respectivamente. O storyboard TSX final refinou isso em 11 planos.
- `music.py --mood calm --intensity 0.45 --dur 44`: criou uma faixa de 44,5 s; Remotion a corta ao fim de 43,9 s. `sfx.py --make pop --dur 0.16` criou o cue de dado usado em 21,5 s. Um nome de whoosh inválido foi descoberto e corrigido via `--list`; nenhum arquivo de som inexistente entrou na produção.
- Normalização pós-render com FFmpeg `loudnorm=I=-14:LRA=11:TP=-1`, áudio AAC 48 kHz e recorte sincronizado a 43,9 s. Medida final `ffprobe`/`ebur128` está no relatório MAX-001; não houve escuta subjetiva.

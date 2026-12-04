# Arquitetura inicial — aproveitar, não reinventar

## Decisão
Remotion executa timeline, composição React/CSS, preview e export. Three.js com React Three Fiber e @remotion/three ThreeCanvas oferece 3D sincronizado ao frame. Código nativo TSX é a linguagem criativa; React é componente, não formato obrigatório de dados. SVG/CSS/Canvas são recursos de cena, não barramento universal. FFmpeg/ffprobe externos apenas quando úteis para áudio, mídia, diagnóstico e QA. Não adicionar Blender, Motion Canvas, motores extras, banco, servidor, agentes internos ou GUI própria antes de prova de necessidade.

Fluxo: pedido → roteiro/shot list/style frames → composição TSX e assets → Remotion Studio / still → revisão → renderMedia/CLI oficial → MP4 + inspeção. Cena usa useCurrentFrame e useVideoConfig; Sequence muda tempo local explicitamente. ThreeCanvas requer width/height; dentro dele não usar DOM div (Sequence layout none se aplicável). Animar mesh, luz, material e câmera por valor absoluto do frame, não useFrame acumulativo; camera fixa por padrão e movimentar objeto por intenção. Asset load precisa esperar renderer oficialmente, sem setTimeout arbitrário. Deterministic random/seed; evitar rede no render.

## Estrutura inicial e futura
- src/index.tsx: entrada registerRoot.
- src/Root.tsx: registro de compositions; não constranger autoria.
- src/compositions/Seed.tsx: 4s prova de integração, não filme final; pode ser refinada durante MAX-000.
- src/compositions/ e productions/ (quando úteis): obras originais e scene components, cada projeto livre.
- src/components/ ou src/looks/ somente quando técnica repetida justifica extrair; não forçar componente para tudo.
- public/: assets pequenos autorizados e versionados; public/local/ privado, referências com staticFile e paths claros.
- out/: renders, stills, contatos, logs, checkpoints; fora do Git.
- .agents/skills/: Skill própria + oficial instalada se viável; instruções de produção, não engine.
- orchestration/: estado e missões; benchmarks/: pedido fixo.

Node LTS compatível, npm e package-lock.json (MAX-000 escolhe e registra versões). Todos remotion e @remotion/* mesma versão exata; React/react-dom/R3F/Three/drei (opcional) respeitam peer dependencies. Não usar --force/--legacy-peer-deps para ocultar conflito. Usar template Three oficial em pasta temporária isolada como referência, sem sobrescrever repo. CLI angle recomendado pelo upstream para Three; testar backend real no host, não prometer GPU. Studio nativo antes de Studio próprio. Não criar pipeline PNG→FFmpeg custom se renderer oficial resolve.

## Fontes oficiais consultadas 04/12/2026
- https://www.remotion.dev/docs/three e https://www.remotion.dev/docs/three-canvas — integração oficial, sincronismo por frame, ANGLE.
- https://www.remotion.dev/docs — template e criação; https://www.remotion.dev/docs/agents/skills — Skills oficiais (preferir instalação no projeto, não global).
- https://www.remotion.dev/docs/upgrading — versões alinhadas.
- https://www.remotion.dev/docs/license/faq e https://www.remotion.dev/docs/terms — elegibilidade individual e condições da versão; verificar antes de instalar, não supor redistribuição.
- https://www.remotion.dev/docs/renderer/render-frames — APIs de render; https://www.remotion.dev/docs/studio — Studio existente.
- https://threejs.org/docs/ — APIs nativas de geometria/material/luz; verificar versão instalada.
- https://ffmpeg.org/ffprobe.html — QA de mídia.

Estas fontes confirmam capacidades, não prova de que seed compila/rende nem desempenho local. Nada instalado nesta preparação.

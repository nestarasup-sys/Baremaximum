# TubeMakers — fontes completas preservadas

O titular autorizou expressamente o armazenamento dos dois pacotes completos no Baremaximum em 04/12/2026. A missão MAX-001 parte destas fontes, não de uma versão resumida. Preservar atribuição a GrowKaz e à adaptação TubeMakers Studio Pro, sem alterar os arquivos originais. Repositório público; os próprios README dos pacotes informam ausência de licença explícita de redistribuição. A publicação solicitada pelo titular não comprova direitos de terceiros; não atribuir nova licença, vender, retirar autoria ou pressupor direito de redistribuição de derivados.

| Arquivo original recebido | Cópia integral no Git | Bytes | SHA-256 |
|---|---|---:|---|
| tubemakers (1).plugin | [upstream/tubemakers.plugin](upstream/tubemakers.plugin) | 118956 | 086c6c07232b3e7b313e7296ca3d6264b4c0c2441315715ea387fc58a899682a |
| TubeMakers-Codex (1).zip | [upstream/TubeMakers-Codex.zip](upstream/TubeMakers-Codex.zip) | 131651 | dcbea6b2eb09d15b5de703748ee77b073539679cf4fab5f62b428e3a10614187 |

Os dois objetos Git têm hashes idênticos aos arquivos locais recebidos. Ambos passaram CRC ZIP. O original tem 61 entradas (43 arquivos e 18 diretórios); a adaptação tem 53 arquivos. Não são motores iguais byte a byte entre original e adaptação: o adaptado inclui dois scripts novos, QC/legendas, modificações em ferramentas e render e nove Skills. Não confundir com as três embalagens adaptadas anteriores.

## Abrir no Codex
Depois de git pull/merge --ff-only, executar:
    python scripts/unpack-tubemakers.py
(Windows: py -3 se necessário). O comando verifica SHA-256 dos dois pacotes, lê 96 arquivos em out/tubemakers-source/original e out/tubemakers-source/codex, não executa código, não sobrescreve conteúdos divergentes e não ativa Skills externas automaticamente. Teste isolado do orquestrador: primeira extração 96 novos, segunda 96 idênticos e 0 novos; conflito rejeitado e preservado. Não é teste do renderer.

O importador anterior continua compatível para os cinco anexos antigos, mas não é necessário para MAX-001. Não copiar a pasta extraída para a raiz ou colocar kit externo no node_modules da stack Remotion. Use os documentos e código como referência verificável; para experimentar o kit existente, use workspace descartável isolado, leia seus comandos e verifique dependências e segurança primeiro. A MAX-001 deve fazer a adaptação funcional completa do método para o fluxo de produção atual, sem inventar um terceiro motor.

- [Mapa fiel das fontes e do fluxo](WORKFLOW-MAP.md)
- [Auditoria anterior, histórica](AUDITORIA-TUBEMAKERS.md)
- [Missão MAX-001](../../orchestration/missions/MAX-001.md)

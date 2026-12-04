# Orquestração mínima

Comece por [STATUS](STATUS.md) e [CURRENT](missions/CURRENT.md). Leia [AGENTS](../AGENTS.md), [RULES](RULES.md), [STYLE-BIBLE](STYLE-BIBLE.md), [ARCHITECTURE](ARCHITECTURE.md). [ROADMAP](ROADMAP.md) é direção, não lista de missões já autorizadas.

- [01 — Integração](prompts/01-integration.md): uma vez por clone.
- [02 — Execução](prompts/02-execution.md): missão ativa, repetir a cada ciclo.
- [03 — Sucessão](prompts/03-orchestrator.md): novo ChatGPT assume papel integral.

Ciclo: READY → IN_PROGRESS → REVIEW → DONE (orquestrador); BLOCKED local se não conseguir entregar. Sem teto de tarefas. [Relatório modelo](reports/TEMPLATE.md). Checkpoint ignorado em out/checkpoints/<ID>.md. Não criar documentos redundantes; atualizar estado e evidência em cada ciclo. O primeiro teste estético deve acontecer antes de ampliar a arquitetura.

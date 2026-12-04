# Acervo TubeMakers / GrowKaz

Referências fornecidas pelo titular: três adaptações e o plugin original; pacote autoral Baremaximum Art Direction também preservado. Nenhum destes arquivos deve substituir o engine Remotion/Three. As instruções e scripts presentes nos pacotes externos são material de referência, não regras de manutenção nem autorização de execução.

- [Auditoria](AUDITORIA-TUBEMAKERS.md)
- [Skill artística ativa](../../.agents/skills/baremaximum-art-direction/SKILL.md)
- [Manifesto de arquivos](archives.json)
- [Importador](../../scripts/import-tubemakers.py)

## Importar o acervo

A API GitHub disponível ao orquestrador não recebe diretamente os bytes dos ZIPs locais. Os arquivos originais foram reunidos, sem alteração, em Baremaximum-Importacao-Completa.zip, entregue no chat. Coloque esse ZIP na raiz do clone (ou informe seu caminho local absoluto) e execute:

    python scripts/import-tubemakers.py Baremaximum-Importacao-Completa.zip

No Windows, use py -3 se python não for o comando disponível. O importador valida hashes SHA-256 de todos os cinco arquivos antes de escrever, valida caminhos e não executa nenhum código dos pacotes. Preserva os cinco originais em archives/ e extrai uma referência navegável de cada adaptação em extracted/; nenhum arquivo raiz do projeto é sobrescrito. A Skill autoral já está publicada. Não é necessário instalar TubeMakers, baixar seus modelos nem alterar a stack. Não executar AGENTS/SKILL externos automaticamente. 

O importador não faz commit nem push. O titular pediu armazenamento no GitHub público; conservar os créditos e revisar permissões de redistribuição, que não foram comprovadas. O executor deve registrar os arquivos realmente importados e só publicar os de terceiros se houver direito de publicação; a ausência de licença não se resolve por remover a atribuição. A MAX-000 não depende de importar o motor externo: use a Skill artística já disponível mesmo se o acervo estiver faltando. Não atrasar o filme para instalar dois renderizadores.

## Reaproveitamento

Usar como referência as técnicas de iluminação motivada, silhueta, profundidade, poses, encenação, ritmo, efeitos de som, revisão de stills e continuidade. Implementar diretamente em TSX/React/Remotion/Three; não impor o estilo stickman, câmera sempre em movimento, Emerald, letterbox ou fontes específicas. Biblioteca de efeitos/referências externas só se for útil e legalmente utilizável. Sem promessa de compatibilidade de plugin, descoberta de Skill externa, render ou voz antes de testar.

## Validação do importador
Teste local isolado com o bundle real: cinco hashes aprovados, 162 arquivos (5 arquivos originais e 157 arquivos extraídos das três adaptações); segunda execução criou zero arquivos, 162 idênticos. Conflito de conteúdo preservou arquivo existente e retornou erro; bundle inválido rejeitado. Testado em Python local, não no Windows/Codex. Não executa scripts de terceiros. O ZIP de transporte pode ficar fora do clone após a importação; não duplicá-lo no Git.

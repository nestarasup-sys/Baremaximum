# Revisão, qualidade e entrega

## Antes do render integral
Renderize stills do motor que entregará o filme, usando os comandos reais do projeto. Selecione quadro inicial, momento de ação máxima, composição mais densa, transições e fechamento. Em 20 s, f60/180/300/420/540 são bons pontos iniciais, não cobertura completa. Observe 720p/1080p nativo e 360 px. Registre defeitos por shot/frame e correção concreta; por exemplo, reduzir fill, reposicionar título, ajustar roughness, alterar ângulo ou timing. Revise ao menos um defeito real ou compare duas alternativas e justifique a escolhida. Evite regenerar filme inteiro apenas para testar uma cor.

## Depois do render
Verifique arquivo real, codec, dimensão, FPS, duração e frame count via ferramentas disponíveis (ffprobe count_frames e decode quando possível). Verifique streams de áudio se pedidos, silêncio intencional, sidecars e sincronização. Veja cortes e trechos em movimento se possível; não afirmar ausência de flicker por cinco stills. Escute quando possível; áudio presente não prova qualidade. Não chamar um MP4 sem voz de narração.

## Rubrica qualitativa
0 quebrado, 1 muito fraco, 2 amador, 3 competente, 4 refinado, 5 excepcional, N/A não observado. Avalie e justifique composição/hierarquia, tipografia/legibilidade, material/luz, continuidade e identidade, variedade/ritmo (se viu movimento), factualidade (se aplicável), som (se ouviu). Separar opinião do agente da do titular. Sem autoaprovação automática por nota. Defeitos técnicos críticos devem ser corrigidos ou reportados.

## Entrega para Codex ou ChatGPT
Brief e shot list, source path/commit ou hash, assets autorizados, comandos/exit codes, stills e revisão antes/depois, MP4 e metadados, tempo setup/autoria/render/QA, hardware/backend real se conhecido, limitações. Em ChatGPT sem ambiente de execução do projeto, fornecer decupagem e código/plano reproduzível com handoff, nunca afirmar MP4 criado. No Codex, usar Remotion Studio/renderer efetivamente instalado e entregar paths locais verificados. Não expor segredos, fontes sem direito, mídia privada ou referências de terceiros no Git público.

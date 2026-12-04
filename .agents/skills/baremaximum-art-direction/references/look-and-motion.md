# Look development e movimento

## Composição
Use massas de claro/escuro, escala e alinhamento para separar sujeito e ambiente. Se tudo estiver escuro, criar recorte de luz ou fundo local mais claro. Um primeiro plano discreto, plano principal e fundo ajudam profundidade; parallax moderado só quando revela espaço. Sombras de contato ancoram o objeto, não adicionar halo aleatório. Estilos podem ser claros, escuros, coloridos, editoriais ou low-poly; coerência vem de papéis da paleta, não de uma cor obrigatória.

## Three.js nativo
Use geometria com bordas suaves quando relevante ao material (RoundedBoxGeometry ou equivalente compatível), normais corretas, escala consistente, e materiais standard/physical conforme propriedades reais. Metalness alta sem ambiente refletido costuma escurecer o objeto. Investigue iluminação de ambiente autorizada ou procedural, key ampla/aproximada, fill e rim motivados. Sombra precisa de configuração de renderer/luz/mesh e resolução adequada; aumentar shadow map indiscriminadamente custa memória e não garante penumbra suave. Teste materiais e luz em still nativo. Configure gerenciamento de cores e exposure coerentes; não empilhar tone mapping. Use bloom, AO, grain, blur, DOF apenas quando compatíveis com a versão e visualmente úteis. Uma aproximação estilizada é aceitável se descrita corretamente.

No React Three Fiber integrado ao Remotion, derive todas as transformações de frame e fps. Mudanças de posição, escala, rotação, luz e câmera devem ser determinísticas quando o render pedir frames fora de ordem. Câmera fixa é frequentemente melhor. Use movimentos de objetos, hierarquia de grupos e pivôs para contar a história. Um plano macro é obtido por enquadramento e distância/lente coerentes, não por aumentar toda a cena sem critério. Não executar hooks incompatíveis fora do contexto. Verifique APIs e peer deps reais antes de propor código. Não instalar biblioteca só por sugestão desta referência.

## Tipografia em React/CSS
Escolha família autorizada e pesos realmente disponíveis, garanta carregamento antes do still/render. Defina tamanho, tracking, line-height, baseline e contraste; evite que todos os textos tenham igual peso. Use overflow/masks para revelar texto sem quebrar shaping. Stagger de palavras ou clusters, sem separar acentos ou ligaturas de forma indevida. Ajuste layout à proporção, não faça crop cego para vertical. Preserve texto legível em 360 px; faça o título entrar, assentar e permanecer, com saídas motivadas. Legendas não são título; use apoio discreto de contraste conforme fundo, sidecar quando requerido.

## Movimento
Defina poses-chave: antecipação (se necessária), ação, desaceleração e assentamento. Use interpolate/Easing ou spring nativos com parâmetros adequados e clamp explícito quando preciso. Diferencie duração e atraso de elementos relacionados. Não tornar cada cena uma rotação, zoom ou fade. Câmera e objeto não precisam mover simultaneamente. Use pequenas pausas para enfatizar conteúdo. Evite looping artificial em vídeo linear. Partículas, gráficos e elementos didáticos devem ter função; simulações ilustrativas não são medições físicas.

## Direção por estilo
- Geometria premium: materiais com resposta distinta à luz, poucos sólidos, composição assimétrica, fundo neutro, close de detalhe e texto com espaço.
- Low-poly educativo: silhueta e escala claras, cores semânticas, ortográfica ou câmera moderada, rótulos ligados ao mecanismo, fluxo legível. Não simular precisão científica por aparência.
- Narrativa estilizada: ambientes com fontes de luz motivadas, identidade consistente dos personagens, poses legíveis, alternância de geral/detalhe/reação. Não copiar visual de terceiros.
- Editorial cinético: tipografia, contraste de escala e formas como linguagem; ritmo e hierarquia acima de decoração.

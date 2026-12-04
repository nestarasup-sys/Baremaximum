# Premium 20 — decupagem de produção

Formato congelado: 1280×720, 30 fps, 600 frames. Cortes secos em 120, 240, 360 e 480.

| Plano | Frames | Ação e ponto focal | Composição, câmera e luz | Texto / transição |
|---|---:|---|---|---|
| 01 | [0,120) | Uma placa de cerâmica clara assenta; o aro paira próximo à borda superior. | Geral assimétrico, peça à direita e vazio à esquerda. Câmera fixa, luz ampla quente e recorte frio leve. | “Menos ruído.” entra curto e descansa. Corte pela circularidade do aro. |
| 02 | [120,240) | Close do disco gravado; o aro inclina poucos graus enquanto o disco cresce no quadro. | Escala macro pelo objeto, foco à esquerda e texto à direita. Fundo azul-petróleo, key quente e fill frio. | “Mais intenção.”; corte para vista de três formas separadas. |
| 03 | [240,360) | Placa, aro e disco se movem em tempos diferentes, organizando uma diagonal com pausas. | Hierarquia por escala e distância; câmera fixa. Fundo verde mineral pálido. | “Forma. / Luz. / Ritmo.” em três linhas, cada linha permanece legível. |
| 04 | [360,480) | Aro, disco e placa convergem num conjunto equilibrado, sem girar em órbita. | Reframe por deslocamento independente de objetos; fundo areia fria, luz lateral e sombra no conjunto. | “Tudo em equilíbrio.” entra após a aproximação e fica em hold. |
| 05 | [480,600) | O conjunto reduz a escala e se acomoda à direita; movimento termina cedo para um hold estável. | Composição escura, wordmark à esquerda, formas discretas à direita, luz de borda quente. | “Baremaximum” e “Motion, designed by code.”; sem fala nem legenda redundante. |

## Style bible

- Editorial minimalista: fundo mineral com gradientes locais suaves, alto espaço negativo, tipografia Arial/sans-serif disponível no host.
- Branco quente e grafite nas cenas clara/escura; acento latão fosco e aço azulado para distinguir placa, disco e aro.
- A placa usa geometria arredondada, roughness alta o suficiente para ler como cerâmica acetinada; o aro e o disco recebem highlights de metal acetinado sem alegar vidro ou reflexo HDRI.
- ThreeCanvas usa luz ambiente, key quente, fill frio e ponto de apoio. Não há asset externo, fonte paga, voz ou som.
- Movimento determinístico calculado por frame local; objetos carregam a ação com easing e assentamento. Câmera fixa em todos os planos, enquadramentos variam por escala e colocação.

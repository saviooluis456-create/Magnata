# 07 — Módulo de Cor nível DaVinci Resolve

## 1. Pipeline de cor (a base de tudo)

1. **Decodificação** com a maior profundidade disponível (10 bits HEVC/ProRes, 12 bits ProRes RAW/BRAW quando o aparelho suportar).
2. **Detecção do espaço de entrada** por metadados e análise da imagem: Rec.709, sRGB, Display P3, Rec.2020, HLG, PQ, Dolby Vision 8.4 (iPhone), **Apple Log / Apple Log 2**, Samsung Log, S-Log3, V-Log, C-Log2/3, LogC3/LogC4, N-Log, F-Log/F-Log2, D-Log, GoPro Protune, RED Log3G10, BMD Film Gen5, e o que o usuário escolher manualmente.
3. Conversão para o **espaço de trabalho**: **DaVinci Wide Gamut/Intermediate**, **ACEScct** ou **Rec.709 Gamma 2.4** (modo simples). Tudo em **float 16 bits** (32 bits na exportação final quando o aparelho aguentar).
4. **Grade** (árvore de nós).
5. **Transformação de saída** (DRT com tone mapping e gamut mapping): Rec.709/sRGB, P3-D65, Rec.2020 PQ (HDR10, 1000/4000 nits), HLG, Dolby Vision (com trims), HDR10+.
6. **Exibição** na tela do aparelho com gerenciamento de cor do sistema (EDR no iPhone, HDR no Android), e saída limpa para monitor externo.

Implementação: **OCIO 2** + configurações ACES 2.0 e DWG; todos os shaders gerados a partir do grafo de nós e compilados (Metal/Vulkan), com LUT 3D 65³ na exportação para aparelhos fracos.

## 2. Árvore de nós
- Nós **seriais**, **paralelos**, **Layer Mixer** (com modos de mesclagem), **Splitter/Combiner** (canais RGB), **nó de saída externa (Outside)**, **Key Mixer**, **nó composto**, **nós compartilhados**, **grupos** (pré-clipe, clipe, pós-clipe, timeline), **nós fixos** (início/fim de todos os clipes), **timeline grade**.
- Cada nó tem: rótulo, cor, ligar/desligar, opacidade (key output gain), entrada/saída de **alfa** e **key**, **espaço de cor por nó** (trabalhar um nó em Lab, HSV, YUV, Log ou Linear).
- Interface: canvas com pinça/arraste, adicionar nó por botão ou gesto (deslizar para a direita no nó = serial, para baixo = paralelo), **reordenar arrastando**, **minimapa**.
- **Modo simples** (para iniciantes): uma pilha linear de "camadas de cor" (Balanço → Exposição → Look → Vinheta), que por baixo é uma árvore de nós comum. Pode ser expandida para o modo nós a qualquer momento.

## 3. Ferramentas primárias
- **Rodas Lift / Gamma / Gain / Offset** com trackball (arrastar com um dedo, **dois dedos = ajuste fino**), anel de luminância, **valores YRGB numéricos editáveis**, reset por roda.
- **Barras** (Y, R, G, B por zona) e **Log wheels** (Shadow/Midtone/Highlight/Offset com Low/High Range).
- **Controles globais**: Temperatura, Tint, Contraste, Pivô, Mid/Detail, Color Boost, Sombras, Realces, Saturação, Matiz, Lum Mix, **Exposição em stops**.
- **Paleta HDR**: zonas Black, Dark, Shadow, Light, Highlight, Specular + Global, com zonas personalizadas, exposição, saturação e falloff por zona.
- **Controles fotométricos estilo Baselight** (Base Grade): exposição, balanço em Kelvin, "flare", contraste, cor perceptual.
- **Color Warper** Hue-Sat e **Chroma-Luma** com grade de pontos (arrastar com o dedo deforma a cor; pins fixam).
- **Curvas**: Custom YRGB, Hue vs Hue, Hue vs Sat, Hue vs Lum, Lum vs Sat, Sat vs Sat, Sat vs Lum, **conta-gotas** (tocar na imagem cria o ponto certo na curva).
- **RGB Mixer**, **Balanço automático**, **Auto Color**, **Shot Match**, **Color Match com cartão** (ColorChecker detectado pela câmera do celular).
- **Redução de ruído temporal e espacial** e **motion blur** por nó.

## 4. Isolamento (secundárias)
- **Qualificador** HSL, RGB, Luma e **3D** (traçar com o dedo sobre a imagem), conta-gotas +/−, **Matte Finesse** completo (clean black/white, blur, shrink/grow, denoise da chave), visualização em destaque.
- **Power Windows**: retângulo, círculo, polígono, Bézier livre (desenhar com o dedo/Pencil), gradiente, com softness interno/externo, inverter, combinar.
- **Rastreamento** de janelas (nuvem de pontos e ponto único; pan, tilt, zoom, rotação, perspectiva), **estabilizador**, **Surface tracker**.
- **Máscara mágica (IA)**: tocar em pessoa/objeto/parte (rosto, cabelo, pele, roupa, céu, fundo); rastreamento automático; refinamento de bordas; **mapa de profundidade IA** para separar planos.
- **Máscaras semânticas automáticas** prontas: Pele, Céu, Vegetação, Água, Fundo, Pessoas, Olhos, Dentes, Lábios.

## 5. Efeitos de cor e acabamento
- **Criador de look de película**: emulação de negativo + cópia (Kodak 2383/2393, Fuji 3513, Eterna, Vision3 250D/500T, Portra, Ektachrome, Kodachrome, Cinestill), **halação**, **bloom**, **grão** (por tamanho, por zona, estático ou dinâmico, 8/16/35/65 mm), **gate weave**, **flicker**, **vinheta óptica**, **aberração cromática**, **difusão** (Pro-Mist, Glimmerglass), **gate de projetor**.
- **Beleza** (suavizar pele preservando textura, olheiras, manchas — remoção de imperfeições), **Relight** (luz virtual 3D), **Foco cinematográfico** (mudar foco depois, compatível com o Modo Cinema do iPhone e mapas de profundidade), **UltraSharpen**, **Motion Deblur**, **Super Scale** (upscale IA), **deflicker**, **dead pixel**, **DCTL / shaders do usuário** (modo avançado).
- **LUTs**: importar .cube/.3dl (1D e 3D, até 65³), gerar LUT do grade, navegador com prévia no próprio vídeo, biblioteca embutida (do Magnata Studio atual: 94 LUTs — conversões LOG, películas, looks).

## 6. Escopos
- **Forma de onda** (Luma, RGB, YRGB, croma), **Parade**, **Vectorscope** (linha de tom de pele, alvos 75/100%, zoom), **Histograma**, **CIE** (gamuts 709/P3/2020), **Falsa cor** (exposição por zona, estilo ARRI), **Zebra**, **escala em nits** para HDR, **até 4 escopos ao mesmo tempo**, janela flutuante de vidro, **escopos calculados em GPU a cada quadro** (sem atraso).

## 7. Fluxo de trabalho
- **Galeria**: stills, álbuns, **PowerGrades** (presets de grade completos, compartilháveis entre projetos e usuários), wipe (cortina, caixa, persiana, xadrez, diferença) com qualquer still ou clipe.
- **Tela dividida** com vários planos, **Lightbox** (todos os clipes em grade), **filtro de clipes** (com grade, sem grade, marcados).
- **Versões** de grade por clipe (A/B/C), **copiar/colar grade** (completo ou só nós escolhidos), **aplicar a semelhantes** (IA encontra clipes da mesma câmera/cena), **grupos**, **ripple de mudanças**.
- **Keyframes** por nó e por parâmetro, dissolve de grade.
- **Copiar visual** de qualquer imagem/vídeo de referência (já existe no Magnata Studio: transferência por histograma Lab + croma por zona → LUT 3D) — evoluir com IA.
- **Superfícies de controle**: suporte a Tangent, Blackmagic Micro Color Panel (Bluetooth/USB), controladores MIDI; **iPad/outro celular como painel de cor** do aparelho principal.

## 8. Câmera do próprio app (captura para cor)
Gravação em **Apple Log 2 / ProRes / ProRes RAW** (iPhone Pro) e **Log/10 bits** em Androids compatíveis, com LUT de monitoração, falsa cor, zebra, foco assistido (peaking), forma de onda ao vivo, controle de shutter angle, balanço em Kelvin e **timecode** — para que a gradação comece com o melhor material possível.

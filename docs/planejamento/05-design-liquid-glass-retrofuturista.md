# 05 — Design: retrofuturismo em Liquid Glass

## 1. Conceito: "Cromo Líquido"

A ideia é juntar dois mundos:

- **Retrofuturismo anos 70**: Space Age, painéis de nave, gradientes de pôr do sol (laranja, magenta, mostarda), tipografia arredondada e gorda, faixas listradas tipo "racing stripes", botões grandes e táteis, mostradores analógicos.
- **Retrofuturismo anos 90**: Y2K, cromo, acrílico translúcido colorido (iMac G3, Game Boy Color transparente, Tamagotchi), interfaces de CD-ROM, grades em perspectiva, néon de Synthwave, Windows Media Player em formato de bolha, HUD de videogame.
- **Liquid Glass (Apple, iOS 26)**: material de vidro que **refrata** o conteúdo atrás dele, com **reflexos especulares** que reagem ao movimento do aparelho, **lente** que distorce nas bordas, **morphing** (botões que se fundem e se separam como gotas), barras que **encolhem ao rolar** e **tingem** conforme o conteúdo.

Resultado: **acrílico translúcido colorido e líquido**, como se cada painel fosse uma peça de plástico de 1998 desenhada por um designer de 1974 e fabricada em 2026.

O vídeo do usuário é sempre o protagonista. O vidro colore o entorno, mas **nunca altera a cor percebida do vídeo** no monitor de pré-visualização (ver regra 8.3).

---

## 2. Os dois temas

### 2.1 Noturno — "Órbita"
- Fundo: preto-azulado profundo `#07060F` com uma **grade em perspectiva** quase invisível (anos 80/90) e um **gradiente de horizonte** muito sutil (magenta → laranja) atrás do monitor.
- Vidro: escuro, fumê, com **borda iridescente** (reflexo que vai de ciano a magenta conforme o giroscópio).
- Acentos: néon (ciano, magenta, laranja-sol, verde-fósforo).
- Melhor para edição longa, cor e ambientes escuros. É o padrão.

### 2.2 Diurno — "Solar"
- Fundo: **branco quente** `#FBF8F2` (papel de catálogo dos anos 70) com textura de **ruído finíssimo** e faixas de cor pastel no topo.
- Vidro: claro, leitoso, como **acrílico branco do iMac G3 "Snow"**, com reflexo especular dourado.
- Acentos: as mesmas cores do noturno, saturadas mas um pouco mais profundas para contraste em fundo claro.
- Para edição rápida, ambientes claros e ao ar livre.

### 2.3 Tema automático e "Hora Dourada"
- Segue o sistema, ou alterna pelo horário do pôr do sol local.
- **Transição de tema animada**: o vidro "derrete" de um tema para o outro em 600 ms.
- Temas extras desbloqueáveis: **Fliperama** (néon máximo), **Cromo** (prata espelhado), **Bala** (acrílicos de cores do iMac G3: Bondi Blue, Tangerine, Grape, Lime, Strawberry), **Fósforo** (monocromático verde de terminal), **Alto contraste** (acessibilidade).

---

## 3. Paleta

### 3.1 Cores de marca ("Espectro Magnata")
| Nome | Hex | Uso principal |
|---|---|---|
| Sol Laranja | `#FF6B1A` | Ação principal, botão Exportar, playhead |
| Magenta Disco | `#FF2E88` | Seleção, destaque, gravação |
| Ciano Tubo | `#16D6F5` | Vídeo, links, foco |
| Amarelo Mostarda | `#FFC21A` | Avisos, marcadores, keyframes |
| Verde Fósforo | `#39FF88` | Áudio, sucesso, níveis OK |
| Violeta Synth | `#8A5CFF` | Texto e gráficos, IA |
| Azul Bondi | `#0095B6` | Cor (módulo Cor) |
| Rosa Chiclete | `#FF8FD1` | Efeitos e transições |

### 3.2 Cores por tipo de faixa (timeline)
- Vídeo: Ciano Tubo · Áudio: Verde Fósforo · Texto/Gráficos: Violeta · Efeitos/Ajuste: Rosa · Legendas: Mostarda · Música: Verde-limão · Multicâmera: Laranja · Composto/aninhado: gradiente Sol (laranja→magenta).
- O usuário pode mudar as 16 cores de rótulo, como no Premiere.

### 3.3 Gradientes assinatura
- **Pôr do Sol 74**: `#FFC21A → #FF6B1A → #FF2E88 → #8A5CFF` (faixas listradas tipo "racing stripes" no cabeçalho e no botão Exportar).
- **Aurora 98**: `#16D6F5 → #8A5CFF → #FF2E88` (borda iridescente do vidro).

---

## 4. Tipografia

- **Títulos e marca**: fonte display arredondada e larga dos anos 70 (inspiração: ITC Avant Garde, Eurostile Extended, Bauhaus 93). Proposta: licenciar ou criar uma fonte própria, "Magnata Display", geométrica, com versão itálica "velocidade".
- **Interface**: sans-serif de alta legibilidade com números tabulares (SF Pro no iPhone, Roboto Flex / Inter no Android, ou uma fonte própria com eixo variável de largura).
- **Números técnicos** (timecode, fps, valores): **monoespaçada com cara de LCD/segmentos** (inspiração: displays de toca-fitas e relógios Casio), com um leve brilho.
- Escala: 11 / 13 / 15 / 17 / 22 / 28 / 34 pt, respeitando o **Dynamic Type** (iOS) e o tamanho de fonte do Android.

---

## 5. Materiais (sistema de vidro)

| Material | Onde | Propriedades |
|---|---|---|
| **Vidro Líquido Regular** | Barras, painéis, inspetor | Desfoque 24–40, refração nas bordas, especular móvel, saturação +30% do fundo |
| **Vidro Líquido Claro** | Controles sobre o vídeo (play, sliders no monitor) | Quase transparente, só refração e borda — não esconde o vídeo |
| **Acrílico Colorido** | Botões de ferramenta, chips | Tingido com a cor da categoria, translúcido, com "volume" (sombra interna e brilho no topo) |
| **Cromo** | Botões físicos virtuais (play, gravar, exportar), botões de jog | Gradiente metálico com reflexo do ambiente (mapa de reflexo que gira com o giroscópio) |
| **Fósforo** | Displays de timecode, medidores | Fundo escuro, texto brilhante, scanlines muito leves |
| **Papel** (tema diurno) | Folhas de configuração | Branco quente opaco, sombra suave |

**Implementação**: no iOS 26+ usar o material Liquid Glass nativo (`glassEffect`) e, nos níveis acima, shaders próprios para a borda iridescente; no Android (e iOS antigos), **shader próprio** (AGSL no Android 13+, `RenderEffect` + RuntimeShader; Metal no iOS) que faz desfoque, refração por mapa de normais, especular guiado pelo giroscópio e dispersão cromática leve na borda. Modo **Reduzir transparência** e **economia de bateria** trocam o vidro por acrílico opaco.

---

## 6. Componentes

- **Botões**: cápsulas e círculos de acrílico; ao tocar, **afundam** (escala 0,96) e o vidro **ondula** a partir do ponto de toque; háptico leve.
- **Sliders "fader"**: inspirados em mesas de som dos anos 70, com trilho iluminado, valor em display LCD, **duplo toque reseta**, arrastar com dois dedos = ajuste fino (10x mais preciso).
- **Knobs (botões giratórios)**: para parâmetros de cor e áudio; girar com um dedo em círculo ou arrastar vertical; marcações tipo rádio antigo.
- **Rodas de cor**: discos de vidro com trackball cromado no centro e anel de luminância ao redor (ver 07).
- **Chips de filtro/efeito**: cartões com **prévia ao vivo do próprio vídeo** (não imagem genérica).
- **Abas**: barra inferior em vidro líquido que **encolhe** ao rolar e expande ao parar (comportamento iOS 26).
- **Folhas (sheets)**: sobem em vidro, com alça; três alturas (compacta, média, cheia); o monitor continua visível em cima.
- **Toasts e diálogos**: bolhas de vidro que "pingam" do topo como gotas.
- **Displays LCD**: timecode, fps, resolução, nível de áudio, bateria/temperatura do aparelho.
- **Medidores VU**: ponteiro analógico estilo anos 70 (opção) ou barras LED (padrão).
- **Ícones**: traço arredondado e grosso, com versão preenchida em acrílico colorido quando ativo; conjunto próprio com 2 pesos.

---

## 7. Movimento (animação da interface)

- Física de mola em tudo (resposta 0,35 s, amortecimento 0,8); nada linear.
- **Morphing**: o botão "Efeitos" vira o painel de efeitos (o vidro estica e vira folha). Botões próximos se fundem como gotas quando agrupados (Liquid Glass).
- **Transições de página** com parallax do vidro sobre a grade do fundo.
- **Micro-animações retrô**: ao exportar, o botão vira uma **fita cassete** girando ou um **disco** sendo gravado; ao terminar, efeito de **"flash de CRT ligando"**.
- **Reduzir movimento** (acessibilidade) troca tudo por fades simples.
- Meta: **120 fps em toda animação** em aparelhos com tela de 120 Hz; nenhuma queda de quadro durante scrub ou rolagem.

---

## 8. Layout das telas

### 8.1 Mapa de navegação ("Estações", inspirado nas páginas do Resolve)

Barra inferior em vidro com as estações:

1. **Início** — projetos, modelos, gravações recentes.
2. **Mídia** — biblioteca, pastas, busca inteligente, câmera.
3. **Cortar** (edição rápida, estilo Cut/CapCut) — timeline simplificada, ferramentas grandes.
4. **Editar** (edição completa, estilo Premiere) — timeline completa com todas as faixas e ferramentas.
5. **Cor** (estilo Resolve) — nós, rodas, curvas, escopos.
6. **Motion** (estilo After Effects/Fusion) — composições, keyframes, texto animado, 3D.
7. **Som** (estilo Fairlight) — mixer, efeitos, voz.
8. **Entregar** — exportação, fila, publicação.

O iniciante vê só Início, Cortar e Entregar até ativar o "Modo Pro" (um interruptor em forma de alavanca cromada).

### 8.2 Tela de edição no celular em pé (retrato)
```
┌───────────────────────────────┐
│ ‹ Projeto   00:01:23:12  4K60 ⋯│  ← barra de vidro (timecode em LCD)
│ ┌───────────────────────────┐ │
│ │                           │ │
│ │        MONITOR            │ │  ← 40% da altura, controles em vidro claro
│ │                           │ │
│ └───────────────────────────┘ │
│  ◀◀  ▶  ▶▶   ↶ ↷   ⛶   ◎ 120 │  ← transporte cromado
│ ─────────────┃────────────────│  ← régua + playhead laranja
│ T1 ▤▤▤▤▤▤▤▤▤▤┃▤▤▤▤             │
│ V2    ▣▣▣▣▣▣ ┃▣▣▣             │  ← timeline (35%), rolagem vertical
│ V1 ███████████████████        │
│ A1 ∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿          │
│ M1 ≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋      │
│ ┌─────────────────────────────┐│
│ │ ✂ Cortar  ⚡Vel  ◐Cor  ✦FX  T ││  ← barra contextual de ferramentas
│ └─────────────────────────────┘│
│  ⌂   ▦   ✂   ☰   ◐   ✦   ♫   ⇪ │  ← estações (vidro, encolhe)
└───────────────────────────────┘
```

### 8.3 Celular deitado (paisagem), tablet, dobrável e monitor externo
- **Paisagem**: monitor à esquerda (60%), inspetor à direita, timeline embaixo em toda a largura.
- **Tablet / dobrável aberto**: layout tipo desktop com painéis encaixáveis (projeto, monitor de origem, monitor de programa, inspetor, timeline, escopos) e **workspaces salvos** como no Premiere.
- **Monitor externo** (USB-C/AirPlay/Stage Manager/Samsung DeX): o vídeo vai em tela cheia e com cor correta no monitor externo; o celular vira **mesa de controle** (timeline + ferramentas).
- **Regra de cor**: o monitor de vídeo nunca recebe vidro, tingimento ou desfoque por cima durante a gradação; a moldura ao redor fica **cinza neutro 18%** quando a estação Cor está aberta (opção "Moldura neutra").

### 8.4 Estação Cor (resumo visual)
- Monitor em cima com **wipe** de referência arrastável.
- Faixa de miniaturas dos clipes (como o Resolve).
- **Árvore de nós** em uma área deslizante (pinça para zoom).
- Embaixo, **painéis em carrossel**: Rodas · HDR · Curvas · Warper · Qualificador · Janelas · Rastreador · Máscara IA · Efeitos · Escopos. Escopos podem flutuar como uma janela de vidro pequena por cima de tudo.

---

## 9. Sensações e "sensibilidade"

- **Háptico** em tudo que tem estado: encaixe magnético (clique), passar por keyframe (tique leve), atingir 0 dB (pulso), cruzar o centro de um slider (detent), cortar (batida seca).
- **Sons de interface** opcionais, retrô e discretos (clique de botão de toca-fitas, "bip" de terminal, rolar de fita), com volume próprio.
- **Latência alvo**: toque → resposta visual em < 16 ms (1 quadro a 60 Hz) e < 8,3 ms a 120 Hz.
- **Prévia instantânea**: qualquer ajuste aparece no monitor no mesmo quadro de exibição.

---

## 10. Acessibilidade

- VoiceOver/TalkBack em todos os controles, com descrição de valores ("Exposição, mais 0,3 stop").
- Contraste AA mínimo; o tema Alto Contraste substitui o vidro por superfícies sólidas.
- Áreas de toque de no mínimo 44 × 44 pt.
- Modo canhoto (espelha as ferramentas).
- Dynamic Type e escala de fonte do Android respeitados.
- Legendas e descrições geradas também como acessibilidade do vídeo final.

---

## 11. Identidade e ícone

- Ícone: um **"M" em cromo líquido** sobre um sol listrado (laranja-magenta) dentro de uma gota de vidro; versões claras, escuras e tingidas (iOS 26) e ícone adaptativo/temático (Android).
- Tela de abertura: o "M" cai como gota, ondula e vira o logotipo com brilho especular (menos de 600 ms; não atrasa a abertura).

## 12. Entregáveis de design (próximos passos)

1. Moodboard (iMac G3, Braun/Dieter Rams, Panasonic anos 70, capas de VHS, Tron, Synthwave, iOS 26).
2. Design tokens (cores, tipografia, raios, sombras, materiais) em JSON para iOS e Android.
3. Biblioteca de componentes no Figma em dois temas.
4. Protótipos de interação das telas: Editar, Cor, Exportar.
5. Testes de legibilidade do vidro sobre vídeo real (claro, escuro, muito saturado).

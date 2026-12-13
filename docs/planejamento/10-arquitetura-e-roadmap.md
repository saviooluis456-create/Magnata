# 10 — Arquitetura técnica e roadmap

## 1. Recomendação de arquitetura

**Núcleo compartilhado em C++ (ou Rust) + interface nativa em cada plataforma.**

```
┌──────────────── iPhone / iPad ───────────────┐  ┌─────────────── Android ────────────────┐
│ SwiftUI + Liquid Glass nativo (iOS 26+)      │  │ Jetpack Compose + shaders AGSL (vidro) │
│ Timeline desenhada em Metal (MTKView)        │  │ Timeline desenhada em Vulkan           │
│ AVFoundation / VideoToolbox (decod./encod.)  │  │ MediaCodec / NDK (decod./encod.)       │
│ Core ML / ANE (IA)                           │  │ NNAPI / LiteRT / QNN / NPU (IA)        │
└───────────────┬──────────────────────────────┘  └───────────────┬────────────────────────┘
                └──────────────► MAGNATA CORE (C++20) ◄─────────────┘
                 • Modelo de projeto/timeline (imutável, árvores de intervalo, undo por patches)
                 • Grafo de render (efeitos, cor, composição) → backends Metal e Vulkan
                 • Pipeline de cor (OCIO 2, ACES 2.0, DWG), LUTs, escopos em compute shaders
                 • Motor de áudio (mixer em float, plugins, LUFS) — base: miniaudio/própria
                 • Agendador de jobs (proxies, análise, pré-render, exportação)
                 • Formato de arquivo do projeto (.magnata — JSON + blobs, versionado)
```

Por que não Flutter/React Native: o gargalo de um editor 4K/120 é o caminho **decodificador → GPU → tela** sem cópias. Isso exige acesso direto a `CVPixelBuffer`/`IOSurface` (iOS) e `AHardwareBuffer` (Android) com texturas de GPU zero-cópia. A UI nativa ainda dá o Liquid Glass real no iOS e o melhor desempenho de rolagem nos dois.

Por que não o PWA atual: o navegador limita memória, decodificação simultânea, 10 bits/HDR e acesso a NPU; serve como protótipo e como **versão web de revisão** no futuro.

### 1.1 Reaproveitamento do Magnata Studio (PWA)
- Shaders GLSL de 135 efeitos, 51 transições, filtros e LUTs → portar para **Metal Shading Language** e **GLSL→SPIR-V** (ferramenta: `glslang` + `SPIRV-Cross` gera MSL a partir da mesma fonte).
- Estilos de legenda, motion templates, trilha automática, catálogo de SFX, análise de câmera/LOG, color match → reescritos no núcleo ou portados como dados (JSON).
- Testes do PWA viram casos de referência (comparação de quadros).

## 2. Metas de desempenho (aparelhos-alvo)

| Item | Meta |
|---|---|
| Abrir o app | < 1 s até a tela inicial |
| Abrir projeto com 500 clipes | < 1,5 s |
| Reprodução em tempo real | 4K60 com 3 faixas + cor com 6 nós + 2 efeitos (iPhone 15 Pro+, Snapdragon 8 Gen 3+); 4K120 com 1 faixa e cor |
| Scrub | quadro na tela em < 50 ms em qualquer ponto |
| Interface | 120 fps constantes (sem queda durante reprodução) |
| Timeline | 1.000 faixas / 50.000 clipes navegáveis a 120 fps |
| Exportação | 4K60 HEVC 10 bits ≥ 1,5x tempo real em aparelhos-alvo |
| Estabilidade | 99,9% de sessões sem falha; nenhum projeto perdido |

Estratégias: decodificação por hardware com **pool de decodificadores** e pré-busca à frente do playhead, **proxies automáticos** (1080p ProRes Proxy/HEVC all-intra) quando o aparelho não aguenta o original, **cache de render** em disco, **resolução de prévia adaptativa** (cai para 1/2 durante scrub e volta ao parar), gestão térmica (lê o estado térmico do sistema e reduz carga antes de estrangular).

### Aparelhos mínimos sugeridos
- iPhone: A15 ou superior (iPhone 13+), iOS 17+ (Liquid Glass completo no iOS 26+). 4K120 e ProRes: iPhone 15 Pro+.
- Android: Android 10+, Vulkan 1.1, 6 GB RAM. Recursos completos: Snapdragon 8 Gen 2+, Dimensity 9200+, Tensor G3+, Exynos 2400+.
- O app detecta o nível do aparelho e esconde/adapta o que não for possível, sem quebrar o projeto.

## 3. Garantia de qualidade ("sem bugs")
- **Testes de quadro dourado (golden frames)**: cada efeito e transformação de cor renderizado e comparado pixel a pixel (com tolerância) em CI, em iOS e Android reais (fazenda de aparelhos).
- **Testes de propriedade** no modelo da timeline (milhões de edições aleatórias; invariantes: nenhum clipe sobreposto na mesma faixa, sincronia preservada com sync lock, undo sempre volta ao estado exato).
- **Fuzzing** dos importadores de mídia e de projeto.
- **Testes de desempenho automáticos** com orçamento por quadro; qualquer regressão bloqueia a versão.
- **Recuperação de falha**: projeto salvo como log de operações (journal); após falha, reabre exatamente onde estava.
- Telemetria de falhas opcional e anônima, beta público (TestFlight / Play testes fechados).

## 4. Monetização (proposta inicial)
- **Grátis**: edição completa até 4K30, cor básica (modo simples), legendas, sem marca d'água agressiva (marca discreta opcional).
- **Magnata Pro** (assinatura ou compra vitalícia): 4K60/120, 10 bits/HDR/ProRes, árvore de nós, escopos, multicâmera, IA avançada no aparelho, fila de exportação, brand kit.
- **Créditos de nuvem** só para IA generativa pesada (vídeo gerado, dublagem com lip sync).
- Tudo que roda no aparelho fica fora do sistema de créditos.

## 5. Roadmap

| Fase | Duração estimada | Entregas |
|---|---|---|
| **0. Fundação** | 2–3 meses | Design system (tokens, vidro, componentes) nos dois temas; protótipo do núcleo: decodificar → GPU → tela zero-cópia em iOS e Android; modelo da timeline com undo; testes de quadro dourado |
| **1. Editor base (Alpha)** | 4–5 meses | Timeline completa (ferramentas da seção 06), keyframes, velocidade, texto, áudio básico, exportação 4K60 HEVC, proxies, salvamento contínuo |
| **2. Cor Pro** | 3–4 meses (em paralelo à fase 1 a partir do mês 3) | Pipeline OCIO/ACES/DWG, árvore de nós, rodas, curvas, qualificador, janelas, rastreamento, escopos, galeria, LUTs, looks de película |
| **3. Criador (Beta pública)** | 3 meses | Legendas animadas (portar do PWA), estúdio de voz, trilha automática, efeitos e transições portados, máscara IA, remoção de fundo, edição por texto, presets de redes sociais |
| **4. Lançamento 1.0** | 2 meses | Estabilização, desempenho, acessibilidade, localização (PT, EN, ES), lojas |
| **5. Pro+** | contínuo | Multicâmera, câmera Pro integrada, Dolby Vision, motion avançado (animador de texto, formas), sincronização entre aparelhos, colaboração |
| **6. Futuro** | contínuo | 3D, partículas com colisão, ideias inéditas da lista 09, versão desktop/web do núcleo |

**Equipe mínima sugerida**: 2 engenheiros de núcleo/GPU (C++/Metal/Vulkan), 1 engenheiro de mídia (codecs/áudio), 2 iOS (SwiftUI), 2 Android (Compose), 1 ML (modelos no aparelho), 1 designer de produto/motion, 1 QA com fazenda de aparelhos, 1 colorista consultor (meio período).

## 6. Riscos e como reduzir
| Risco | Mitigação |
|---|---|
| Fragmentação de GPUs e codecs no Android | Lista de aparelhos certificados, fallback de proxies, testes em fazenda de aparelhos |
| Superaquecimento em 4K120 | Prévia adaptativa, proxies, monitor térmico, exportação pausável |
| Licenças (codecs, Dolby Vision, fontes, músicas, modelos de IA) | Usar codecs do sistema, licenciar Dolby Vision, fontes e músicas próprias/licenciadas, modelos com licença comercial |
| Escopo enorme | MVP com P0 da lista 08; o resto em atualizações |
| Liquid Glass custoso em bateria | Níveis de qualidade do vidro e modo economia automático |
| Semelhança visual com outros apps | Identidade própria (retrofuturismo), sem copiar layouts, ícones ou nomes de terceiros |

## 7. Próximos passos imediatos
1. Validar este planejamento e escolher o **nome final** (Magnata Pro?) e a lista P0.
2. Moodboard e design tokens (seção 05).
3. Protótipo técnico de 2 semanas: reproduzir 4K60 HEVC 10 bits com uma LUT e uma roda de cor em um iPhone e um Android, medindo quadros perdidos e temperatura.
4. Protótipo de interação da timeline no toque (lupa de precisão, slip com dois dedos, modo console).

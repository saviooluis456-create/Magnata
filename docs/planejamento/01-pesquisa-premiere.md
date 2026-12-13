# 01 — Pesquisa: Adobe Premiere (desktop) — inventário completo

> Versão de referência: Premiere 27.0 (novembro de 2026), mais tudo que veio das versões 24, 25 e 26. Em 2025 a Adobe tirou o "Pro" do nome em parte do material; aqui chamamos só de Premiere. Também existe o **Premiere para iPhone** (lançado em 2025), citado no fim.
>
> Legenda das colunas da última seção: **[M]** = entra no Magnata, **[M+]** = entra melhorado, **[—]** = não faz sentido no celular.

---

## 1. Projeto, mídia e organização

### 1.1 Projeto
- Projetos `.prproj` com várias sequências; **Productions** (projetos compartilhados divididos em vários arquivos para equipes grandes).
- Configurações de projeto: renderizador (Mercury Playback Engine GPU — CUDA, Metal, OpenCL — ou software), pastas de cache, discos de captura, configurações de cor (gerenciamento de cor do projeto, espaço de trabalho, tone mapping automático).
- **Auto Save** com número de versões, salvar no Creative Cloud, projetos de equipe (**Team Projects**) e **Frame.io** integrado para revisão.
- Bloqueio de projeto, compartilhamento entre Premiere/After Effects/Audition por **Dynamic Link**.
- Importar projetos de Final Cut (XML), Avid (AAF), DaVinci (XML/EDL), EDL CMX3600, OMF.

### 1.2 Painel de Projeto e mídia
- Visualização em lista, ícone (miniaturas com scrub), **freeform view** (organizar livremente como um quadro).
- **Bins** (pastas), **Search Bins** (pastas inteligentes por critério), rótulos de cor, metadados personalizáveis (colunas), etiquetas, classificação.
- **Media Browser** para navegar em cartões de câmera (estrutura de pastas de RED, ARRI, Sony XDCAM, Canon XF, AVCHD etc.).
- **Proxies**: criar proxies na importação (ProRes Proxy, H.264, CineForm), alternar proxy/original com um botão, anexar proxies criados fora.
- **Ingest**: copiar, transcodificar, criar proxies e verificar (checksum) na importação.
- **Import mode** (tela inicial nova): escolher mídia, nome do projeto, criar sequência automaticamente.
- Interpretar footage: forçar taxa de quadros, proporção de pixel, campos, canal alfa (premultiplicado/direto/ignorar), espaço de cor de entrada (override de cor da mídia), LUT de entrada.
- **Source Settings** de RAW: RED, ARRI, Blackmagic RAW, Canon RAW, ProRes RAW, Sony RAW (ISO, balanço, exposição, decodificação).
- Mídia offline/online, **Link Media**, **Make Offline**, **Replace Footage**, **Project Manager** (consolidar e transcodificar o projeto, coletar arquivos).
- **Speech to Text** / transcrição de toda a mídia, busca por fala no painel de projeto.
- **Media Intelligence / busca visual** (2025+): buscar clipes por descrição do conteúdo ("pessoa andando de bicicleta à noite").
- Subclipes, clipes mesclados (**Merge Clips**: vídeo + áudio externo sincronizado por timecode ou forma de onda), clipes multicâmera, sequências aninhadas, **Adjustment Layer**, **Bars and Tone**, **Black Video**, **Color Matte**, **Universal Counting Leader**, **Transparent Video**.
- Formatos: praticamente todos — H.264, HEVC (8/10 bits, 4:2:0/4:2:2), ProRes (todos, incluindo 4444 XQ e RAW), DNxHR/DNxHD, CineForm, AV1, XAVC, AVC-Intra, MXF OP1a/OP-Atom, R3D, ARRIRAW, BRAW, CinemaDNG, sequências de imagem (DPX, EXR, TIFF, PNG), GIF, MKV (reescrito na 26.0), áudio WAV/AIFF/MP3/AAC/FLAC/BWF.

---

## 2. Monitores (Source / Program)

- Monitor de origem (Source) e de programa (Program), cada um com: play/pausa, JKL (shuttle com aceleração 1x/2x/4x/8x e reverso), quadro a quadro, ir para In/Out, loop, reprodução In-to-Out.
- Marcar **In/Out**, **Insert** e **Overwrite** do monitor de origem para a timeline, arrastar só vídeo ou só áudio.
- Resolução de reprodução (completa, 1/2, 1/4, 1/8, 1/16) e resolução de pausa separada.
- **Safe margins** (action/title safe), guias, réguas, grade, **overlays** (timecode, nome do clipe, marcadores).
- **Comparison View** (lado a lado, split vertical/horizontal, comparar com quadro de referência ou outro ponto da timeline).
- **Multi-Camera view** (até 16 ângulos, cortar ao vivo).
- **VR video view**, **Transmit** (saída para monitor externo via Mercury Transmit, AJA, Blackmagic).
- Exibir canal alfa, modo de cor de exibição de alta qualidade, HDR em monitores HDR (Mac XDR, Windows HDR).
- **Trim Monitor**: mostra os dois lados do corte durante o trim.
- Zoom do monitor (10% a 400%, ajustar), manipulação direta de posição/escala/rotação clicando no vídeo (handles).
- Botões personalizáveis (Button Editor).

---

## 3. Sequências e timeline

### 3.1 Sequências
- Presets de sequência (resolução, fps, proporção de pixel, campos, áudio), **sequência a partir do clipe** (herda as configurações), configurações personalizadas livres (até 16K / 32K na versão recente, qualquer proporção).
- Taxas: 23,976 / 24 / 25 / 29,97 (drop e non-drop) / 30 / 48 / 50 / 59,94 / 60 / 100 / 119,88 / 120.
- **Auto Reframe Sequence**: duplicar a sequência em 9:16, 1:1, 4:5 com rastreamento automático do assunto.
- Sequências aninhadas (Nest), sequências dentro de sequências, **Multi-Camera Source Sequence**.
- Pré-renderização (barra vermelha/amarela/verde), **Render In to Out**, **Render Effects**, **Smart Rendering** (exportar sem recomprimir onde não houve mudança).
- **Scene Edit Detection** (detecta cortes de um vídeo já editado e divide/cria marcadores).
- **Generative Extend** (Firefly): estende um clipe de vídeo ou áudio por alguns segundos gerando quadros novos.

### 3.2 Faixas
- Faixas de vídeo (até ~99 visíveis na prática, limite técnico muito maior), faixas de áudio mono, estéreo, 5.1, adaptativas (até 32 canais), submix.
- Por faixa: **Toggle Track Output** (olho), **Mute**, **Solo**, **Lock**, **Sync Lock**, **Track Targeting** (V1/A1), **Source Patching**, renomear, altura (miniaturas e forma de onda), **cores de rótulo**.
- Mostrar/ocultar: duplicatas de quadro, keyframes, efeitos, forma de onda, nomes, miniaturas (início, início/fim, contínua).
- Adicionar/excluir faixas, **excluir faixas vazias**, recolher todas, **Track height presets**.
- Nova preferência (26.3): definir se o Premiere cria faixas automaticamente ao editar clipes na sequência.

### 3.3 Ferramentas da timeline (barra de ferramentas)
- **Selection (V)**, **Track Select Forward (A)** e **Backward (Shift+A)**.
- **Ripple Edit (B)**, **Rolling Edit (N)**, **Rate Stretch (R)** (esticar/encolher mudando a velocidade).
- **Razor (C)** — cortar; **Shift+clique** corta em todas as faixas.
- **Slip (Y)** — mover o conteúdo dentro do clipe sem mudar posição/duração.
- **Slide (U)** — mover o clipe empurrando os vizinhos.
- **Pen (P)** — criar keyframes e formas; **Rectangle / Ellipse / Polygon** — formas.
- **Hand (H)**, **Zoom (Z)**, **Type (T)** — texto direto no monitor.
- **Trim mode** dinâmico (JKL trim), trim assimétrico, trim por teclado (avançar/recuar um quadro ou cinco quadros).
- **Ripple Delete**, **Lift**, **Extract**, **Close Gap**, **Ripple Trim Previous/Next Edit to Playhead (Q/W)**.
- **Add Edit (Ctrl+K)** e **Add Edit to All Tracks (Ctrl+Shift+K)**.
- **Snap (S)**, **Linked Selection**, **Insert vs Overwrite** ao arrastar (Ctrl).
- Alt-arrastar para duplicar, Ctrl+Alt arrastar para **trocar** clipes (swap/rearrange).
- **Paste Attributes** (colar só efeitos/movimento/opacidade/velocidade escolhidos), **Remove Attributes**.
- **Nest**, **Unnest**, **Group/Ungroup**, **Link/Unlink**, **Enable/Disable** clipe, **Rename**, **Make Subsequence**.
- **Match Frame (F)**, **Reverse Match Frame**, **Reveal in Project**.
- **Replace with Clip** (do Source Monitor ou da pasta mantendo atributos), **Replace with After Effects Composition**.
- **Frame Hold** (congelar quadro), **Add Frame Hold**, **Insert Frame Hold Segment**.
- **Speed/Duration** (porcentagem, inverter, manter tom de áudio, ripple), **Time Remapping** (rampas de velocidade com keyframes de velocidade, transições suaves entre velocidades), **Optical Flow / Frame Blending / Frame Sampling**.
- **Audio Gain**, **Audio Channels** (mapear canais), **Normalize**.
- **Scale to Frame Size**, **Set to Frame Size**, **Field Options**, **Time Interpolation**.
- **Label colors** por clipe, **marcadores** de clipe e de sequência (comentário, capítulo, segmentação, web link, Flash cue), com cor, duração e painel **Markers** para navegar.
- **Clip rounded corners** (26.0) e "pill" visual, **timeline zoom** com teclado (= / -) e barra de rolagem com alças, **zoom com Alt+roda**.
- **Edit Detection**, **Gaps**: ir para próximo gap, fechar gaps em massa.
- **Scrubbing** com áudio, **Audio Scrubbing** liga/desliga, **Playhead follows** e **Page scroll / Smooth scroll**.
- **Sequências empilhadas (pancake timeline)**: abrir duas timelines uma sobre a outra.
- **Captions track** (legendas como faixa própria), **Graphics** como clipes.
- **Selection follows playhead**, **Navigate to next/previous edit point** (seta para cima/baixo), **Go to In/Out**.
- **Multi-camera editing**: sincronizar por timecode, áudio, In/Out ou marcador; cortar ao vivo; trocar ângulos depois; **flatten**.
- **Generative Extend** arrastando a borda do clipe.
- **Duplicate frame markers** (mostra quando o mesmo trecho foi usado duas vezes).
- Undo/redo e painel **History**.

### 3.4 Edição por texto
- **Text-Based Editing**: transcrição da sequência ou da mídia, selecionar texto e inserir/sobrepor na timeline, apagar texto apaga o trecho de vídeo, busca, **detectar e remover pausas/silêncios** e palavras de preenchimento ("é", "hum"), identificação de falantes, exportar transcrição.

---

## 4. Painel Effect Controls (controles de efeito) e keyframes

- **Motion** fixo: Position, Scale (uniforme ou X/Y), Rotation, Anchor Point, Anti-flicker filter.
- **Opacity** com **máscaras** (elipse, retângulo, Bézier livre), **Mask Feather**, **Mask Expansion**, **Mask Opacity**, **Inverted**, **rastreamento de máscara** (para frente/para trás, quadro a quadro, métodos: posição, posição+escala+rotação).
- **Blend Modes** (27 modos: Normal, Dissolve, Darken, Multiply, Color Burn, Linear Burn, Darker Color, Lighten, Screen, Color Dodge, Linear Dodge (Add), Lighter Color, Overlay, Soft Light, Hard Light, Vivid Light, Linear Light, Pin Light, Hard Mix, Difference, Exclusion, Subtract, Divide, Hue, Saturation, Color, Luminosity).
- **Time Remapping**, **Volume**, **Channel Volume**, **Panner**.
- Keyframes: linear, Bézier, Auto Bézier, Continuous Bézier, Hold, Ease In, Ease Out; temporal e espacial; **gráfico de valor e velocidade**; copiar/colar keyframes; navegar entre keyframes; **rubber band** na timeline.
- Mini-timeline do painel de efeitos com keyframes por propriedade.
- **Effect presets** (salvar conjuntos de efeitos com ancoragem In/Out ou escala).
- **Properties panel** (novo, 2025): painel contextual com as propriedades mais usadas do item selecionado (transformar, texto, áudio, cor), com edição de vários clipes ao mesmo tempo.
- **Object Masking com IA** (26.0) — clicar num objeto, a IA cria e rastreia a máscara; refinamento de bordas com suavidade (26.5).

---

## 5. Efeitos de vídeo (Video Effects)

Categorias e efeitos principais (a lista nativa passa de 100; com Film Impact, que a Adobe incorporou em 2026, passa de 150):

- **Adjust**: Extract, Levels, Lighting Effects, ProcAmp, Auto Color/Contrast/Levels (legados), Convolution Kernel, Shadow/Highlight.
- **Blur & Sharpen**: Gaussian Blur, Camera Blur, Directional Blur, Channel Blur (Film Impact), Unsharp Mask, Sharpen, Reduce Interlace Flicker, Compound Blur.
- **Channel**: Invert, Blend, Arithmetic, Calculations, Set Matte, Solid Composite.
- **Color Correction**: **Lumetri Color**, Brightness & Contrast, Change Color, Change to Color, Color Balance, Leave Color, Tint, Video Limiter, ASC CDL, Broadcast Colors.
- **Distort**: Lens Distortion, Magnify, Mirror, Offset, Spherize, Transform, Turbulent Displace, Twirl, Wave Warp, Corner Pin, **Warp Stabilizer**, **Rolling Shutter Repair**, Bend.
- **Generate**: Four-Color Gradient, Cell Pattern, Checkerboard, Circle, Ellipse, Grid, Lens Flare, Lightning, Paint Bucket, Ramp, Write-on, Gradient (Film Impact), Noise (Film Impact).
- **Image Control**: Black & White, Color Pass, Color Replace, Gamma Correction, Color Balance (RGB).
- **Immersive Video** (VR 180/360): VR Blur, Chromatic Aberrations, Color Gradients, De-Noise, Digital Glitch, Fractal Noise, Glow, Plane to Sphere, Projection, Rotate Sphere, Sharpen.
- **Keying**: **Ultra Key**, Alpha Adjust, Luma Key, Color Key, Image Matte Key, Difference Matte, Track Matte Key, Remove Matte, Non-Red Key.
- **Noise & Grain**: Median, Noise, Dust & Scratches, Noise Alpha/HLS.
- **Obsolete** (legados mantidos por compatibilidade): Fast Color Corrector, Three-Way Color Corrector, RGB Curves, Luma Curve.
- **Perspective**: Basic 3D, Bevel Alpha, Bevel Edges, Drop Shadow, Radial Shadow.
- **Stylize**: Alpha Glow, Brush Strokes, Color Emboss, Emboss, Find Edges, Mosaic, Posterize, Replicate, Roughen Edges, Solarize, Strobe Light, Texturize, Threshold.
- **Time**: Echo, Posterize Time, Time Displacement.
- **Transform**: Auto Reframe, Crop, Edge Feather, Horizontal/Vertical Flip, Camera View, Clip Name.
- **Transition (como efeito)**: Block Dissolve, Gradient Wipe, Linear Wipe, Radial Wipe, Venetian Blinds.
- **Utility**: Cineon Converter, **SDR Conform**.
- **Video**: Simple Text, Timecode, Clip Name.
- **Film Impact (integrado 2026)**: Glow, Directional Blur avançado, Chromatic Aberration, Light Leaks, Glitch, Shake, Vignette, Noise, Gradient etc.

---

## 6. Transições (Video Transitions)

- **Dissolve**: Additive, Cross Dissolve, Dip to Black, Dip to White, Film Dissolve, Morph Cut (para entrevistas — esconde cortes de jump cut), Non-Additive.
- **Iris**: Cross, Diamond, Box, Round.
- **Page Peel**: Page Turn, Page Peel.
- **Slide**: Band Slide, Center Split, Push, Slide, Split.
- **Wipe**: Band Wipe, Barn Doors, Checker Wipe, Checkerboard, Clock Wipe, Gradient Wipe, Inset, Paint Splatter, Pinwheel, Radial Wipe, Random Blocks, Random Wipe, Spiral Boxes, Venetian Blinds, Wedge Wipe, Zig-Zag Blocks.
- **Zoom**: Cross Zoom.
- **Immersive (VR)**: Chroma Leaks, Gradient Wipe, Iris Wipe, Light Leaks, Light Rays, Mobius Zoom, Random Blocks, Spherical Blur.
- **Film Impact (2026)**: mais de 40 transições dinâmicas (Push, Zoom, Spin, Glitch, Light, Blur, Roll, Stretch, Flash, Split…).
- Transições de áudio: Constant Gain, Constant Power, Exponential Fade.
- Opções: duração padrão, alinhamento (centro, início, fim do corte), **Apply Default Transition to Selection**, borda, cor da borda, anti-aliasing, inverter.

---

## 7. Lumetri Color (cor do Premiere)

- **Basic Correction**: LUT de entrada, **HDR White** (para HDR), balanço de branco (conta-gotas, Temperature, Tint), Tone (Exposure, Contrast, Highlights, Shadows, Whites, Blacks), Saturation, Vibrance, **Auto**, **Reset**.
- **Creative**: Look (LUT criativa), intensidade, Faded Film, Sharpen, Vibrance, Saturation, **Shadow Tint / Highlight Tint** (rodas), Tint Balance.
- **Curves**: curvas RGB (mestre + R, G, B), **Hue vs Saturation**, **Hue vs Hue**, **Hue vs Luma**, **Luma vs Saturation**, **Saturation vs Saturation**.
- **Color Wheels & Match**: **Color Match** (IA, comparar com referência, **Face Detection**), rodas Shadows/Midtones/Highlights com controle de luminância.
- **HSL Secondary**: chave por H/S/L com conta-gotas, **denoise** e **blur** da chave, refinamento, ver máscara (cinza/preto/branco), correção na área selecionada (temperatura, tint, contraste, nitidez, saturação, rodas).
- **Vignette**: amount, midpoint, roundness, feather.
- Várias instâncias Lumetri por clipe, **máscaras** e rastreamento em cada instância.
- **Lumetri Scopes**: **Vectorscope YUV** e **HLS**, **Histogram**, **Parade RGB / YUV**, **Waveform** (RGB, Luma, YC, YC sem croma), escalas HDR (nits), **Clamp signal**, 8 bits / float / HDR.
- **Gerenciamento de cor** (2025+): espaço de trabalho (Rec.709, Rec.2100 HLG/PQ, wide gamut), **auto tone mapping**, **auto detect log** (Apple Log, S-Log3, V-Log, C-Log, LogC3/4, RED Log3G10, BRAW etc.), LUTs de entrada automáticas, configuração de cor por clipe (override), saída SDR/HDR.
- **Color Mode** (27.0): novo **espaço de trabalho de gradação** dedicado, ao lado da edição, com visualização em tela cheia, galeria de quadros de referência e controles maiores.
- **Comparison View** para casar cor entre planos.

---

## 8. Texto, gráficos e legendas

- **Essential Graphics** → agora **Properties** + painel **Graphics Templates**: texto com qualquer fonte (incluindo Adobe Fonts), estilos (Faux Bold/Italic, All Caps, Small Caps, sobrescrito, subscrito, sublinhado), kerning, tracking, leading, **baseline shift**, tab, alinhamento, justificação, **preenchimento** (sólido, gradiente linear/radial), **contorno** (vários contornos, interno/externo/central, estilo de junção), **fundo** com cantos arredondados, **sombra** (cor, opacidade, ângulo, distância, tamanho, desfoque), **máscara com texto**, **texto responsivo** (Responsive Design — Position e Time: fixar elementos a outros e proteger intro/outro ao esticar o clipe), **rolagem/créditos** (Roll), **estilos de texto** salvos, **vários estilos num mesmo texto**.
- Formas (retângulo, elipse, polígono, caneta), camadas agrupadas, **ícones e Motion Graphics Templates (.mogrt)** do After Effects com controles expostos (texto, cor, slider, checkbox, dropdown, ponto, ângulo, imagem substituível).
- **Captions/Legendas**: transcrição automática (Speech to Text em 18+ idiomas), legendas com estilos, **legendas por faixa** (várias faixas de idiomas), formatos SRT, SCC, MCC, STL, DFXP/TTML, CEA-608/708, Teletext, burn-in ou sidecar, **traduções de legendas** (2025+: tradução automática para 27 idiomas), quebra de linha, máximo de caracteres, duração mínima, gaps, **posicionamento** e **estilos de faixa**.
- **Font Detection** e substituição de fontes ausentes.

---

## 9. Áudio

- **Essential Sound**: classificar clipe como Dialogue / Music / SFX / Ambience; para diálogo: **Enhance Speech** (IA), **Loudness** (auto-match), **Repair** (Reduce Noise, Reduce Rumble, DeHum, DeEss, Reduce Reverb), **Clarity** (Dynamics, EQ presets, Enhance Speech), **Creative** (Reverb), **Clip Volume**; para música: **Duration/Remix** (Remix — IA reestrutura a música para a duração desejada), **Ducking** automático com keyframes.
- **Audio Category Tagging com IA** (classifica automaticamente).
- **Audio Track Mixer**: fader, pan, mute/solo, record, **insert effects** (5 por faixa), **sends**, submixes, automação (Read, Write, Latch, Touch, Off).
- **Audio Clip Mixer**, **Audio Meters** (dBFS, LUFS, pico/RMS), **Loudness Meter** (ITU BS.1770, EBU R128, ATSC A/85).
- **Efeitos de áudio**: Amplitude & Compression (Amplify, Channel Mixer, DeEsser, Dynamics, Dynamics Processing, Hard Limiter, Multiband Compressor, Single-band Compressor, Tube-modeled Compressor), Delay & Echo (Analog Delay, Delay, Multitap Delay), Filter & EQ (FFT Filter, Graphic EQ 10/20/30 bandas, Notch, Parametric EQ, Scientific Filter, Simple Parametric, Low/High/Band Pass), Modulation (Chorus/Flanger, Flanger, Phaser), Noise Reduction/Restoration (Adaptive Noise Reduction, Automatic Click Remover, DeHummer, DeNoise, DeReverb), Reverb (Convolution, Studio, Surround), Special (Distortion, Guitar Suite, Loudness Radar, Mastering, Vocal Enhancer), Stereo Imagery (Graphic Phase Shifter, Stereo Expander), Time & Pitch (Pitch Shifter), Balance, Fill Left/Right, Swap Channels, Invert, Mute, Volume, Bass, Treble.
- **Audio Track FX**, **VST3 / AU plugins**, **Voice-over Record** direto na timeline, **Audio Gain**, **Normalize Peak**, **Adjust Gain to Match Loudness**.
- **Edit in Audition** (envia o clipe ou sequência).
- **Adobe Stock** de áudio e **música integrada** (Adobe Stock audio e trilhas licenciadas na versão de 2025+).
- **Sound effects gerados por IA** (Firefly, 2026, em beta em algumas versões).

---

## 10. IA e automações (Adobe Sensei / Firefly)

- Auto Reframe, Scene Edit Detection, Morph Cut, Color Match com rosto, Auto Tone, Auto Ducking, Remix, Enhance Speech, Speech to Text, tradução de legendas, Text-Based Editing com remoção de pausas, Object Masking, **Media Intelligence (busca semântica)**, **Generative Extend**, **Firefly Boards → sequência automática** (26.3), **AI Assistant panel** (27.0 — tarefas repetitivas e complexas por comando de linguagem natural), **Content Credentials** na exportação (26.3).

---

## 11. Exportação e entrega

- **Export mode** (tela própria): destinos (Media File, YouTube, Vimeo, TikTok, X, Behance, Facebook, Frame.io), presets populares, configuração de formato/codec, **match source**, bitrate CBR/VBR 1 e 2 passes, **codificação por hardware** (NVENC, Quick Sync, AMD, Apple), **Smart Rendering**, intervalo (sequência inteira, In/Out, área de trabalho, personalizado), recorte, escala (ajustar, preencher, esticar), **efeitos na exportação** (LUT, overlay de imagem, timecode, nome, **SDR conform**, **Video Limiter**, **Loudness normalization**), legendas embutidas ou separadas, metadados XMP, **Content Credentials**, **exportar quadro**, **exportar áudio separado**, **fila no Media Encoder** (vários destinos, watch folders, presets).
- Codecs de saída: H.264, HEVC (até 10 bits 4:2:2, HDR10, HLG), AV1, ProRes (todos), DNxHR/HD, GoPro CineForm, AVC-Intra, XAVC, JPEG2000, sequências DPX/EXR/TIFF/PNG/JPEG, GIF animado, MP3/AAC/WAV/AIFF, MXF, QuickTime com alfa.
- Exportar **OMF, AAF, EDL, Final Cut XML**, **OTIO** (OpenTimelineIO).
- **Quick Export** (botão no topo).

---

## 12. Interface e personalização

- **Workspaces**: Editing, Assembly, Color, Effects, Audio, Graphics/Captions, Libraries, Learning, Metalogging, All Panels, Production, Review; criar e salvar workspaces; **reset**; painéis encaixáveis, flutuantes, empilhados (**stacked panels**), maximizar painel (`), abas.
- Interface redesenhada (2025): **Spectrum** design, tema escuro/mais escuro/claro, tamanho da fonte da UI, brilho da interface, ícones novos, cantos arredondados nos clipes, **cores de rótulo personalizáveis**, contraste de destaque.
- **Keyboard Shortcuts** totalmente remapeáveis (layout visual do teclado, presets de Avid, Final Cut, presets do próprio usuário), **atalhos de painel**.
- **Preferências**: Auto Save, Appearance, Audio, Audio Hardware, Auto Save, Capture, Collaboration, Control Surface (Mackie, EUCON, Tangent), Device Control, Graphics, Labels, Media, Media Cache, Memory, Playback, Sync Settings, Timeline (duração padrão de transição/imagem, comportamento do playhead, snapping), Trim.
- Superfícies de controle (Loupedeck, Tangent, Logitech MX Creative Console), **painéis de cor** (Tangent).
- **Learn panel** com tutoriais interativos, **Libraries** (Creative Cloud), **Extensions/UXP plugins**, API de scripting (ExtendScript → UXP).
- **Productions**, **Frame.io** com comentários desenhados no quadro e exibidos como marcadores na timeline.

---

## 13. Premiere no iPhone (2025+)

App gratuito para iPhone com timeline multifaixa ilimitada (vídeo e áudio), precisão de quadro, legendas animadas automáticas, **Enhance Speech**, efeitos de voz, **geração de efeitos sonoros por IA** (descrevendo ou imitando com a voz), **Firefly Generative Extend**, imagens/vídeos gerados com Firefly, Adobe Stock gratuito, fontes Adobe, exportação 4K HDR sem marca d'água, envio direto para TikTok/YouTube/Instagram e para o Premiere desktop.

---

## 14. O que levar para o Magnata

| Recurso do Premiere | Magnata |
|---|---|
| Todas as ferramentas de timeline (Ripple, Roll, Slip, Slide, Rate Stretch, Razor, Track Select) | **[M+]** com gestos e modos de toque (ver 06-timeline) |
| Faixas ilimitadas com targeting, sync lock, solo/mute/lock | **[M+]** |
| Multicâmera até 16 ângulos | **[M+]** sincronizar até 16 câmeras, incluindo celulares diferentes |
| Text-Based Editing | **[M+]** |
| Effect Controls + keyframes com gráfico de velocidade | **[M+]** editor de curvas tocável |
| Lumetri + Color Mode | **[M+]** substituído por um módulo nível Resolve (ver 07) |
| Essential Graphics / mogrt | **[M+]** "Cápsulas" de motion editáveis |
| Essential Sound / Remix / Enhance Speech | **[M+]** |
| Proxies, Productions, Team Projects, Frame.io | **[M]** proxies automáticos + colaboração em nuvem |
| Export mode, Media Encoder, fila | **[M]** fila de exportação em segundo plano |
| Workspaces e painéis encaixáveis | **[M+]** layouts adaptativos para celular, tablet dobrável e monitor externo |
| Atalhos de teclado, superfícies de controle | **[M]** teclado Bluetooth, mouse, Pencil/S Pen, controles MIDI |
| Media Browser de cartões de câmera, ProRes RAW/BRAW/R3D | **[M]** via USB-C, conforme suporte do aparelho |
| Immersive/VR 360 | **[M]** fase posterior |
| Device control (deck de fita), captura SDI | **[—]** |

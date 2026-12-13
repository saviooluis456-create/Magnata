# 03 — Pesquisa: DaVinci Resolve — inventário completo (foco em cor)

> Versão de referência: DaVinci Resolve **21 / 21.1** (junho e setembro de 2026), com tudo que veio da 18, 19 e 20. O Resolve é organizado em **páginas**: Media, Cut, Edit, Fusion, Color, Fairlight, Deliver e, desde a 21, **Photo**. Também existe o **DaVinci Resolve para iPad** (desde 2023) com as páginas Cut e Color.

---

## 1. Página Media
- Navegador de mídia, **Clone Tool** (cópia de cartões com checksum), **Media Pool** com bins, **Smart Bins** (por metadados, palavras-chave, falante, pessoas detectadas por IA), **Power Bins** (compartilhados entre projetos).
- **Sincronizar áudio** por timecode ou forma de onda, **IntelliSearch** (21: busca por conteúdo da imagem e da fala), **Face detection** e **People bins**, **Slate ID** (21: lê claquete por IA).
- **Optimized Media** e **Proxies**, **Render Cache** (Smart/User), metadados de câmera completos (lente, ISO, abertura, distância focal).
- Formatos RAW: **Blackmagic RAW**, ARRIRAW, R3D, Canon RAW, Sony RAW/X-OCN, ProRes RAW, CinemaDNG, Nikon N-RAW; na 21 também **fotos RAW** (CR3, RW2, RAF, ProRAW, ARW).

## 2. Página Cut (edição rápida)
- **Dual Timeline** (timeline inteira em cima, zoom embaixo), **Source Tape** (todos os clipes como uma fita), **Sync Bin** (multicâmera automático), **Smart Insert**, **Append**, **Ripple Overwrite**, **Close Up** (zoom automático no rosto), **Place on Top**, **Source Overwrite**.
- **Scene Cut Detection**, **Transcrição** (60+ idiomas na 20), **Animated Subtitles** (20), **IntelliScript** (20: monta a timeline a partir de um roteiro), **Multicam SmartSwitch** (20: troca de ângulos por quem está falando), **Audio Assistant** (20: mixagem automática), **Speech Generator** (21: gera voz por texto).
- Mixer de áudio completo e loudness profissional na Cut (20).
- Modo vertical (9:16) e ferramentas de redes sociais, exportação rápida.

## 3. Página Edit
- Timeline com faixas ilimitadas de vídeo e áudio, **stacked timelines** (abas e timelines empilhadas), **compound clips**, **multicam**, **fusion clips**, **adjustment clips**, geradores, títulos (Text+, Fusion titles), **subtítulos**.
- Ferramentas: Selection, **Trim Edit** (ripple, roll, slip, slide numa ferramenta só, conforme onde se clica), **Dynamic Trim** (JKL), **Blade**, **Retime Controls** e **Retime Curve** (velocidade com keyframes), **Speed Warp** (IA, interpolação de quadros), **Optical Flow**, **Frame Blend**.
- **Safe trimming mode** (20: evita sobrescrever edições por acidente), **Keyframe editor** novo (20), **Voice-over palette** (20), **Multi-layer compositing** na timeline (20).
- Inspector: Transform, Cropping, Dynamic Zoom (Ken Burns), Composite (modos de mesclagem), Speed Change, Stabilization, Lens Correction, Retime & Scaling, **Smart Reframe** (IA), Image Scaling.
- Transições (Dissolve, Iris, Motion, Shape, Wipe, Fusion Transitions), **Video Collage** (19), **Fusion titles e efeitos** prontos, **OpenFX** de terceiros.
- Marcadores, flags, cores de clipe, **Timeline Index**, **Edit Index**, comparação de timelines, **Timeline Compare**, conform via XML/AAF/EDL, **OpenTimelineIO**.
- **Colaboração multiusuário** (Blackmagic Cloud): vários editores, coloristas e mixadores no mesmo projeto ao mesmo tempo, com bloqueio por bin e chat.

## 4. Página Fusion (composição nodal)
- **Composição por nós** (oposto das camadas do After Effects): Background, Merge, Transform, MediaIn/MediaOut, Text+, **Text 3D**, Shape tools, **Particles** (pEmitter, pRender, forças), **3D** (Shape3D, Camera3D, Light, Renderer3D, FBX/OBJ/Alembic), **USD** (19+), **Planar Tracker**, **Tracker**, **Camera Tracker**, **Magic Mask** na Fusion, **Rotoscopia** (Polygon, B-Spline, Bitmap), **Paint**, **Keyers** (Delta Keyer, Ultra Keyer, Chroma, Luma, Primatte), **Vector/Optical flow**, **Deep compositing**, **Macros** e **templates** editáveis na Edit, **expressões** (Lua/Simple Expressions), **Multi-merge** (20), **Spline warp**, **Krokodove** (21: mais de 70 ferramentas gráficas novas), **3D Dome light** (20), **imersivo/VR** (20: ferramentas para editar 3D estéreo e VR 180/360 e Apple Immersive Video).

## 5. Página Color — o padrão de ouro

### 5.1 Arquitetura por nós
- **Nós em série (Serial)**, **Paralelos (Parallel)**, **Camadas (Layer Mixer)** com modos de composição, **Splitter/Combiner** (corrigir canais R, G, B separadamente), **Outside node** (inverte a qualificação), **Key Mixer**, **nós compostos (Compound Node)**, **Shared Nodes** (um nó vinculado a vários clipes), **Group grades** (Pre-Clip, Clip, Post-Clip, Timeline), **Timeline grade**, **Fixed nodes** (20: nós fixos no início/fim de todos os clipes), **Node Stack Layers**, **nós com rótulo e cor**, **ligar/desligar nó**, **bypass** de todo o grade, **Node cache**.
- Entrada/saída de **alfa** por nó, **key input/output**, **ligações de matte entre nós**.
- **Color Management por nó** (CST e **ACES Transform** como OFX, conversões de espaço dentro do grade).

### 5.2 Ferramentas primárias
- **Primaries — Color Wheels**: **Lift, Gamma, Gain, Offset**, com master wheels (luminância), **Temperatura, Tint, Contraste, Pivot, Mid/Detail, Color Boost, Shadows, Highlights, Saturação, Hue, Lum Mix**.
- **Primaries — Bars** (controle por canal YRGB) e **Log wheels** (Shadow, Midtone, Highlight, Offset com faixas Low/High Range ajustáveis).
- **HDR Palette** (zonas Black, Dark, Shadow, Light, Highlight, Specular + Global; zonas personalizáveis; exposição em stops, saturação por zona, falloff, **Color Space aware**).
- **Color Warper** (Hue-Saturation e **Chroma-Luma**; grade de pontos arrastáveis que deformam a cor, pins, suavidade; **Chroma Color Warper** e **spline warp** na 20).
- **Curvas**: Custom (YRGB, soft clip, ligar/desligar canais), **Hue vs Hue**, **Hue vs Sat**, **Hue vs Lum**, **Lum vs Sat**, **Sat vs Sat**, **Sat vs Lum**, curvas com pontos, conta-gotas na imagem.
- **RGB Mixer** (misturar canais, preservar luminância, monocromático).
- **Motion Effects**: **Noise Reduction temporal e espacial** (Studio), **Motion Blur** artificial.
- **Color Match** (com cartões ColorChecker, SpyderCheckr, DSC) e **Shot Match** (casar um plano com outro).
- **Auto Color**, **Auto Balance**, **Match to this clip**.

### 5.3 Secundárias e isolamento
- **Qualifier**: HSL, RGB, LUM, **3D Qualifier** (traçar na imagem em espaço 3D), conta-gotas com adicionar/subtrair, **Matte Finesse** (Pre/Post filter, Clean Black, Clean White, Black Clip, White Clip, Blur Radius, In/Out Ratio, Morphological operation — encolher/expandir), **Highlight** (ver só a área selecionada em cinza, preto e branco, ou matte).
- **Power Windows**: Linear (retângulo), Circular, Polygon, Curve (Bézier), Gradient, com **softness** interna/externa, **inverter**, **combinar janelas** (add/subtract), **Window presets**.
- **Tracker**: **Cloud tracker** e **Point tracker**, pan/tilt/zoom/rotação/perspectiva 3D, **Frame/Clip**, **Stabilizer** na página Color, **FX tracker**.
- **Magic Mask 2** (20): IA que separa pessoa, rosto, braços, cabelo, roupas, objetos; agora com um único modo unificado de pessoas e objetos, rastreamento melhor e refinamento.
- **Depth Map v2** (20): mapa de profundidade por IA para isolar primeiro plano/fundo.
- **Surface Tracker** (Studio): rastrear superfícies deformáveis (rosto, camiseta) para colar gráficos.
- **Key**: ganho, offset, **blur**, **key output** para outros nós.
- **Sizing**: Input sizing, Output sizing, Edit sizing, Node sizing, Reference sizing.

### 5.4 Resolve FX (seleção, dezenas de efeitos)
- **Beauty** (Face Refinement — suavizar pele, olhos, lábios, bochechas; **Face Age Transformer** e **Face Reshaper**, 21; **Blemish Removal**, 21), **Relight** (luz virtual 3D a partir de normais), **Film Look Creator** (19: simulação completa de película com halação, bloom, grão, gate weave, flicker, vinheta, pós-processamento), **Halation**, **Film Grain**, **Film Damage**, **Glow**, **Aperture Diffraction**, **Lens Flare**, **Lens Reflections**, **Light Rays**, **Prism Blur**, **Lens Blur**, **Mosaic Blur**, **Radial/Zoom Blur**, **Camera Shake**, **Defocus Background**, **CineFocus** (21: foco por IA, mudar o ponto de foco depois), **UltraSharpen** e **Motion Deblur** (21), **Super Scale** (upscale IA 2x/3x/4x), **Dead Pixel Fixer**, **Deflicker**, **Dust Buster**, **Patch Replacer**, **Object Removal** (IA), **Automatic Dirt Removal**, **Chromatic Aberration Removal**, **Lens Distortion**, **Warper**, **Mirrors**, **Ripple**, **Vortex**, **Watercolor**, **Abstraction**, **Pencil Sketch**, **Edge Detect**, **Emboss**, **Stylize**, **Color Stabilizer**, **Color Compressor**, **Color Space Transform (CST)**, **ACES Transform**, **DCTL** (plugins de cor programáveis em linguagem própria), **Gamut Limiter**, **Gamut Mapping**, **False Colors**, **HSV/Lab channel ops**, **Contrast Pop**, **Detail Recovery**, **Sharpen Edges**, **Soften & Sharpen**, **Text+ no grade**, **Video Signal Legalizer**, **Transform**, **Drop Shadow**, **Vignette**, **Despill**, **3D Keyer**, **Alpha Matte Shrink and Grow**, **Smart Reframe**, **Voice Isolation** (Fairlight) e **IntelliTrack**.

### 5.5 Gerenciamento de cor e HDR
- **DaVinci YRGB Color Managed**, **DaVinci Wide Gamut / Intermediate** (espaço de trabalho), **ACES** (ACEScct, ACEScc, ACES 1.3 e ACES 2.0), **OpenColorIO** como Resolve FX (20), **RCM** com tone mapping e gamut mapping automáticos, espaços de entrada por clipe, **Input/Timeline/Output color space**, **Output DRT**.
- **HDR**: **Dolby Vision** (análise e trims para 100/600/1000 nits), **HDR10+**, **HLG**, **PQ (ST.2084)**, metadados MaxCLL/MaxFALL, **HDR mastering**, monitores de referência via DeckLink/UltraStudio.
- **LUTs**: 1D/3D, .cube, .3dl, .dat, .davlut, VLT; gerar LUT a partir do grade; **LUT browser** com prévia; **ColorTrace** (copiar grades entre timelines).

### 5.6 Escopos
- **Waveform** (Y, YRGB, RGB, croma), **Parade** (RGB, YRGB), **Vectorscope** (com skin tone indicator, 75%/100% targets, 2x zoom), **Histogram**, **CIE Chromaticity** (com gamuts Rec.709/P3/2020), **Gamut 3D**, escalas em **HDR nits**, **até 4 escopos simultâneos**, **Qualifier overlay**, **Video Scopes em janela separada**, **Low/High pass filter** no escopo.

### 5.7 Fluxo de trabalho do colorista
- **Gallery** (stills de referência, **álbuns**, **PowerGrades** compartilhados entre projetos, **Wipe** split/box/venetian/checker/alpha/difference), **Split Screen** (vários quadros na tela), **Reference Wipe** com qualquer still ou clipe da timeline, **Timeline thumbnails** com número e versões.
- **Local/Remote Versions** (várias versões de grade por clipe), **copiar grade** (Ctrl+C / middle click / append node / apply grade from 1 ou 2 clipes atrás), **ripple de alterações** para clipes semelhantes, **Grupos**.
- **Keyframes** por nó e por parâmetro (Static, Dynamic, transição de grade), **Dissolve de grade**.
- **Lightbox** (ver todos os clipes em grade), **Clip filter** (graded, ungraded, flags, cores, tracking etc.).
- **MultiMaster trims** individuais (21.1).
- **Painéis de controle**: Micro Color, Mini, Advanced, Speed Editor, Editor Keyboard; Tangent; **controle por iPad**.
- **Remote grading** (de outro computador ou da nuvem), **Collaborative color**.

## 6. Página Fairlight (áudio)
- Até 2000 faixas, mixer com EQ de 6 bandas e dinâmica por faixa, **Buses** (Main, Sub, Aux), **Automação**, **ADR** (gravação de dublagem com cue list), **Foley sampler**, **Fairlight FX** (Chorus, De-Esser, De-Hummer, Delay, Distortion, Echo, Flanger, Modulation, Multiband Compressor, Noise Reduction, Pitch, Reverb, Stereo Width, Surround Analyzer, Vocal Channel), **Voice Isolation** (IA), **Dialogue Leveler**, **Music Remixer** (IA separa voz, bateria, baixo, outros), **Audio Assistant** (20), **Immersive** (Dolby Atmos, Auro-3D, MPEG-H, 7.1.4, até 9.1.6), **Space View**, **Loudness** (EBU, ATSC, Netflix), **Elastic Wave** (time-stretch), **Fairlight Sound Library**, **Voice Convert** (19+, troca de voz por IA), **Speech Generator** (21).

## 7. Página Photo (21)
- Edição de fotos RAW com todos os recursos de cor, recorte, máscaras IA e exportação em resolução total; **tethering** (fotografar com câmera conectada).

## 8. Página Deliver
- **Render queue** (vários jobs, render remoto), presets (YouTube, Vimeo, TikTok, X, Dropbox, Box, Frame.io, Blackmagic Cloud), **IMF**, **DCP** (cinema), **Individual clips** (render por clipe para VFX), **Single clip**, **codificação por hardware**, H.264/H.265/AV1/ProRes/DNx/Cineform/EXR/DPX/TIFF, **10 e 12 bits**, **alfa**, **4:4:4**, **HDR10/Dolby Vision**, **legendas embutidas**, **loudness**, **Quick Export**.

## 9. DaVinci Resolve para iPad
- Páginas Cut e Color, Blackmagic RAW e ProRes, ACES e HDR, grades sincronizados pela Blackmagic Cloud com o desktop, controle por Apple Pencil e teclado, renderização 4K/8K, suporte a painéis de cor externos.

## 10. Resumo para o Magnata

A conclusão é simples: **o módulo de cor do Magnata precisa ser nodal**, com HDR Palette, Color Warper, curvas completas, qualificador 3D, janelas com rastreamento, Magic Mask, gerenciamento de cor com ACES/DWG/OCIO, escopos de verdade e galeria/PowerGrades. A especificação completa está em [07-cor-nivel-resolve.md](07-cor-nivel-resolve.md). O Resolve mostra também que **páginas especializadas** (Cut, Edit, Color, Fairlight, Fusion) funcionam melhor do que encher uma tela só — essa ideia orienta a navegação do Magnata (ver [05-design](05-design-liquid-glass-retrofuturista.md)).

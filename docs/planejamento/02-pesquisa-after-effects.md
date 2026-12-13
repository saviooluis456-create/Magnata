# 02 — Pesquisa: Adobe After Effects — inventário

> Versão de referência: After Effects 26.x (2026), incluindo o motor **Advanced 3D**. O objetivo não é copiar o After Effects inteiro, e sim trazer para o celular o que dá ao vídeo um acabamento de motion design profissional.

## 1. Composição e camadas
- **Composições** (qualquer resolução até 30.000 px, qualquer fps, duração, cor de fundo), **pré-composições** (precompose), composições aninhadas, **Essential Properties** (expor propriedades de uma pré-comp).
- Tipos de camada: footage, **sólido**, **texto**, **forma (shape)**, **luz**, **câmera**, **nulo (null)**, **camada de ajuste**, **modelo 3D** (OBJ, GLB/GLTF, FBX), **Content-Aware Fill**, **Photoshop/Illustrator** com camadas, **paint**.
- Switches por camada: shy, collapse/continuous rasterize, quality, effects on/off, frame blending, motion blur, adjustment, 3D, solo, lock, label.
- **Parenting** (pick whip) e **hierarquia**, **Track Matte** (alpha, alpha invertido, luma, luma invertido) escolhendo qualquer camada como matte, **Preserve Underlying Transparency**, **blend modes** (≈ 38 modos, incluindo Stencil/Silhouette Alpha/Luma, Alpha Add, Luminescent Premul).
- **Motion blur** por camada (shutter angle/phase, amostras), **frame blending**, **time remap**, **time stretch**, **freeze frame**, **reverse**.

## 2. Animação
- Keyframes em todas as propriedades, **Graph Editor** (Value Graph e Speed Graph), **Easy Ease**, **Roving keyframes**, **keyframes espaciais com trajetória (motion path)** editável, **Auto-Orient** ao longo da trajetória, **Motion Sketch**, **Smoother**, **Wiggler**, **sequenciar camadas**, **Keyframe Assistant**.
- **Expressions** (JavaScript): wiggle, loopOut, linear/ease, valueAtTime, sampleImage, sourceRectAtTime, controles de expressão (Slider, Angle, Checkbox, Color, Point, 3D Point, Layer, Dropdown), **Expression editor** com autocompletar.
- **Puppet tools**: Puppet Position, Starch, Bend, Advanced, Overlap; **Puppet mesh** com animação por gravação.
- **Motion Graphics Templates** (.mogrt) e **Essential Graphics panel** com controles e grupos, **Responsive Design — Time** (proteger regiões ao esticar).
- **Templates de propriedade** e **Animation Presets** (texto incluído).

## 3. Texto
- **Text animators** por caractere/palavra/linha com **Range Selector** (início/fim/offset, formas — quadrado, rampa, triângulo, redondo, suave), **Wiggly Selector**, **Expression Selector**; animar posição, escala, rotação, opacidade, tracking, cor, desfoque, inclinação, baseline, caracteres aleatórios.
- **Texto em trajetória**, **texto 3D por caractere**, **texto 3D extrudado** (bevel, profundidade), parágrafo e caixa de texto, estilos e fontes variáveis, **texto vertical**, **Source Text** animável, **Text Styles** reutilizáveis.

## 4. Formas e vetores
- Shape layers com Fill, Stroke (tracejado, afinar, ondular, cap/join), **Gradient Fill/Stroke**, **Merge Paths**, **Offset Paths**, **Pucker & Bloat**, **Repeater**, **Round Corners**, **Trim Paths** (efeito de desenho), **Twist**, **Wiggle Paths**, **Wiggle Transform**, **Zig Zag**.
- Ferramentas de forma: retângulo, retângulo arredondado, elipse, polígono, estrela; **Pen** com Bézier; importar Illustrator como formas.

## 5. Máscaras, rotoscopia e rastreamento
- Máscaras com modos (Add, Subtract, Intersect, Lighten, Darken, Difference), **feather variável** por ponto, expansão, opacidade, **Mask Tracker**.
- **Roto Brush 3** (IA, separa assunto quadro a quadro), **Refine Edge** (cabelo, motion blur, decontaminação de cor), **Content-Aware Fill** para remover objetos em vídeo.
- **Tracker**: rastreamento de 1, 2 e 4 pontos (posição, rotação, escala, perspectiva/corner pin), **3D Camera Tracker** (resolve a câmera e cria câmera 3D com pontos de chão), **Mocha AE** (rastreamento planar), **Face Tracking** (contorno e pontos detalhados do rosto), **Warp Stabilizer**.

## 6. Efeitos (seleção ampla)
- **Keying**: Keylight 1.2, Advanced Spill Suppressor, Key Cleaner, Linear Color Key, Extract, Inner/Outer Key.
- **Geração**: Fractal Noise, Turbulent Noise, Cell Pattern, Gradient Ramp, 4-Color Gradient, Audio Spectrum, Audio Waveform, Beam, Lightning (Advanced), Radio Waves, Stroke, Vegas, Write-on, Grid, Checkerboard, Fill, Ellipse, Lens Flare, Scribble.
- **Simulação**: CC Particle World, CC Particle Systems II, Particle Playground, CC Rainfall, CC Snowfall, CC Bubbles, CC Drizzle, CC Pixel Polly, Shatter, Card Dance, Caustics, Wave World, Foam.
- **Distorção**: Displacement Map, Liquify, Mesh Warp, Bezier Warp, Optics Compensation, Polar Coordinates, Ripple, Turbulent Displace, Warp, CC Bend It, CC Cylinder, CC Sphere, CC Page Turn, Reshape, Detail-preserving Upscale.
- **Desfoque**: Camera Lens Blur (com mapa de profundidade e íris), Bilateral, Box, Channel, Directional, Fast Box, Gaussian, Radial, Smart, CC Radial Fast Blur, CC Vector Blur.
- **Estilização**: Glow, Cartoon, Mosaic, Motion Tile, Posterize, Roughen Edges, Scatter, Strobe, Threshold, CC Kaleida, CC Glass, CC Burn Film, CC Plastic, Find Edges, Emboss.
- **Perspectiva**: 3D Glasses, Bevel Alpha, Drop Shadow, Radial Shadow, CC Cylinder, CC Spotlight.
- **Tempo**: Echo, Pixel Motion Blur, Posterize Time, Time Difference, Time Displacement, Timewarp, CC Force Motion Blur, CC Wide Time.
- **Ruído**: Add Grain, Match Grain, Remove Grain, Dust & Scratches, Median, Noise.
- **Cor**: Lumetri, Curves, Levels, Hue/Saturation, Colorama, Exposure, Tritone, CC Toner, Change to Color, Leave Color, Vibrance, Black & White, Selective Color, Photo Filter, Color Link.
- **Utilitários**: Apply Color LUT, Cineon Converter, Color Profile Converter, HDR Compander, HDR Highlight Compression, Grow Bounds, OCIO.

## 7. 3D (Advanced 3D)
- Motor **Advanced 3D** (GPU) com **modelos 3D importados** (GLB, OBJ, FBX), **meshes paramétricas** (cubo, esfera, cilindro, cone, plano, toro), **materiais Substance 3D** (.sbsar, 26.0), **Environment light** com HDRI, luzes Point/Spot/Parallel/Ambient com **sombras** (múltiplas, 26.2), **displacement de mesh** (26.2), **gizmo único para várias camadas** (26.2), **profundidade de campo** em 3D (26.3), comandos auxiliares (ligar câmera a luz, aplicar efeitos 2D em objetos 3D), **câmeras** com zoom, foco, abertura, íris, **câmera de 1 ou 2 nós**, **ferramentas de navegação 3D** (orbit, pan, dolly), **visualizações múltiplas** (frente, topo, lateral, câmera ativa), **animações embutidas de modelos**.
- Texto e formas **extrudados** com bevel.

## 8. Render e desempenho
- **Render Queue**, Media Encoder, **multi-frame rendering**, **Speculative Preview** (renderiza em segundo plano quando ocioso), **cache em disco**, **Composition Profiler** (mostra quais camadas/efeitos pesam mais), **Region of Interest**, previews com resolução reduzida, **Fast Draft**.

## 9. Outros
- **Scripts e extensões** (ExtendScript, CEP, UXP), **Dynamic Link** com Premiere, **Character Animator** (marionetes animadas pela webcam), **Libraries**, **Properties panel** contextual (2024+), **gerenciamento de cor OCIO/ACES**, 32 bits por canal (float), HDR.

## 10. O que levar para o Magnata

| After Effects | Magnata |
|---|---|
| Keyframes + Graph Editor + trajetória espacial | **[M+]** editor de curvas no toque, com predefinições de easing visuais |
| Text animators com seletores | **[M+]** "Animador de texto" por letra/palavra/linha com presets e modo avançado |
| Shape layers + Trim Paths + Repeater | **[M]** |
| Parenting, nulos, track matte | **[M]** |
| Expressions | **[M+]** "Ligações" visuais sem código + modo de expressão JS para avançados |
| Roto Brush / Object mask / Content-Aware Fill | **[M+]** IA no aparelho (segmentação e inpainting) |
| Tracker 1/2/4 pontos, planar, câmera 3D, rosto | **[M]** |
| Partículas, Fractal Noise, simulações | **[M]** partículas em GPU (compute shaders) |
| Advanced 3D com modelos, luzes, sombras, DOF | **[M]** fase posterior, com captura LiDAR no iPhone Pro |
| Puppet tools | **[M]** fase posterior |
| Render Queue, multi-frame, Speculative Preview | **[M+]** pré-render ocioso em segundo plano |

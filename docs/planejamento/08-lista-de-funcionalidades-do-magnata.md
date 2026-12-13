# 08 — Lista consolidada de funcionalidades do Magnata

Prioridades: **P0** = lançamento (MVP Pro), **P1** = primeira grande atualização, **P2** = depois.
Origem: PR = Premiere, AE = After Effects, DR = DaVinci Resolve, CC = CapCut, CA = Captions/Mirage, IS = InShot, LF = LumaFusion, FC = Final Cut, AV = Avid, MS = já existe no Magnata Studio (PWA).

## 1. Projeto e mídia
| Funcionalidade | Origem | Prioridade |
|---|---|---|
| Projetos com várias sequências, salvamento contínuo, versões | PR | P0 |
| Importar da galeria, arquivos, USB-C (SSD/cartão), nuvem (iCloud, Drive, Dropbox), outro celular por Wi-Fi | PR/LF | P0 |
| Proxies automáticos em segundo plano + troca proxy/original | PR/DR | P0 |
| Pastas, pastas inteligentes, rótulos, classificação, metadados | PR/DR | P0 |
| Busca por conteúdo (objetos, pessoas, falas, texto na imagem) | PR/DR | P1 |
| Sincronizar áudio externo por forma de onda | PR/DR | P0 |
| Transcrição de toda a mídia (Whisper no aparelho) | PR/DR/MS | P0 |
| Formatos: H.264, HEVC 8/10 bits, ProRes (e RAW no iPhone Pro), AV1, VP9, MOV/MP4/MKV, sequências de imagem, GIF, WebP, HEIC, RAW de foto, áudio WAV/MP3/AAC/FLAC/ALAC/OPUS | PR/DR | P0/P1 |
| BRAW, R3D, ARRIRAW | DR | P2 |
| Importar/exportar FCPXML, XML Premiere, EDL, AAF, OTIO | PR/DR/LF | P1 |
| Câmera Pro integrada (Log, ProRes, falsa cor, zebra, timecode, multicâmera entre celulares) | FC/Blackmagic | P1 |

## 2. Timeline e edição — ver [06-timeline](06-timeline.md)
| Funcionalidade | Origem | Prioridade |
|---|---|---|
| Faixas ilimitadas de todos os tipos, pastas de faixas | PR/DR | P0 |
| Ripple, Roll, Slip, Slide, Rate Stretch, Razor, Track Select | PR/AV | P0 |
| Insert/Overwrite/Replace/Fit to Fill/Place on Top/Append | PR/DR | P0 |
| Magnetismo, háptico, lupa de precisão de corte | novo | P0 |
| Keyframes em tudo + editor de curvas | PR/AE/CC | P0 |
| Velocidade constante, rampas, fluxo óptico, interpolação IA | PR/DR/CC | P0 (IA P1) |
| Sequências aninhadas, clipes compostos, timelines empilhadas | PR/DR | P0 |
| Multicâmera até 16 ângulos, troca automática por falante | PR/DR | P1 |
| Edição por texto (transcrição) | PR/CA | P0 |
| Remover silêncios e palavras de preenchimento | CA/PR/MS | P0 |
| Marcadores, índice da timeline, minimapa | PR/DR | P0 |
| Desfazer ilimitado persistente, histórico, instantâneos | PR | P0 |
| Auditions (várias versões de um clipe no mesmo lugar) | FC | P1 |

## 3. Composição, transformação e máscaras
| Funcionalidade | Origem | Prioridade |
|---|---|---|
| Posição, escala, rotação, âncora, recorte, espelho, opacidade | todos | P0 |
| 27+ modos de mesclagem | PR/AE | P0 |
| Máscaras de forma, Bézier, texto, com feather e rastreamento | PR/AE/CC | P0 |
| Chroma key avançado (estilo Ultra Key/Delta Keyer) | PR/DR | P0 |
| Remoção de fundo / máscara de objeto por IA com rastreamento | PR/DR/CC | P0 |
| Rastreamento de objeto (texto/adesivo segue), planar, rosto | AE/CC | P1 |
| Estabilização (incluindo horizonte e rolling shutter) | PR/DR | P0 |
| Remover objeto (inpainting em vídeo) | AE/DR | P1 |
| Reenquadrar automático para 9:16/1:1/4:5/16:9 | PR/DR/CC | P0 |
| Track matte com qualquer camada, parenting, nulos | AE | P1 |
| Motion blur por camada | AE | P1 |
| Composição 3D (modelos, câmera, luzes, sombras, DOF) | AE/DR | P2 |

## 4. Cor — ver [07-cor-nivel-resolve](07-cor-nivel-resolve.md)
| Funcionalidade | Origem | Prioridade |
|---|---|---|
| Gerenciamento de cor (DWG/ACES/OCIO), detecção de Log, HDR | DR/PR | P0 |
| Árvore de nós + modo simples em camadas | DR | P0 |
| Rodas LGGO, barras, log wheels, HDR palette | DR | P0 |
| Curvas completas, Color Warper | DR | P0 / P1 |
| Qualificador HSL/3D, Power Windows, rastreamento | DR | P0 |
| Máscara mágica IA, máscaras semânticas, profundidade | DR | P1 |
| Escopos (forma de onda, parade, vetorscópio, histograma, CIE, falsa cor) | DR/PR | P0 |
| Galeria, PowerGrades, wipe, versões, copiar grade | DR | P0 |
| Look de película completo, halação, grão, difusão | DR/MS | P0 |
| Beleza, relight, foco cinematográfico, super scale | DR/CC | P1 |
| LUTs .cube/.3dl, 94 LUTs embutidas | todos/MS | P0 |
| Copiar visual de referência | MS/PR | P0 |
| Dolby Vision / HDR10+ na exportação | DR/PR | P1 |

## 5. Efeitos e transições
| Funcionalidade | Origem | Prioridade |
|---|---|---|
| 135+ efeitos GPU (portar os GLSL do Magnata Studio) | MS/CC | P0 |
| Biblioteca de efeitos estilo Premiere/Resolve (desfoques, distorções, luz, estilização, tempo, ruído) | PR/DR/AE | P0/P1 |
| Partículas em GPU, fractal noise, raios, flares | AE/DR | P1 |
| 51+ transições com som (do MS) + transições estilo Film Impact/CapCut | MS/PR/CC | P0 |
| Morph Cut (esconder jump cut em entrevista) | PR | P1 |
| Efeitos de corpo que seguem a pessoa (aura, contorno, clones) | CC | P1 |
| Efeitos de câmera (16 do MS) + movimento de câmera IA | MS/CC | P0 |
| Camadas de ajuste | PR/DR | P0 |
| Presets de efeitos do usuário, favoritos | PR | P0 |
| Shaders do usuário (GLSL/Metal) | DR (DCTL) | P2 |

## 6. Texto, gráficos e legendas
| Funcionalidade | Origem | Prioridade |
|---|---|---|
| Texto completo (fontes, variáveis, preenchimentos, contornos múltiplos, sombra, fundo, gradiente) | PR/AE | P0 |
| Animador de texto por letra/palavra/linha com seletores | AE | P0 (presets) / P1 (avançado) |
| Texto 3D extrudado, texto em trajetória | AE | P2 |
| Formas vetoriais, trim paths, repetidor | AE | P1 |
| Templates de motion (28 do MS + novos), importar Lottie | MS/PR | P0 |
| Legendas automáticas com 46+ estilos (do MS), destaque, emojis, palavras-chave | CA/CC/MS | P0 |
| Legendas múltiplas por idioma, SRT/VTT/SCC/TTML, queimar ou separar | PR | P0 |
| Tradução de legendas | PR/CC | P1 |
| Dublagem com voz clonada e lip sync | CA/CC | P2 |
| Créditos rolando, contagem, lower thirds | PR | P0 |

## 7. Áudio
| Funcionalidade | Origem | Prioridade |
|---|---|---|
| Mixer com faders, pan, mute/solo, buses, automação | PR/DR | P0/P1 |
| EQ paramétrico, compressor, limiter, gate, de-esser, reverb, delay | PR/DR | P0 |
| Estúdio de voz (RNNoise, de-reverb, EQ, compressão, LUFS) | MS/PR | P0 |
| Isolar voz / separar faixas (voz, bateria, baixo, outros) | DR/CC | P1 |
| Ducking automático, loudness por plataforma (−14 LUFS etc.) | PR/MS | P0 |
| Remix de música para a duração | PR | P1 |
| Trilha automática + 37 músicas + 73 SFX (do MS) | MS | P0 |
| Narração gravada na timeline, efeitos de voz | todos | P0 |
| Texto para fala, clonar voz | CC/CA/DR | P1 |
| Áudio espacial / Atmos | DR | P2 |
| Sincronizar cortes com batida | CC/MS | P0 |

## 8. IA
| Funcionalidade | Origem | Prioridade |
|---|---|---|
| Edição automática (cortes, zooms, b-roll, legendas, SFX) | CA/CC | P1 |
| Vídeo longo → cortes curtos com pontuação de viralidade | CC/CA | P1 |
| Montagem por roteiro | DR | P1 |
| Correção de olhar (eye contact) | CA | P2 |
| Estender clipe com IA, gerar b-roll, imagem para vídeo | PR/CC | P2 (nuvem) |
| Assistente por comando de voz/texto ("deixa tudo mais quente e corta as pausas") | PR 27/DR 21.1 | P1 |
| Credenciais de conteúdo (C2PA) na exportação | PR | P1 |

## 9. Exportação e entrega
| Funcionalidade | Origem | Prioridade |
|---|---|---|
| Até 4K 60/120 fps (8K onde o aparelho suportar), HEVC 10 bits, H.264, AV1, ProRes | todos | P0 |
| HDR10, HLG, Dolby Vision (iPhone) | PR/DR | P0/P1 |
| Fila de exportação em segundo plano, várias saídas de uma vez | PR/DR | P0 |
| Presets por rede social + publicação direta | CC/PR | P0 |
| Smart rendering (sem recomprimir trechos sem mudança) | PR | P1 |
| Exportar quadro, GIF, só áudio, alfa (ProRes 4444/HEVC com alfa) | PR | P0 |
| Normalização de loudness na saída | PR/MS | P0 |

## 10. Colaboração e nuvem
| Funcionalidade | Origem | Prioridade |
|---|---|---|
| Sincronização do projeto entre celular, tablet e PC | DR/CC | P1 |
| Revisão por link com comentários desenhados no quadro | PR (Frame.io) | P1 |
| Edição em equipe ao mesmo tempo | DR | P2 |
| Brand kit (cores, fontes, logos, estilos de legenda) | CC/CA | P1 |

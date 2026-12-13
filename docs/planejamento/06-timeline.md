# 06 — Timeline nível Premiere (no toque)

## 1. Metas

- **Faixas ilimitadas** de vídeo, áudio, texto, gráficos, ajuste, legenda e efeito. Meta testada: **1.000 faixas e 50.000 clipes** num projeto, com rolagem e zoom a 120 fps. Na prática, o limite é a memória do aparelho, não o app.
- **Precisão de quadro** e, no áudio, **precisão de amostra** (subframe).
- Mistura livre de **fps** (24, 25, 30, 50, 60, 120, VFR do celular) e de **resoluções** na mesma timeline, com conformação automática.
- Sequências de até **8K** (4K/60/120 garantido nos aparelhos-alvo).
- Nada trava: toda edição é aplicada no modelo em < 1 ms e a prévia atualiza no próximo quadro.

## 2. Estrutura

- **Projeto** → várias **Sequências (timelines)** → **Faixas** → **Clipes**.
- Tipos de faixa: Vídeo, Áudio (mono, estéreo, 5.1, 7.1.4/Atmos, adaptativa), Texto/Gráficos, Legenda (várias, uma por idioma), Ajuste (efeitos/cor sobre tudo abaixo), Marcadores, **Faixa de cor** (grade de timeline, opcional), **Faixa de câmera** (movimento virtual sobre toda a composição).
- **Faixa principal magnética opcional** (estilo CapCut/Final Cut): cada sequência pode ter a V1 magnética ligada ou desligada.
- **Pastas de faixas (Track Folders)**: agrupar 30 faixas numa pasta recolhível (ex.: "Legendas", "SFX", "B-roll"), com mute/solo/lock da pasta inteira.
- **Sequências aninhadas** (abrir em aba nova ou **editar no lugar** — expande o aninhado dentro da timeline atual sem sair dela).
- **Clipes compostos**, **multicâmera** (até 16 ângulos), **clipes mesclados** (vídeo + áudio externo).
- **Timelines empilhadas** (duas sequências abertas, uma sobre a outra, arrastar entre elas).

## 3. Controles por faixa
Olho (saída), Mute, Solo, Lock, Sync Lock, Targeting (para onde vai a próxima inserção), Source Patching, nome, cor, altura (5 alturas + arrastar), mostrar miniaturas (contínua/início/início-fim/nenhuma), mostrar forma de onda (normal/retificada/espectral), mostrar keyframes, **opacidade da faixa**, **modo de mesclagem da faixa**, **volume e pan da faixa** (com automação), **efeitos de faixa**.

## 4. Ferramentas

| Ferramenta | No toque | Com teclado/mouse |
|---|---|---|
| Seleção | Tocar; arrastar para mover; toque longo para menu | V |
| Seleção de faixa adiante/atrás | Botão + tocar no clipe | A / Shift+A |
| Ripple Edit | Arrastar a borda (modo padrão "Ripple" ligado) | B |
| Rolling Edit | Arrastar o **ponto de corte** entre dois clipes | N |
| Rate Stretch | Modo "Esticar" + arrastar borda | R |
| Cortar (razor) | Botão ✂ no playhead, ou **deslizar o dedo verticalmente** sobre o clipe | C / S |
| Cortar todas as faixas | Toque longo em ✂ | Shift+C / Ctrl+Shift+K |
| Slip | **Dois dedos** arrastando dentro do clipe | Y |
| Slide | Toque longo + arrastar com ⌥ (botão modificador na tela) | U |
| Trim dinâmico (JKL) | Modo Trim com jog wheel na tela | J K L |
| Insert / Overwrite / Replace / Fit to Fill / Place on Top / Append | Arrastar da mídia para zonas que aparecem no monitor (estilo Resolve) | , . F11 F12 |
| Lift / Extract / Ripple Delete | Menu do clipe ou gesto de "jogar fora" | ; ' Shift+Del |
| Fechar gaps | Toque no gap → "Fechar"; botão "Fechar todos" | — |
| Swap (trocar posições) | Arrastar com modificador "Trocar" | Ctrl+Alt arrastar |
| Match Frame / Reverse | Menu | F / Shift+R |
| Congelar quadro / Frame hold | Menu | — |
| Caneta de keyframes | Modo caneta: tocar na linha de volume/opacidade | P |
| Zoom | Pinça horizontal; pinça vertical = altura das faixas | = / − / \ |
| Navegar entre cortes | Deslizar no transporte | ↑ ↓ |

- **Barra modificadora na tela** (⇧ ⌥ ⌘ virtuais) para quem não tem teclado: segura com o polegar esquerdo e edita com o direito.
- **Seleção múltipla**: laço com dois dedos (arrastar retângulo), tocar com dois dedos para adicionar, "selecionar tudo à direita do playhead".
- **Agrupar, vincular/desvincular, ativar/desativar, renomear, rótulo de cor, colar atributos (escolhendo quais), remover atributos, substituir mantendo atributos, duplicar, copiar entre sequências.**

## 5. Encaixe, precisão e feedback
- **Magnetismo** em playhead, cortes, marcadores, keyframes, batidas e In/Out, com háptico em cada encaixe; liga/desliga por botão de ímã.
- **Lupa de precisão**: ao arrastar uma borda, aparece uma lupa em vidro com os dois quadros do corte (como o Trim Monitor do Premiere) e o deslocamento em quadros (+3f).
- **Arrastar devagar = mais preciso** (aceleração dinâmica): quanto mais devagar o dedo, menor o passo (até subquadro de áudio).
- **Nudge** por quadro com botões ◀ ▶ (e 5/10 quadros com toque longo).
- Digitação de **timecode** para mover o playhead ou um clipe (+15, −1:00).

## 6. Velocidade e tempo
- Velocidade constante (0,01x a 100x), reverso, manter tom, **rampas com keyframes de velocidade** (time remapping), presets de curva (Montagem, Herói, Bala, Flash), **interpolação**: amostragem, mistura, **fluxo óptico** e **IA (estilo Speed Warp)** para câmera lenta suave a partir de 30/60 fps.
- Conformar 120/240 fps para 24/30 em câmera lenta real com um toque.

## 7. Keyframes e animação na timeline
- Keyframes visíveis no clipe; **editor de curvas** abre numa folha (valor e velocidade), alças de Bézier tocáveis, presets de easing (linear, ease, back, elastic, bounce, steps), **copiar/colar keyframes** entre clipes e propriedades, **mover vários keyframes** juntos, **escalar tempo** de um grupo de keyframes.

## 8. Marcadores e organização
- Marcadores de sequência e de clipe com cor, nome, comentário, duração, tipo (capítulo, tarefa, batida, comentário de revisão), **painel de marcadores**, gerar marcadores automáticos por batida, por fala, por mudança de cena.
- **Índice da timeline** (lista de todos os clipes, efeitos, gaps, mídia offline) com busca.
- **Mapa da timeline** (minimapa no topo) para projetos longos.

## 9. Edição por texto, multicâmera e IA na timeline
- **Edição por transcrição** (como Premiere/Descript): apagar texto = apagar vídeo; remover pausas e palavras de preenchimento; reordenar parágrafos.
- **Multicâmera**: sincronizar por áudio/timecode/marcador/flash; cortar ao vivo tocando nos ângulos durante a reprodução; **troca automática por quem fala** (SmartSwitch).
- **Corte por batida**, **detecção de cena**, **montagem automática por roteiro** (IntelliScript), **gerar extensão** de clipe (Generative Extend).

## 10. Desempenho (como a timeline aguenta milhares de faixas)
- **Virtualização**: só faixas e clipes visíveis são desenhados; o resto existe só no modelo.
- Desenho da timeline em GPU (Metal/Vulkan), não em views do sistema; miniaturas e formas de onda em **cache em mosaico** (tiles) com níveis de detalhe.
- Modelo de dados imutável com **árvore de intervalos** por faixa (busca O(log n)) e histórico de desfazer por diferenças (patches), ilimitado e persistente.
- Edição "otimista": o modelo muda na hora, o render se ajusta em segundo plano.
- **Pré-render inteligente** quando o aparelho está ocioso/carregando (barra verde/amarela/vermelha como no Premiere).

## 11. Histórico
- **Desfazer/refazer ilimitado**, **painel de histórico** (voltar para qualquer ponto), **instantâneos** nomeados, **versões** do projeto, desfazer que sobrevive ao fechar o app.

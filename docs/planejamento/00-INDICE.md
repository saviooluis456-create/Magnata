# Magnata Pro — Planejamento do editor de vídeo nativo (Android + iPhone)

> Documento de planejamento. Nada aqui é código ainda: é o mapa de tudo o que o app precisa ter, de onde veio cada ideia e em que ordem construir.
> Data da pesquisa: dezembro de 2026.

## Visão em uma frase

Um editor de vídeo para celular com **timeline nível Premiere**, **cor nível DaVinci Resolve**, **motion graphics nível After Effects** e **velocidade/IA nível CapCut e Captions**, com visual **retrofuturista anos 70/90 em Liquid Glass**, nos modos **noturno** e **diurno**, editando e exportando até **4K a 60 e 120 fps**.

## Como ler este planejamento

| Arquivo | Conteúdo |
|---|---|
| [01-pesquisa-premiere.md](01-pesquisa-premiere.md) | Inventário completo do Adobe Premiere (o mais detalhado de todos) |
| [02-pesquisa-after-effects.md](02-pesquisa-after-effects.md) | Inventário do After Effects (motion, composição, 3D) |
| [03-pesquisa-davinci-resolve.md](03-pesquisa-davinci-resolve.md) | Inventário do DaVinci Resolve, com foco total na correção de cor |
| [04-pesquisa-apps-mobile.md](04-pesquisa-apps-mobile.md) | CapCut, Captions (Mirage), InShot, VN, LumaFusion, KineMaster, Edits, Final Cut para iPad, Splice, PowerDirector, Filmora, Vegas, Avid, Final Cut Pro |
| [05-design-liquid-glass-retrofuturista.md](05-design-liquid-glass-retrofuturista.md) | Linguagem visual, cores, tipografia, materiais, telas, animações, temas dia e noite |
| [06-timeline.md](06-timeline.md) | Especificação da timeline (camadas ilimitadas, ferramentas, gestos) |
| [07-cor-nivel-resolve.md](07-cor-nivel-resolve.md) | Especificação do módulo de cor (nós, rodas, curvas, HDR, escopos) |
| [08-lista-de-funcionalidades-do-magnata.md](08-lista-de-funcionalidades-do-magnata.md) | Lista consolidada do que o Magnata terá, por módulo e por prioridade |
| [09-o-que-nenhum-app-tem.md](09-o-que-nenhum-app-tem.md) | **Ideias inéditas**: o que nenhum dos apps pesquisados oferece |
| [10-arquitetura-e-roadmap.md](10-arquitetura-e-roadmap.md) | Tecnologia, motor de render, desempenho 4K/120, fases e metas |

## Princípios que valem para tudo

1. **Nada trava.** A interface roda a 120 Hz em aparelhos ProMotion/LTPO. O player nunca bloqueia a UI. Toda operação pesada vai para segundo plano com progresso visível e pode ser cancelada.
2. **Nada se perde.** Salvamento contínuo, histórico infinito de desfazer, versões do projeto e recuperação após falha.
3. **Profundidade escondida, simplicidade na frente.** Quem quer só cortar e legendar faz em 30 segundos. Quem quer nós de cor, keyframes com curvas de Bézier e 300 faixas encontra tudo, sem que isso polua a tela do iniciante.
4. **Toque primeiro.** Tudo que o Premiere faz com mouse e teclado precisa de um gesto equivalente. Teclado, mouse, Apple Pencil e S Pen são extras, não requisitos.
5. **Paridade Android e iPhone.** Mesmo projeto abre nos dois. Recursos que dependem de hardware (ProRes RAW, Apple Log 2, Dolby Vision, 10 bits) se ajustam ao aparelho sem quebrar o projeto.
6. **Qualidade de cinema.** Pipeline em ponto flutuante de 16 ou 32 bits, gerenciamento de cor real (ACES / DaVinci Wide Gamut / OCIO), exportação sem perda de qualidade.

## Relação com o Magnata Studio atual (PWA)

O repositório já tem o **Magnata Studio**, um PWA em React + WebGL + WebCodecs com timeline multifaixa, 94 LUTs, rodas de cor, 135 efeitos, legendas com Whisper, trilha automática e copiar visual. Esse código é um **protótipo valioso**: a lógica de timeline, os shaders GLSL, os estilos de legenda, a análise de câmera/LOG e o color match podem ser portados. O app nativo descrito aqui é a **próxima geração**, porque 4K/120 fps, 10 bits, HDR e milhares de faixas exigem acesso direto a GPU (Metal/Vulkan) e aos decodificadores de hardware, o que o navegador não entrega com estabilidade.

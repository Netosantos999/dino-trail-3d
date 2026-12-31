# Dino Trail 3D — Arquitetura e Regras Permanentes

Este arquivo define a arquitetura oficial e as regras permanentes para o desenvolvimento e todas as futuras edições do jogo **Dino Trail 3D** (inspirado em *Donkey Kong*, ambientado em um universo 3D low-poly de dinossauros).

---

## 1. Stack Tecnológica
- **Bundler / Dev Server:** Vite (Vanilla JavaScript com ES Modules)
- **Linguagem:** JavaScript (ES Modules, sem TypeScript)
- **Engine 3D:** Three.js (`three`)
- **Empacotamento Mobile:** Capacitor (Android) — build estático em `dist/` compatível com `base: './'`

---

## 2. Tela, Orientação e UX Mobile
- **Orientação:** Retrato (vertical), otimizada para celulares (aspecto ~9:16), mantendo boa visualização em desktop dentro de viewport responsiva.
- **Viewport travada:** 100% da viewport sem rolagem (`html, body, #app` com `width: 100%`, `height: 100%`, `overflow: hidden`, `touch-action: none`, `user-select: none`, `-webkit-user-select: none`).
- **Controles Touch:** Responsivos via Pointer/Touch Events com `preventDefault()` e `passive: false` nos manipuladores de toque, respeitando `env(safe-area-inset-*)`.
- **Controles de Teclado (Testes no PC):**
  - Movimentação: `W A S D` ou `Setas Direcionais`
  - Pular: `Espaço`
  - Atacar com Clava de Osso: `E` (também funciona por auto-ataque ao encostar em obstáculos destrutíveis quando ativo)

---

## 3. Arquitetura Modular em `src/`
Todas as responsabilidades devem permanecer isoladas nos seguintes módulos:

- **`src/main.js`**
  - Loop principal (`requestAnimationFrame` com `deltaTime` limitado para evitar saltos de física ao trocar de aba).
  - Resize responsivo do `WebGLRenderer` e da `PerspectiveCamera` (ajustando FOV horizontal/vertical para enquadramento perfeito em modo retrato).
  - Câmera 3D em terceira pessoa suave (`lerp`) com leve *camera shake* em impactos e destruição de pedras.
  - Máquina de estados explícita:
    1. `MENU` (Menu Inicial — A Aventura do Levi e Enzo)
    2. `HUB_ISLAND` (Mundo Semiaberto — Ilha de Massapê com 6 portais temáticos, NPCs, segredos e minimapa)
    3. `LEVEL_SELECT` (Seleção de Fases — 6 fases progressivas salvas em `localStorage`)
    4. `STORY` (Tela de História/Capítulo antes de iniciar cada fase)
    5. `PLAYING` (Jogando com Levi ou Enzo na fase)
    6. `LEVEL_COMPLETE` (Fase Concluída)
    7. `GAME_OVER` (Game Over)
    8. `VICTORY` (Vitória Final após derrotar o Rei T-Rex na Fase 6)

- **`src/world/HubBuilder.js`**
  - Mundo semiaberto central **Ilha de Massapê (CE)** otimizado para retrato `9:16`, com 6 biomas conectados (Selva, Pântano, Vulcão, Cânion dos Ventos, Pista de Gelo e Cratera do Rei T-Rex), portais interativos com placas de progresso, segredos colecionáveis, desafio opcional, transição suave de `THREE.Fog`/iluminação por região e descarte limpo ao alternar de cena.

- **`src/world/LevelBuilder.js`**
  - Geração procedural das pistas inclinadas com **caminhos ramificados** (bifurcações esquerda/direita conectadas por pontes centrais para múltiplas rotas), pontes estreitas sobre lava (Fase 2), desfiladeiros de vento (Fase 4), cavernas de gelo escorregadias (Fase 5) e cratera vulcânica final com 3 alavancas de pedra (Fase 6).
  - Detalhes ambientais 3D: palmeiras, árvores low-poly, samambaias, pedras musgosas, cachoeiras de água/lava animadas, nuvens e fumaça do vulcão ao fundo, partículas ambientais flutuantes (pólen, faíscas, poeira, neve) e Portal de Pedra no topo.
  - Fornece API determinística de superfície (`getSurfaceAt(x, z)`, `getBranchTargetX(z, laneNorm)`, `getSurfaceMaterial(z)`).

- **`src/entities/DinoNPCs.js`**
  - Dinossauros clássicos do universo jurássico (**Tricerátops**, **Braquiossauro**, **Estegossauro**, **Velociraptor** e **Anquilossauro**) posicionados nos cenários e encruzilhadas das fases.
  - Comunicadores ativos: reagem quando Levi ou Enzo se aproximam, emitem seus sons característicos e exibem dicas úteis sobre caminhos, perigos e objetivos no HUD.

- **`src/entities/Player.js`**
  - Modelos 3D procedurais articulados do herói terrestre **Levi** (dino verde com **cabelo branco estilizado** de herói, sem bandana, e **5 corações de vida** podendo alcançar até 6 com desafios) e do seu primo voador **Enzo** (dino azul-turquesa com asas articuladas, cachecol amarelo e habilidade de voo/planar em múltiplos batimentos no ar).
  - Permite jogar com **Levi ou Enzo**, enquanto o outro primo acompanha fielmente toda a trilha lado a lado (Enzo voando junto ao Levi, ou Levi correndo/pulando atrás do Enzo).
  - Física de subida/pulo, voo do Enzo, inércia de gelo na Fase 5, empurrão de vento lateral na Fase 4, rastro de poeira em pool ao correr, modo Clava de Osso (8-12s) com onda de choque, **Escudo Protetor** e **Super Poder (Velocidade & Super Pulo)**.

- **`src/entities/Challenges.js`**
  - Totens de **desafios cronometrados** (`stars`, `rings`, `targets`) em pool ao longo das fases para conquistar vidas extras (`+1 ❤️`) e poderes especiais (`Escudo`, `Super Velocidade/Pulo` e `Super Clava`).

- **`src/entities/BossTRex.js`**
  - Modelo 3D procedural do T-Rex gigante no topo da montanha com animação de respiração, rugido com anel visual ao arremessar obstáculos, e reação de derrota ao acionar as 3 alavancas na Fase 6.

- **`src/entities/Obstacles.js`**
  - **Object Pooling obrigatório** (sem `new THREE.Mesh` durante o gameplay ativo) para pedras facetadas rolando, bolas de magma, troncos com espinhos, pterodáctilos, estalactites de gelo e meteoros com anéis de aviso no chão, rajadas de vento visuais e estilhaços de destruição.

- **`src/entities/Collectibles.js`**
  - Colecionáveis flutuantes (Ovos Dourados, Âmbares, Ovos de Fogo, Cristais Azuis, Ovos Congelados, Ovos Ancestrais), Power-up "Clava de Osso" e partículas em pool ao coletar itens.

- **`src/ui/TouchControls.js`**
  - Joystick virtual analógico no canto inferior esquerdo + botões ergonômicos "PULAR" e "CLAVA" no canto inferior direito.

- **`src/ui/HUD.js`**
  - Placa de osso com 5 corações (até 6 bônus), pontuação, nome da fase/ilha, contador de meta, barra da Clava de Osso, indicador de desafios/poderes/vento/alavancas, atalho rápido de Mapa/Capítulos, botão de música e botão de mute/voltar ao Hub.

- **`src/ui/HubMinimap.js`**
  - Minimapa / bússola leve em Canvas 2D (sem WebGL extra) exibido durante `HUB_ISLAND` mostrando a posição do jogador e o status dos 6 portais na Ilha de Massapê.

- **`src/ui/StoryMovie.js`**
  - Caixa de cinema animada em Canvas 2D (`60 FPS`, zero WebGL extra) na tela de História de cada capítulo, mostrando as cenas da aventura acontecendo (Levi de cabelo branco, Enzo, Rei T-Rex e cenários dinâmicos) em sincronia com a narração.

- **`src/audio/SoundFX.js`**
  - Sintetizador musical e de efeitos sonoros arcade via **Web Audio API** (zero arquivos MP3 externos): trilha dinâmica adaptativa (exploração, clava acelerada, tensão com 1 vida e fanfarra), rugido do T-Rex, chamados característicos de dinossauros (Braquiossauro, Tricerátops, Velociraptor, Estegossauro, Anquilossauro) e sons atmosféricos distantes pela ilha, pedra rolando, estilhaços, passos diferenciados por terreno, molas, turbo de gelo, ondas de choque, vento, cristal de água, alavanca e coleta.
  - Narração falada da história de cada capítulo em voz feminina PT-BR: ponte nativa Android (`window.AndroidTTS` em `MainActivity.java` usando `android.speech.tts.TextToSpeech` + `<queries>` `TTS_SERVICE`) no APK mobile e Web Speech API (`speechSynthesis`) no navegador desktop, reduzindo suavemente o volume da música durante a leitura.

---

## 4. Regras de Performance Mobile (60 FPS)
1. **Geometria Low-Poly Estilizada:** Usar `MeshStandardMaterial` com `flatShading: true`, compartilhando geometrias e materiais sempre que possível.
2. **Pixel Ratio Limitado:** `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`.
3. **Sombras Leves:** `renderer.shadowMap.enabled = true`, `renderer.shadowMap.type = THREE.PCFSoftShadowMap`, `shadow.mapSize.set(1024, 1024)` apenas na luz direcional principal, com frustum acompanhando o jogador.
4. **Object Pooling e Zero Alocações no Loop:** Obstáculos móveis, partículas de poeira/estilhaços/coleta/ar e vetores temporários (`THREE.Vector3`) pré-alocados e reutilizados quadro a quadro.
5. **Descarte Limpo:** Ao trocar de fase, limpar pools e descartar geometrias/materiais específicos da fase anterior.

---

## 5. Progressão e Dinâmicas Únicas das 6 Fases (`localStorage`)
- **Fase 1 — Trilha da Selva:** Aventura contínua (sem buracos armadilha) com **Cogumelos-Mola gigantes** que lançam às plataformas elevadas nas copas das árvores, libertar o primo **Enzo** da jaula e coletar **4 Ovos Dourados**.
- **Fase 2 — Ilhas do Pântano:** Navegação sobre águas turquesas alternando entre **ilhotas firmes, jangadas móveis deslizantes, gêiseres de vapor e pterodáctilos** para coletar **6 Âmbares**.
- **Fase 3 — Patamares do Vulcão:** Escalada em **4 patamares zigue-zague** estilo *Donkey Kong* clássico com bolas de magma descendo pelas rampas e **Cristais de Água** que apagam barreiras de fogo para coletar **5 Ovos de Fogo**.
- **Fase 4 — Cânion dos Ventos:** Pilares suspensos no céu conectados por **correntes ascendentes de vento** (que recarregam as asas do Enzo no ar) e rajadas laterais para coletar **7 Cristais Azuis**.
- **Fase 5 — Pista de Gelo Turbo:** Pista curva veloz e escorregadia com **faixas Turbo (Boost)**, **muros de gelo quebráveis com a Clava de Osso** e estalactites para coletar **8 Ovos Congelados**.
- **Fase 6 — Arena Circular do Rei T-Rex (Batalha Final):** Grande **arena circular 360°** com câmera orbital/relativa, desviando de **ondas de choque puláveis**, meteoros e bolas de magma do Rei T-Rex no centro, coletando **6 Ovos Ancestrais** e ativando as **3 alavancas de pedra** para derrotá-lo.

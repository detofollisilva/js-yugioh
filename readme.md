🖼️ Preview do Projeto
<img width="1911" height="1078" alt="image" src="https://github.com/user-attachments/assets/ee7a134a-0517-4c54-82ee-f7e7c5672311" />

project-root/
│── index.html
│── src/
│   ├── scripts/
│   │   └── engine.js
│   ├── styles/
│   │   ├── reset.css
│   │   ├── buttons.css
│   │   ├── main.css
│   │   └── containers_and_frames.css
│   └── assets/
│       ├── audios/        → sons de vitória, derrota e BGM
│       ├── cursor/        → cursor personalizado Yu-Gi-Oh
│       ├── favicon/       → ícone do site
│       ├── icons/         → cartas utilizadas no jogo
│       ├── rpg/           → molduras, botões e texturas estilo RPG
│       └── video/         → vídeo utilizado como background


🧠 Mecânica do Jogo

O duelo funciona com base em uma lógica inspirada no Rock–Paper–Scissors, adaptado para personagens de Yu-Gi-Oh:

Carta	Tipo	Vence de	Perde para
Blue Eyes White Dragon	Paper	Dark Magician	Exodia
Dark Magician	Rock	Exodia	Blue Eyes
Exodia	Scissors	Blue Eyes	Dark Magician

Cada rodada funciona assim:

O jogador escolhe uma das 5 cartas exibidas.

O computador escolhe aleatoriamente uma carta.

Ambas são reveladas no campo.

O jogo verifica o resultado e toca o som correspondente:

WIN.wav

LOSE.wav

(empate não altera pontuação)

O botão “Next Duel” aparece para reiniciar.

🛠️ Tecnologias Utilizadas
Frontend

HTML5

CSS3

JavaScript Vanilla

Recursos e Estilização

Vídeo em background

Cursor customizado (PNG)

Interface RPG estilo RPGUI-like (bordas, botões, molduras)

Sistema modular via arquivos CSS separados

Mídia

PNGs de cartas

Efeitos sonoros (MP3/WAV)

Ícone Favicon

Vídeo de fundo MP4

🎮 Funcionalidades

✔️ Seleção de cartas com hover dinâmico

✔️ Exibição de detalhes da carta

✔️ Campo de duelo visual

✔️ Sistema de vitória/derrota com som

✔️ Placar que acumula pontos

✔️ Botão de próximo duelo

✔️ Reinício automático da rodada

✔️ Cursor customizado

✔️ Layout responsivo básico

✔️ Animação de zoom ao passar o mouse nas cartas


📜 Código Principal (engine.js)

O arquivo engine.js é responsável por:

Gerenciar o estado global do jogo

Sorteio de cartas

Exibição no campo

Atualização do placar

Reprodução dos áudios

Reset de duelo

Lógica de vitória/derrota

Renderização das cartas na tela

Exemplo de funções importantes (resumo):

getRandomCardId() – retorna carta aleatória

drawCards() – cria cartas na tela

setCardsField() – mostra cartas escolhidas

checkDuelResults() – determina resultado

playAudio() – executa áudio da rodada

resetDuel() – reinicia o duelo

📈 Possíveis Melhorias Futuras

⌛ Animações de entrada das cartas

⌛ Efeitos de partículas quando vencer

⌛ Mais cartas

⌛ Inteligência artificial mais estratégica

⌛ Modo de jogo por rounds

⌛ Tela inicial e menu de configurações



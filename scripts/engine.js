const state = {
    score: {
        playerScore: 0,
        computerScore: 0,
        scoreBox: document.getElementById('score_points'),
    },
    cardSprites: {
        avatar: document.getElementById('card-image'),
        name: document.getElementById('card-name'),
        type: document.getElementById('card-type'),
    },
    fieldCards: {
        playerField: document.getElementById('player-field-card'),
        computerField: document.getElementById('computer-field-card'),
    },
    playerSides: {
        player1: "player-cards",
        player1Box: document.querySelector("#player-cards"),
        player2: "computer-cards",
        computerBox: document.querySelector("#computer-cards"),
    },
    actions: {
        button: document.getElementById('next-duel'),
    },
};

const pathImages = "./src/assets/icons/";
const carData = [
    {
        id: 0,
        name: "Blue Eyes White Dragon",
        type: "Paper",
        img: `${pathImages}dragon.png`,
        WinOf: [1],
        LoseOf: [2],
    },
    {
        id: 1,
        name: "Dark Magician",
        type: "Rock",
        img: `${pathImages}magician.png`,
        WinOf: [2],
        LoseOf: [0],
    },
    {
        id: 2,
        name: "Exodia",
        type: "Scissors",
        img: `${pathImages}exodia.png`,
        WinOf: [0],
        LoseOf: [1],
    }
];

async function getRandomCardId() {
    const randomIndex = Math.floor(Math.random() * carData.length);
    return carData[randomIndex].id;
}

async function createCardImage(IdCard, fieldSide) {
    const cardImage = document.createElement('img');
    cardImage.setAttribute('height', '100px');
    cardImage.setAttribute('src', './src/assets/icons/card-back.png');
    cardImage.setAttribute('data-id', IdCard);
    cardImage.classList.add('card');

    if (fieldSide === state.playerSides.player1) {
        cardImage.addEventListener('mouseover', () => {
            drawSelectedCard(IdCard);
        });
        cardImage.addEventListener('click', () => {
            setCardsField(cardImage.getAttribute('data-id'));
        });
    }
    return cardImage;
}

async function setCardsField(carId) {
    await removeAllCardsImages();
    let computerCardId = await getRandomCardId();

    state.fieldCards.playerField.style.display = "block";
    state.fieldCards.computerField.style.display = "block";

    await hiddenCardDetails();
 

    state.fieldCards.playerField.src = carData[carId].img;
    state.fieldCards.computerField.src = carData[computerCardId].img;

    let duelResults = await checkDuelResults(carId, computerCardId);

    await updateScore();
    await drawButton(duelResults);
}

async function hiddenCardDetails(){
       state.cardSprites.avatar.src = "";
    state.cardSprites.name.innerText = "";
    state.cardSprites.type.innerText = "";
}

async function drawButton(text) {
    state.actions.button.innerText = text;
    state.actions.button.style.display = "block";
}

async function updateScore() {
 state.score.scoreBox.innerText = `Win: ${state.score.playerScore} | Lose: ${state.score.computerScore}`;  
}

async function checkDuelResults(playerCardId, computerCardId) {
    let duelResults = "DRAW";
    let playerCard = carData[playerCardId];

    if (playerCard.WinOf.includes(computerCardId)) {
        duelResults = "WIN";
        await playAudio(duelResults);
        state.score.playerScore++;
    } else if (playerCard.LoseOf.includes(computerCardId)) {
        duelResults = "LOSE";
        state.score.computerScore++;
        await playAudio(duelResults);
    }
    return duelResults;
}

async function removeAllCardsImages() {
    let cards = state.playerSides.player1Box;
    if (cards) {
        let imgElements = cards.querySelectorAll("img");
        imgElements.forEach((img) => img.remove());
    }

    cards = state.playerSides.computerBox;
    if (cards) {
        let imgElements = cards.querySelectorAll("img");
        imgElements.forEach((img) => img.remove());
    }
}

async function drawSelectedCard(index) {
    state.cardSprites.avatar.src = carData[index].img;
    state.cardSprites.name.innerText = carData[index].name;
    state.cardSprites.type.innerText = "Attribute: " + carData[index].type;
}

async function drawCards(cardNumbers, fieldSide) {
    for (let i = 0; i < cardNumbers; i++) {
        const randomIdCard = await getRandomCardId();
        const cardImage = await createCardImage(randomIdCard, fieldSide);
        document.getElementById(fieldSide).appendChild(cardImage);
    }
}

async function updateScore() {
    state.score.scoreBox.innerText = `Win : ${state.score.playerScore} | Lose : ${state.score.computerScore}`;
}

async function resetDuel(){
    state.cardSprites.avatar.src = " "
    state.actions.button.style.display = "none";

    state.fieldCards.playerField.style.display = "none";
    state.fieldCards.computerField.style.display = "none";
    init();
}

async function playAudio(status) {
    const audio = new Audio (`./src/assets/audios/${status}.wav`)
    audio.play();
}

function init() {
    drawCards(5, state.playerSides.player1);
    drawCards(5, state.playerSides.player2);

    const bgm = document.getElementById("bgm");
    bgm.play();
}

init();

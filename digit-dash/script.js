const loginScreen = document.getElementById('login-screen'); // Updated
const diceScreen = document.getElementById('dice-screen');
const gameScreen = document.getElementById('game-screen');

const nameInput = document.getElementById('player-name');
const addPlayerBtn = document.getElementById('add-player-btn');
const startBtn = document.getElementById('start-btn');
const rollBtn = document.getElementById('roll-btn');
const drawBtn = document.getElementById('draw-btn');

const lobbyList = document.getElementById('lobby-list');
const diceResults = document.getElementById('dice-results');
const diceTurnMsg = document.getElementById('dice-turn-msg');
const currentTurn = document.getElementById('current-turn');
const collectionGrid = document.getElementById('collection-grid');
const statusMsg = document.getElementById('status-msg');
const winnerAnnouncement = document.getElementById('winner-announcement');
const winnerNameText = document.getElementById('winner-name');

let players = [];
let turnOrder = [];
let currentPlayerIndex = 0;
let gameState = 'LOBBY';

function renderCollection(cards) {
    collectionGrid.innerHTML = '';
    for (let i = 1; i <= 9; i++) {
        const slot = document.createElement('div');
        slot.className = 'card-slot' + (cards.includes(i) ? ' collected' : '');
        slot.textContent = i;
        collectionGrid.appendChild(slot);
    }
}

addPlayerBtn.onclick = () => {
    const name = nameInput.value.trim();
    if (name) {
        players.push({ name: name, roll: null, cards: [], hasWon: false });
        nameInput.value = '';
        updateLobby();
    }
};

function updateLobby() {
    lobbyList.innerHTML = '';
    players.forEach(p => {
        const div = document.createElement('div');
        div.className = 'player-item';
        div.textContent = p.name;
        lobbyList.appendChild(div);
    });
    if (players.length >= 2) {
        startBtn.classList.remove('hidden');
    }
}

startBtn.onclick = () => {
    gameState = 'DICE';
    loginScreen.classList.add('hidden');
    diceScreen.classList.remove('hidden');
    updateDiceTurnMsg();
};

function updateDiceTurnMsg() {
    const currentRollingPlayer = players.find(p => p.roll === null);
    if (currentRollingPlayer) {
        diceTurnMsg.textContent = `${currentRollingPlayer.name}: Roll your dice!`;
    } else {
        diceTurnMsg.textContent = "All rolls complete!";
        rollBtn.disabled = true;
    }
}

rollBtn.onclick = () => {
    const currentRollingPlayer = players.find(p => p.roll === null);
    if (!currentRollingPlayer) return;

    const roll = Math.floor(Math.random() * 6) + 1;
    currentRollingPlayer.roll = roll;

    const div = document.createElement('div');
    div.className = 'dice-entry';
    div.innerHTML = `<span>${currentRollingPlayer.name}</span> <strong style="color: #f1c40f">${roll}</strong>`;
    diceResults.appendChild(div);

    if (players.every(p => p.roll !== null)) {
        setTimeout(startGame, 1500);
    } else {
        updateDiceTurnMsg();
    }
};

function startGame() {
    const sortedPlayers = [...players].sort((a, b) => b.roll - a.roll);
    turnOrder = sortedPlayers;
    currentPlayerIndex = 0;
    gameState = 'PLAYING';
    
    diceScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    updateTurn();
}

function updateTurn() {
    const player = turnOrder[currentPlayerIndex];
    currentTurn.textContent = `Turn: ${player.name}`;
    renderCollection(player.cards);
}

drawBtn.onclick = () => {
    const player = turnOrder[currentPlayerIndex];
    const card = Math.floor(Math.random() * 13) + 1;
    
    let collected = false;
    if (card >= 1 && card <= 9 && !player.cards.includes(card)) {
        player.cards.push(card);
        player.cards.sort((a, b) => a - b);
        collected = true;
    }

    if (player.cards.length === 9) {
        player.hasWon = true;
    }

    if (collected) {
        statusMsg.textContent = `Succeeded! You collected card ${card}!`;
        statusMsg.style.color = "#2ecc71";
    } else {
        statusMsg.textContent = `Drew ${card}. Turn ends.`;
        statusMsg.style.color = "white";
    }

    if (player.hasWon) {
        winnerAnnouncement.classList.remove('hidden');
        winnerNameText.textContent = `${player.name} has won the game!`;
    }

    drawBtn.disabled = true;
    setTimeout(() => {
        currentPlayerIndex = (currentPlayerIndex + 1) % turnOrder.length;
        updateTurn();
        statusMsg.textContent = "Pass the device to the next player!";
        statusMsg.style.color = "#aaa";
        drawBtn.disabled = false;
    }, 2000);
};

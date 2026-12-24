const socket = io();

const loginScreen = document.getElementById('login-screen');
const lobbyScreen = document.getElementById('lobby-screen');
const diceScreen = document.getElementById('dice-screen');
const gameScreen = document.getElementById('game-screen');

const nameInput = document.getElementById('name-input');
const joinBtn = document.getElementById('join-btn');
const startBtn = document.getElementById('start-btn');
const rollBtn = document.getElementById('roll-btn');
const drawBtn = document.getElementById('draw-btn');

const playerList = document.getElementById('player-list');
const diceResults = document.getElementById('dice-results');
const currentTurn = document.getElementById('current-turn');
const collectionGrid = document.getElementById('collection-grid');
const statusMsg = document.getElementById('status-msg');
const winnerAnnouncement = document.getElementById('winner-announcement');
const winnerNameText = document.getElementById('winner-name');

let myId = null;

// Initialize collection grid slots 1-9
for (let i = 1; i <= 9; i++) {
    const slot = document.createElement('div');
    slot.className = 'card-slot';
    slot.id = `slot-${i}`;
    slot.textContent = i;
    collectionGrid.appendChild(slot);
}

joinBtn.onclick = () => {
    const name = nameInput.value.trim();
    if (name) {
        socket.emit('join', name);
        loginScreen.classList.add('hidden');
        lobbyScreen.classList.remove('hidden');
    }
};

startBtn.onclick = () => {
    socket.emit('startGameRequest');
};

rollBtn.onclick = () => {
    socket.emit('rollDice');
    rollBtn.disabled = true;
    statusMsg.textContent = "Rolling...";
};

drawBtn.onclick = () => {
    socket.emit('drawCard');
};

socket.on('updateLobby', (names) => {
    playerList.innerHTML = '';
    names.forEach(name => {
        const div = document.createElement('div');
        div.className = 'player-item';
        div.textContent = name;
        playerList.appendChild(div);
    });
});

socket.on('gameStateChanged', (state) => {
    lobbyScreen.classList.add('hidden');
    diceScreen.classList.add('hidden');
    gameScreen.classList.add('hidden');

    if (state === 'DICE') {
        diceScreen.classList.remove('hidden');
        diceResults.innerHTML = '';
        statusMsg.textContent = "Roll the dice!";
    } else if (state === 'PLAYING') {
        gameScreen.classList.remove('hidden');
    } else if (state === 'LOBBY') {
        lobbyScreen.classList.remove('hidden');
    }
});

socket.on('diceResult', (data) => {
    const div = document.createElement('div');
    div.className = 'dice-entry';
    div.innerHTML = `<span>${data.name}</span> <strong>${data.roll}</strong>`;
    diceResults.appendChild(div);
});

socket.on('gameStarted', (data) => {
    console.log('Game started. Order:', data.turnOrder);
});

socket.on('turnUpdate', (data) => {
    currentTurn.textContent = `Current Turn: ${data.currentPlayerName}`;
    
    // Enable draw button if it's my turn
    // Note: the server sends currentPlayerId, we need to know if it's us
    // However, the server sends a a la socket.id. 
    // We can't easily know our own socket.id on client without getting it from server
    // but we can check if we are the one currently allowed to draw
});

// Let's fix the turn update to be more explicit about "is it me?"
socket.on('turnUpdate', (data) => {
    currentTurn.textContent = `Current Turn: ${data.currentPlayerName}`;
    
    // We check if our socket id matches the current player id
    if (socket.id === data.currentPlayerId) {
        drawBtn.disabled = false;
        statusMsg.textContent = "It's your turn! Draw a card.";
        statusMsg.style.color = "#f1c40f";
    } else {
        drawBtn.disabled = true;
        statusMsg.textContent = "Waiting for other players...";
        statusMsg.style.color = "white";
    }
});

socket.on('cardDrawn', (data) => {
    const { card, collected, cards, hasWon, socketId } = data;
    
    if (collected) {
        statusMsg.textContent = `${data.name} collected card ${card}!`;
    } else {
        statusMsg.textContent = `${data.name} drew ${card}. Turn ends.`;
    }

    if (socket.id === socketId) {
        // Update my own collection grid
        document.querySelectorAll('.card-slot').forEach(slot => slot.classList.remove('collected'));
        cards.forEach(num => {
            document.getElementById(`slot-${num}`).classList.add('collected');
        });

        if (hasWon) {
            winnerAnnouncement.classList.remove('hidden');
            winnerNameText.textContent = "You won the game!";
        }
    } else {
        if (hasWon) {
            winnerAnnouncement.classList.remove('hidden');
            winnerNameText.textContent = `${data.name} won the game!`;
        }
    }
});

socket.on('error', (msg) => {
    alert(msg);
});

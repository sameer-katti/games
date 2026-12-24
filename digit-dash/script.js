const loginScreen = document.getElementById(\"login-screen\");
const diceScreen = document.getElementById(\"dice-screen\");
const gameScreen = document.getElementById(\"game-screen\");


const nameInput = document.getElementById('player-name');
const addPlayerBtn = document.getElementById('add-player-btn');
const startBtn = document.getElementById('start-btn');
const rollBtn = document.getElementById('roll-btn');
const drawBtn = document.getElementById('draw-btn');

const lobbyList = document.getElementById('lobby-list');
const diceResults = document.getElementById('dice-results');
const diceTurnMsg = document.getElementById('dice-turn-msg');
const currentTurn = document.getElementById('current-turn');
const allPlayersCollections = document.getElementById('all-players-collections');
const statusMsg = document.getElementById('status-msg');
const winnerAnnouncement = document.getElementById('winner-announcement');
const winnerNameText = document.getElementById('winner-name');
const drawnCardContainer = document.getElementById('drawn-card-container');

const CARD_VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const CARD_SUITS = ['♣', '♥', '♠', '♦'];
const SUIT_NAMES = { '♣': 'Clubs', '♥': 'Hearts', '♠': 'Spades', '♦': 'Diamonds' };
const VALUE_MAP = { 'A': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10, 'J': 11, 'Q': 12, 'K': 13 };

let players = [];
let turnOrder = [];
let currentPlayerIndex = 0;
let gameState = 'LOBBY';
let deck = [];

const nameInput = document.getElementById(\"player-name\");
const addPlayerBtn = document.getElementById(\"add-player-btn\");

function createDeck() {
    deck = [];
    CARD_SUITS.forEach(suit => {
        CARD_VALUES.forEach(val => {
            deck.push({ value: val, suit: suit });
        });
    });
    shuffleDeck();
}

function shuffleDeck() {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
}

function displayCardGraphic(card) {
    if (!drawnCardContainer) return;
    
    const isRed = card.suit === '♥' || card.suit === '♦';
    const suitClass = isRed ? 'suit-red' : 'suit-black';
    
    drawnCardContainer.innerHTML = \`
        <div class="card-graphic">
            <div class="card-top \${suitClass}">
                <span>\${card.value}</span>
                <span>\${card.suit}</span>
            </div>
            <div class="card-center \${suitClass}">\${card.suit}</div>
            <div class="card-bottom \${suitClass}">
                <span>\${card.suit}</span>
                <span>\${card.value}</span>
            </div>
        </div>
    \`;
}

function renderAllCollections() {
    if (!allPlayersCollections) return;
    allPlayersCollections.innerHTML = '';
    if (!turnOrder) return;
    
    turnOrder.forEach(player => {
        const playerDiv = document.createElement('div');
        playerDiv.className = 'player-collection-container';
        
        const label = document.createElement('h3');
        label.textContent = player.name;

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
        diceTurnMsg.textContent = \`\${currentRollingPlayer.name}: Roll your dice!\`;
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
    div.innerHTML = \`<span>\${currentRollingPlayer.name}</span> <strong style="color: #f1c40f">\${roll}</strong>\`;

function startGame() {
    const sortedPlayers = [...players].sort((a, b) => b.roll - a.roll);
    turnOrder = sortedPlayers;
    currentPlayerIndex = 0;
    gameState = 'PLAYING';
    
    createDeck();
    
    diceScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    updateTurn();
}

function updateTurn() {
    if (!turnOrder || turnOrder.length === 0) return;
    const player = turnOrder[currentPlayerIndex];
    if (player) {
        currentTurn.textContent = \`Turn: \${player.name}\`;
        renderAllCollections();
    }
}

drawBtn.onclick = () => {
    if (!turnOrder || turnOrder.length === 0) return;
    const player = turnOrder[currentPlayerIndex];
    
    if (deck.length === 0) {
        statusMsg.textContent = "Deck is empty! Reshuffling cards...";
        statusMsg.style.color = "#f1c40f";
        createDeck();
        drawBtn.disabled = true;
        setTimeout(() => {
            drawBtn.disabled = false;
            drawBtn.click(); 
        }, 1000);
        return;
    }

    const card = deck.pop();
    const randomVal = card.value;
    const randomSuit = card.suit;
    const valueNum = VALUE_MAP[randomVal];
    const suitName = SUIT_NAMES[randomSuit];
    const cardDisplay = \`\${randomVal} of \${suitName} \${randomSuit}\`;
    
    displayCardGraphic(card);
    
    const isCollectable = (valueNum >= 1 && valueNum <= 10);
    const isNew = !player.cards.includes(valueNum);

    if (isCollectable && isNew) {
        player.cards.push(valueNum);
        player.cards.sort((a, b) => a - b);
        
        statusMsg.textContent = \`Succeeded! You collected \${cardDisplay}! Keep your turn!\`;
        statusMsg.style.color = "#2ecc71";
        
        if (player.cards.length === 10) {
            player.hasWon = true;
            winnerAnnouncement.classList.remove('hidden');
            winnerNameText.textContent = \`\${player.name} has won the game!\`;
            drawBtn.disabled = true;
        }
        
        renderAllCollections();
        return; 
    } else {
        statusMsg.textContent = \`Drew \${cardDisplay}. Turn ends.\`;
        statusMsg.style.color = "white";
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

    diceResults.appendChild(div);

    if (players.every(p => p.roll !== null)) {
        setTimeout(startGame, 1500);
    } else {
        updateDiceTurnMsg();
    }
};

        playerDiv.appendChild(label);

        const grid = document.createElement('div');
        grid.className = 'collection-grid';
        
        for (let i = 1; i <= 10; i++) {
            const slot = document.createElement('div');
            slot.className = 'card-slot' + (player.cards.includes(i) ? ' collected' : '');
            slot.textContent = i === 1 ? 'A' : i;
            grid.appendChild(slot);
        }
        playerDiv.appendChild(grid);
        allPlayersCollections.appendChild(playerDiv);
    });
}

const startBtn = document.getElementById(\"start-btn\");
const rollBtn = document.getElementById(\"roll-btn\");
const drawBtn = document.getElementById(\"draw-btn\");

const lobbyList = document.getElementById(\"lobby-list\");
const diceResults = document.getElementById(\"dice-results\");
const diceTurnMsg = document.getElementById(\"dice-turn-msg\");
const currentTurn = document.getElementById(\"current-turn\");
const allPlayersCollections = document.getElementById(\"all-players-collections\");
const statusMsg = document.getElementById(\"status-msg\");
const winnerAnnouncement = document.getElementById(\"winner-announcement\");
const winnerNameText = document.getElementById(\"winner-name\");
const drawnCardContainer = document.getElementById(\"drawn-card-container\");

const CARD_VALUES = [\"A\", \"2\", \"3\", \"4\", \"5\", \"6\", \"7\", \"8\", \"9\", \"10\", \"J\", \"Q\", \"K\"];
const CARD_SUITS = [\"♣\", \"♥\", \"♠\", \"♦\"];
const SUIT_NAMES = { \"♣\": \"Clubs\", \"♥\": \"Hearts\", \"♠\": \"Spades\", \"♦\": \"Diamonds\" };
const VALUE_MAP = { \"A\": 1, \"2\": 2, \"3\": 3, \"4\": 4, \"5\": 5, \"6\": 6, \"7\": 7, \"8\": 8, \"9\": 9, \"10\": 10, \"J\": 11, \"Q\": 12, \"K\": 13 };

let players = [];
let turnOrder = [];
let currentPlayerIndex = 0;
let gameState = \"LOBBY\";
let deck = [];

function createDeck() {
    deck = [];
    CARD_SUITS.forEach(suit => {
        CARD_VALUES.forEach(val => {
            deck.push({ value: val, suit: suit });
        });
    });
    shuffleDeck();
}

function shuffleDeck() {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
}

function displayCardGraphic(card) {
    if (!drawnCardContainer) return;
    
    const isRed = card.suit === \"♥\" || card.suit === \"♦\";
    const suitClass = isRed ? \"suit-red\" : \"suit-black\";
    
    drawnCardContainer.innerHTML = \`
        <div class=\"card-graphic\">
            <div class=\"card-top \${suitClass}\">
                <span>\${card.value}</span>
                <span>\${card.suit}</span>
            </div>
            <div class=\"card-center \${suitClass}\">\${card.suit}</div>
            <div class=\"card-bottom \${suitClass}">
                <span>\${card.suit}</span>
                <span>\${card.value}</span>
            </div>
        </div>
    \`;
}

function renderAllCollections() {
    if (!allPlayersCollections) return;
    allPlayersCollections.innerHTML = \"\";
    if (!turnOrder) return;
    
    turnOrder.forEach(player => {
        const playerDiv = document.createElement(\"div\");
        playerDiv.className = \"player-collection-container\";
        
        const label = document.createElement(\"h3\");
        label.textContent = player.name;
        playerDiv.appendChild(label);

        const grid = document.createElement(\"div\");
        grid.className = \"collection-grid\";
        
        for (let i = 1; i <= 10; i++) {
            const slot = document.createElement(\"div\");
            slot.className = \"card-slot\" + (player.cards.includes(i) ? \" collected\" : \"\");
            slot.textContent = i === 1 ? \"A\" : i;
            grid.appendChild(slot);
        }
        playerDiv.appendChild(grid);
        allPlayersCollections.appendChild(playerDiv);
    });
}

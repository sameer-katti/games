const loginScreen = document.getElementById('login-screen');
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
const allPlayersCollections = document.getElementById('all-players-collections');
const statusMsg = document.getElementById('status-msg');
const winnerAnnouncement = document.getElementById('winner-announcement');
const winnerNameText = document.getEconst loginScreen = document.getElementById('login-screen');
const , const diceScreen = document.getElementById('dice-screen');
UIconst gameScreen = document.getElementById('game-screen')?const nameInput = document.getElementById('player-name')amoconst addPlayerBtn = document.getElementById('add-player 4const startBtn = docume7, '8': 8, '9': 9, '10': 10, 'J': 11, 'Q'const rollBtn = document.getElementById('roll-btn');
];const drawBtn = document.getElementById('draw-btn')';
const lobbyList = document.getElementById('lobby-lyerconst diceResults = document.getElementById('dice-resulMLconst diceTurnMsg = document.getEleme  
    turnOrder.forEachconst currentTurn = document.getEliv = document.createElement(const allPlayersCollections = document.getElementById('all-ntconst statusMsg = document.getElementById('status-msg');
const winnerAnnouncemenelconst winnerAnnouncement = document.getElementById('winldconst winnerNameText = document.getEconscreateElement('div');
        grid.const , const diceScreen = document.getElementById('dice-screen');
UIconst gameScreen =     constUIconst gameScreen = document.getElementById('game-screen')?con =];const drawBtn = document.getElementById('draw-btn')';
const lobbyList = document.getElementById('lobby-lyerconst diceResults = document.getElementById('dice-resulMLconst diceTurnMsg = document.getEleme  
    turnOrder.forEachconst currentTurn = document.getEliv = document.createElement(const  const lobbyList = document.getElementById('lobby-lyerc      turnOrder.forEachconst currentTurn = document.getEliv = document.createElement(const allPlayersCollections = document.getElementById('all-ntconsatconst winnerAnnouncemenelconst winnerAnnouncement = document.getElementById('winldconst winnerNameText = document.getEconscreateElement('div');
        grid.const , const diceScreen = document.getEle l        grid.const , const diceScreen = document.getElementById('dice-screen');
UIconst gameScreen =     constUIconst gameScreen = document.ge=>UIconst gameScreen =     constUIconst gameScreen = document.getElementById('gareconst lobbyList = document.getElementById('lobby-lyerconst diceResults = document.getElementById('dice-resulMLconst diceTurnMsg = document.getEleme  
 =     turnOrder.forEachconst currentTurn = document.getEliv = document.createElement(const  const lobbyList = document.getElementById('lobby-lyerc    ur        grid.const , const diceScreen = document.getEle l        grid.const , const diceScreen = document.getElementById('dice-screen');
UIconst gameScreen =     constUIconst gameScreen = document.ge=>UIconst gameScreen =     constUIconst gameScreen = document.getElementById('gareconst lobbyList = document.getElementById('lobby-lyerconst diceResults = document.getElementById('dice-resulMLconst diceTurnMsg = document.getEleme  
 =     erUIconst gameScreen =     constUIconst gameScreen = document.ge=>UIconst gameScreen =     constUIconst gameScreen = document.getElementB=  =     turnOrder.forEachconst currentTurn = document.getEliv = document.createElement(const  const lobbyList = document.getElementById('lobby-lyerc    ur        grid.const , const diceScreen = document.getEle l        grid.const , const diceScreen = document.getElementById('dice-screen');
UIScUIconst gameScreen =     constUIconst gameScreen = document.ge=>UIconst gameScreen =     constUIconst gameScreen = document.getElementById('gareconst lobbyList = document.getElementById('lobby-lyerconst diceResults = document.getElementById('dice-resulMLconst diceTurnMsg = document.getElr. =     erUIconst gameScreen =     constUIconst gameScreen = document.ge=>UIconst gameScreen =     constUIconst gameScreen = document.getElementB=  =     turnOrder.forEachconst currentTurn = document.getEliv = document.createElement(const  const lobbyList = document.getElementById('lobby-lyerRDUIScUIconst gameScreen =     constUIconst gameScreen = document.ge=>UIconst gameScreen =     constUIconst gameScreen = document.getElementById('gareconst lobbyList = document.getElementById('lobby-lyerconst diceResults = document.getElementById('dice-resulMLconst diceTurnMsg = document.getElr. =     erUIconst gameScreen =     constUIconst gameScreen = document.ge=>UIconst gameScreen =     constUIconst gameScreen = document.getElem => a - b);
        
        statusMsg.textContent = `Succeeded! You collected ${cardDisplay}! Keep your turn!`;
        statusMsg.style.color = "#2ecc71";
        
        if (player.cards.length === 10) {
            player.hasWon = true;
            winnerAnnouncement.classList.remove('hidden');
            winnerNameText.textContent = `${player.name} has won the game!`;
            drawBtn.disabled = true;
        }
        
        renderAllCollections();
        return; 
    } else {
        statusMsg.textContent = `Drew ${cardDisplay}. Turn ends.`;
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

const socket = io();

const loginScreen = document.getElementById('login-screen');
const lobbyScreen = document.getElementById('lobby-screen');
const roleScreen = document.getElementById('role-screen');
const gameScreen = document.getElementById('game-screen');

const nameInput = document.getElementById('name-input');
const joinBtn = document.getElementById('join-btn');
const startBtn = document.getElementById('start-btn');
const acknowledgeBtn = document.getElementById('acknowledge-btn');

const playerList = document.getElementById('player-list');
const gamePlayerList = document.getElementById('game-player-list');
const roleText = document.getElementById('role-text');
const roleDesc = document.getElementById('role-desc');

joinBtn.onclick = (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (name) {
        socket.emit('join', name);
        loginScreen.classList.add('hidden');
        lobbyScreen.classList.remove('hidden');
    }
};

startBtn.onclick = (e) => {
    e.preventDefault();
    socket.emit('startGame');
};

acknowledgeBtn.onclick = (e) => {
    e.preventDefault();
    roleScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
};

socket.on('updatePlayerList', (names) => {
    playerList.innerHTML = '';
    names.forEach(name => {
        const div = document.createElement('div');
        div.className = 'player-item';
        div.innerHTML = `<span>${name}</span> <span>👤</span>`;
        playerList.appendChild(div);
    });
    document.getElementById('player-count-msg').textContent = `Players connected: ${names.length}`;
});

socket.on('gameStarted', () => {
    lobbyScreen.classList.add('hidden');
});

socket.on('assignRole', (role) => {
    roleText.textContent = role.name;
    roleDesc.textContent = role.desc;
    roleScreen.classList.remove('hidden');
});

socket.on('error', (msg) => {
    alert(msg);
});

const socket = io();

const loginScreen = document.getElementById('login-screen');
const mainScreen = document.getElementById('main-screen');
const playerView = document.getElementById('player-view');
const adminView = document.getElementById('admin-view');

const nameInput = document.getElementById('name-input');
const joinBtn = document.getElementById('join-btn');
const buzzBtn = document.getElementById('buzz-btn');
const resetBtn = document.getElementById('reset-btn');

const displayName = document.getElementById('display-name');
const roleBadge = document.getElementById('role-badge');
const statusMsg = document.getElementById('status-msg');
const winnerName = document.getElementById('winner-name');
const playerList = document.getElementById('player-list');

let myRole = { isAdmin: false, name: '' };

joinBtn.onclick = () => {
    const name = nameInput.value.trim();
    if (name) {
        socket.emit('join', name);
    }
};

socket.on('init', (data) => {
    myRole = data;
    displayName.textContent = data.name;
    roleBadge.textContent = data.isAdmin ? 'Host/Admin' : 'Player';
    roleBadge.style.background = data.isAdmin ? '#f1c40f' : '#444';
    roleBadge.style.color = data.isAdmin ? '#000' : '#fff';

    loginScreen.classList.add('hidden');
    mainScreen.classList.remove('hidden');

    if (data.isAdmin) {
        adminView.classList.remove('hidden');
    } else {
        playerView.classList.remove('hidden');
    }
});

buzzBtn.onclick = () => {
    socket.emit('buzz');
};

resetBtn.onclick = () => {
    socket.emit('reset');
};

socket.on('updatePlayerList', (names) => {
    playerList.innerHTML = '';
    names.forEach(name => {
        const div = document.createElement('div');
        div.className = 'player-item';
        div.textContent = name;
        playerList.appendChild(div);
    });
});

socket.on('buzzerWinner', (data) => {
    const { winnerName: name, winnerId } = data;
    
    // Update Admin display
    winnerName.textContent = name;
    
    // Visual feedback for all
    statusMsg.textContent = `${name} buzzed in first!`;
    statusMsg.style.color = '#f1c40f';
    
    // Disable buzzer for everyone
    buzzBtn.disabled = true;
    
    // Flash screen if you are the winner
    if (socket.id === winnerId) {
        document.body.classList.add('winner-flash');
        statusMsg.textContent = "YOU WON! 🎉";
        statusMsg.style.color = "#2ecc71";
    }
});

socket.on('buzzerReset', () => {
    winnerName.textContent = 'None';
    statusMsg.textContent = 'Waiting for buzzer...';
    statusMsg.style.color = '#aaa';
    buzzBtn.disabled = false;
    document.body.classList.remove('winner-flash');
});

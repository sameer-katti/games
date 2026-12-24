const ROLES = {
    MAFIA: { name: "Mafia", desc: "Kill one citizen every night. Your goal is to outnumber the citizens." },
    DOCTOR: { name: "Doctor", desc: "Save one person from being killed every night. You can save yourself!" },
    DETECTIVE: { name: "Detective", desc: "Investigate one person every night to see if they are Mafia." },
    CITIZEN: { name: "Citizen", desc: "Find the mafia through discussion and voting." }
};

let players = [];
let currentPlayerIdx = 0;
let isDayPhase = true;

const setupScreen = document.getElementById('setup-screen');
const distributionScreen = document.getElementById('distribution-screen');
const gameScreen = document.getElementById('game-screen');
const playerNamesInput = document.getElementById('player-names');
const startSetupBtn = document.getElementById('start-setup');

const currentPlayerNameText = document.getElementById('current-player-name');
const revealRoleBtn = document.getElementById('reveal-role-btn');
const roleDisplay = document.getElementById('role-display');
const roleText = document.getElementById('role-text');
const roleDesc = document.getElementById('role-desc');
const hideRoleBtn = document.getElementById('hide-role-btn');

const phaseTitle = document.getElementById('phase-title');
const phaseDesc = document.getElementById('phase-desc');
const playerListElement = document.getElementById('player-list');
const togglePhaseBtn = document.getElementById('toggle-phase-btn');

startSetupBtn.onclick = () => {
    const names = playerNamesInput.value.split('\n').map(n => n.trim()).filter(n => n !== "");
    if (names.length < 4) {
        alert("Mafia needs at least 4 players!");
        return;
    }

    players = names.map(name => ({
        name: name,
        role: "",
        isAlive: true
    }));

    assignRoles();
    
    setupScreen.classList.add('hidden');
    distributionScreen.classList.remove('hidden');
    updateDistribution();
};

function assignRoles() {
    const shuffled = [...players].sort(() => Math.random() - 0.5);
    
    // Mafia count: roughly 1/3 of players
    const mafiaCount = Math.max(1, Math.floor(players.length / 3));
    
    for (let i = 0; i < players.length; i++) {
        if (i < mafiaCount) {
            shuffled[i].role = ROLES.MAFIA;
        } else if (i === mafiaCount) {
            shuffled[i].role = ROLES.DOCTOR;
        } else if (i === mafiaCount + 1) {
            shuffled[i].role = ROLES.DETECTIVE;
        } else {
            shuffled[i].role = ROLES.CITIZEN;
        }
    }
    
    // Put players back in original order for consistency
    const roleMap = {};
    shuffled.forEach(p => roleMap[p.name] = p.role);
    players.forEach(p => p.role = roleMap[p.name]);
}

function updateDistribution() {
    currentPlayerNameText.textContent = players[currentPlayerIdx].name;
    revealRoleBtn.classList.remove('hidden');
    roleDisplay.classList.add('hidden');
    hideRoleBtn.classList.add('hidden');
}

revealRoleBtn.onclick = () => {
    revealRoleBtn.classList.add('hidden');
    roleDisplay.classList.remove('hidden');
    hideRoleBtn.classList.remove('hidden');
    
    const role = players[currentPlayerIdx].role;
    roleText.textContent = role.name;
    roleDesc.textContent = role.desc;
};

hideRoleBtn.onclick = () => {
    currentPlayerIdx++;
    if (currentPlayerIdx < players.length) {
        updateDistribution();
    } else {
        startGame();
    }
};

function startGame() {
    distributionScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    renderPlayerList();
}

function renderPlayerList() {
    playerListElement.innerHTML = '';
    players.forEach((player, idx) => {
        const div = document.createElement('div');
        div.className = `player-item ${!player.isAlive ? 'eliminated' : ''}`;
        div.innerHTML = `
            <span>${player.name}</span>
            <span class="status-icon">${player.isAlive ? '👤' : '💀'}</span>
        `;
        div.onclick = () => toggleEliminated(idx);
        playerListElement.appendChild(div);
    });
}

function toggleEliminated(idx) {
    players[idx].isAlive = !players[idx].isAlive;
    renderPlayerList();
}

togglePhaseBtn.onclick = () => {
    isDayPhase = !isDayPhase;
    if (isDayPhase) {
        phaseTitle.textContent = "Day Phase";
        phaseDesc.textContent = "Discuss and vote to eliminate a suspect!";
        togglePhaseBtn.textContent = "Enter Night Phase";
        phaseTitle.style.color = "#f1c40f";
    } else {
        phaseTitle.textContent = "Night Phase";
        phaseDesc.textContent = "Mafia kills, Doctor saves, Detective investigates!";
        togglePhaseBtn.textContent = "Enter Day Phase";
        phaseTitle.style.color = "#e74c3c";
    }
};

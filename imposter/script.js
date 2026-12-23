const WORDS = ["Pizza", "Eiffel Tower", "Smartphone", "Elephant", "Moon", "Coffee", "Basketball", "Guitar", "Penguin", "Sushi", "Airplane", "Diamond", "Forest", "Kangaroo", "Laptop"];
let players = [];
let imposterIndex = -1;
let currentWord = "";
let currentPlayer = 0;

const setupScreen = document.getElementById('setup-screen');
const distributionScreen = document.getElementById('distribution-screen');
const playScreen = document.getElementById('play-screen');
const playerCountInput = document.getElementById('player-count');
const startBtn = document.getElementById('start-game');
const revealBtn = document.getElementById('reveal-btn');
const hideBtn = document.getElementById('hide-btn');
const wordDisplay = document.getElementById('word-display');
const secretWordText = document.getElementById('secret-word');
const instructionText = document.getElementById('instruction');
const timerText = document.getElementById('timer');
const endBtn = document.getElementById('end-game');

startBtn.onclick = () => {
    const count = parseInt(playerCountInput.value);
    if (count < 3 || count > 10) {
        alert("Please enter between 3 and 10 players");
        return;
    }
    
    players = Array.from({length: count}, (_, i) => i + 1);
    imposterIndex = Math.floor(Math.random() * count);
    currentWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    
    setupScreen.classList.add('hidden');
    distributionScreen.classList.remove('hidden');
    updateDistribution();
};

function updateDistribution() {
    instructionText.innerHTML = `Pass the device to <strong>Player ${currentPlayer + 1}</strong>`;
    revealBtn.classList.remove('hidden');
    wordDisplay.classList.add('hidden');
    hideBtn.classList.add('hidden');
}

revealBtn.onclick = () => {
    revealBtn.classList.add('hidden');
    wordDisplay.classList.remove('hidden');
    hideBtn.classList.remove('hidden');
    
    if (currentPlayer === imposterIndex) {
        secretWordText.textContent = "YOU ARE THE IMPOSTER!";
    } else {
        secretWordText.textContent = currentWord;
    }
};

hideBtn.onclick = () => {
    currentPlayer++;
    if (currentPlayer < players.length) {
        updateDistribution();
    } else {
        startPlayPhase();
    }
};

function startPlayPhase() {
    distributionScreen.classList.add('hidden');
    playScreen.classList.remove('hidden');
    
    let time = 120;
    const interval = setInterval(() => {
        time--;
        let mins = Math.floor(time / 60);
        let secs = time % 60;
        timerText.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        if (time <= 0) {
            clearInterval(interval);
            timerText.textContent = "TIME UP!";
        }
    }, 1000);
    
    endBtn.onclick = () => {
        alert(`The Imposter was Player ${imposterIndex + 1}!\nThe word was ${currentWord}`);
        location.reload();
    };
}

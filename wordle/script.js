const WORDS = ["APPLE", "BEACH", "BRAIN", "CLOUD", "DANCE", "EAGLE", "FLAME", "GRAPE", "HOUSE", "INDEX", "JUICE", "KNIFE", "LEMON", "MOUSE", "NIGHT", "OCEAN", "PIANO", "QUEEN", "RIVER", "SMILE", "TIGER", "UNCLE", "VOICE", "WATER", "YACHT", "ZEBRA", "PLANT", "STORM", "LIGHT", "HEART"];
let targetWord = WORDS[Math.floor(Math.random() * WORDS.length)];
let currentGuess = "";
let guesses = [];
let gameOver = false;

const gridElement = document.getElementById('grid');
const keyboardElement = document.getElementById('keyboard');
const messageElement = document.getElementById('message');

function initGame() {
    // Create grid
    for (let i = 0; i < 6; i++) {
        const row = document.createElement('div');
        row.className = 'row';
        for (let j = 0; j < 5; j++) {
            const tile = document.createElement('div');
            tile.className = 'tile';
            tile.dataset.row = i;
            tile.dataset.col = j;
            row.appendChild(tile);
        }
        gridElement.appendChild(row);
    }

    // Create keyboard
    const keys = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'DELETE']
    ];

    keys.forEach(rowKeys => {
        const row = document.createElement('div');
        row.className = 'keyboard-row';
        rowKeys.forEach(key => {
            const btn = document.createElement('button');
            btn.textContent = key;
            btn.className = 'key' + (key === 'ENTER' || key === 'DELETE' ? ' wide' : '');
            btn.dataset.key = key;
            btn.onclick = () => handleKeyPress(key);
            row.appendChild(btn);
        });
        keyboardElement.appendChild(row);
    });
}

function handleKeyPress(key) {
    if (gameOver) return;

    if (key === 'ENTER') {
        if (currentGuess.length === 5) {
            submitGuess();
        } else {
            showMessage("Not enough letters");
        }
    } else if (key === 'DELETE' || key === 'BACKSPACE') {
        currentGuess = currentGuess.slice(0, -1);
        updateGrid();
    } else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
        currentGuess += key;
        updateGrid();
    }
}

function updateGrid() {
    const rowIdx = guesses.length;
    const row = gridElement.children[rowIdx];
    for (let i = 0; i < 5; i++) {
        const tile = row.children[i];
        tile.textContent = currentGuess[i] || "";
        tile.className = currentGuess[i] ? 'tile active' : 'tile';
    }
}

function submitGuess() {
    const rowIdx = guesses.length;
    const row = gridElement.children[rowIdx];
    const guess = currentGuess;
    guesses.push(guess);

    const targetArr = targetWord.split('');
    const guessArr = guess.split('');
    const results = new Array(5).fill('absent');

    // First pass: find greens
    for (let i = 0; i < 5; i++) {
        if (guessArr[i] === targetArr[i]) {
            results[i] = 'correct';
            targetArr[i] = null;
        }
    }

    // Second pass: find yellows
    for (let i = 0; i < 5; i++) {
        if (results[i] === 'absent' && targetArr.includes(guessArr[i])) {
            results[i] = 'present';
            targetArr[targetArr.indexOf(guessArr[i])] = null;
        }
    }

    // Apply styles to grid
    for (let i = 0; i < 5; i++) {
        const tile = row.children[i];
        tile.className = `tile ${results[i]}`;
        updateKeyboard(guessArr[i], results[i]);
    }

    if (guess === targetWord) {
        showMessage("Genius!");
        gameOver = true;
    } else if (guesses.length === 6) {
        showMessage(`Game Over! Word was ${targetWord}`);
        gameOver = true;
    }

    currentGuess = "";
}

function updateKeyboard(key, status) {
    const keys = document.querySelectorAll('.key');
    keys.forEach(k => {
        if (k.dataset.key === key) {
            const currentStatus = k.dataset.status;
            if (currentStatus === 'correct') return;
            if (currentStatus === 'present' && status === 'absent') return;
            
            k.className = `key ${status}`;
            k.dataset.status = status;
        }
    });
}

function showMessage(msg) {
    messageElement.textContent = msg;
    messageElement.style.display = 'block';
    setTimeout(() => {
        messageElement.style.display = 'none';
    }, 3000);
}

window.addEventListener('keydown', (e) => {
    handleKeyPress(e.key.toUpperCase());
});

initGame();

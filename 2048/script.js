let board = [];
let score = 0;
const boardElement = document.getElementById('game-board');
const scoreElement = document.getElementById('score');

function initGame() {
    board = Array(16).fill(0);
    score = 0;
    addRandomTile();
    addRandomTile();
    render();
}

function addRandomTile() {
    const emptyTiles = board.map((val, idx) => val === 0 ? idx : null).filter(val => val !== null);
    if (emptyTiles.length === 0) return;
    const randomIdx = emptyTiles[Math.floor(Math.random() * emptyTiles.length)];
    board[randomIdx] = Math.random() < 0.9 ? 2 : 4;
}

function render() {
    boardElement.innerHTML = '';
    board.forEach(val => {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.textContent = val === 0 ? '' : val;
        tile.dataset.value = val;
        boardElement.appendChild(tile);
    });
    scoreElement.textContent = score;
}

function slide(row) {
    let filteredRow = row.filter(val => val !== 0);
    for (let i = 0; i < filteredRow.length - 1; i++) {
        if (filteredRow[i] === filteredRow[i + 1]) {
            filteredRow[i] *= 2;
            score += filteredRow[i];
            filteredRow[i + 1] = 0;
        }
    }
    filteredRow = filteredRow.filter(val => val !== 0);
    while (filteredRow.length < 4) {
        filteredRow.push(0);
    }
    return filteredRow;
}

function move(direction) {
    let hasChanged = false;
    const oldBoard = [...board];

    for (let i = 0; i < 4; i++) {
        let line = [];
        for (let j = 0; j < 4; j++) {
            if (direction === 'LEFT') line.push(board[i * 4 + j]);
            if (direction === 'RIGHT') line.push(board[i * 4 + (3 - j)]);
            if (direction === 'UP') line.push(board[j * 4 + i]);
            if (direction === 'DOWN') line.push(board[(3 - j) * 4 + i]);
        }

        const slidLine = slide(line);

        for (let j = 0; j < 4; j++) {
            if (direction === 'LEFT') board[i * 4 + j] = slidLine[j];
            if (direction === 'RIGHT') board[i * 4 + (3 - j)] = slidLine[j];
            if (direction === 'UP') board[j * 4 + i] = slidLine[j];
            if (direction === 'DOWN') board[(3 - j) * 4 + i] = slidLine[j];
        }
    }

    if (JSON.stringify(oldBoard) !== JSON.stringify(board)) {
        addRandomTile();
        render();
    }
}

window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') move('LEFT');
    if (e.key === 'ArrowRight') move('RIGHT');
    if (e.key === 'ArrowUp') move('UP');
    if (e.key === 'ArrowDown') move('DOWN');
});
document.getElementById('ctrl-up').onclick = () => move('UP');
document.getElementById('ctrl-down').onclick = () => move('DOWN');
document.getElementById('ctrl-left').onclick = () => move('LEFT');
document.getElementById('ctrl-right').onclick = () => move('RIGHT');

let touchStartX = 0;
let touchStartY = 0;

window.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

window.addEventListener('touchend', (e) => {
    let touchEndX = e.changedTouches[0].screenX;
    let touchEndY = e.changedTouches[0].screenY;
    
    let dx = touchEndX - touchStartX;
    let dy = touchEndY - touchStartY;
    
    if (Math.abs(dx) > Math.abs(dy)) {
        if (Math.abs(dx) > 30) {
            if (dx > 0) move('RIGHT');
            else move('LEFT');
        }
    } else {
        if (Math.abs(dy) > 30) {
            if (dy > 0) move('DOWN');
            else move('UP');
        }
    }
}, { passive: true });


initGame();

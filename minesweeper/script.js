const GRID_SIZE = 10;
const MINE_COUNT = 10;
let board = [];
let revealedCount = 0;
let gameOver = false;
let timerInterval;
let seconds = 0;

const gridElement = document.getElementById('grid');
const mineCountElement = document.getElementById('mine-count');
const timerElement = document.getElementById('timer');

function initGame() {
    board = [];
    for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
        board.push({
            isMine: false,
            revealed: false,
            flagged: false,
            neighborMines: 0,
            x: i % GRID_SIZE,
            y: Math.floor(i / GRID_SIZE)
        });
    }

    // Place mines
    let minesPlaced = 0;
    while (minesPlaced < MINE_COUNT) {
        let idx = Math.floor(Math.random() * board.length);
        if (!board[idx].isMine) {
            board[idx].isMine = true;
            minesPlaced++;
        }
    }

    // Calculate neighbors
    for (let i = 0; i < board.length; i++) {
        if (!board[i].isMine) {
            board[i].neighborMines = countMines(board[i].x, board[i].y);
        }
    }

    render();
    startTimer();
}

function countMines(x, y) {
    let count = 0;
    for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
            let nx = x + dx;
            let ny = y + dy;
            if (nx >= 0 && nx < GRID_SIZE && ny >= 0 && ny < GRID_SIZE) {
                if (board[ny * GRID_SIZE + nx].isMine) count++;
            }
        }
    }
    return count;
}

function render() {
    gridElement.innerHTML = '';
    board.forEach((cell, idx) => {
        const div = document.createElement('div');
        div.className = 'cell';
        if (cell.revealed) {
            div.classList.add('revealed');
            if (cell.isMine) {
                div.classList.add('mine');
                div.textContent = '💣';
            } else if (cell.neighborMines > 0) {
                div.textContent = cell.neighborMines;
            }
        } else if (cell.flagged) {
            div.classList.add('flagged');
        }

        div.onclick = () => revealCell(idx);
        div.oncontextmenu = (e) => {
            e.preventDefault();
            toggleFlag(idx);
        };
        gridElement.appendChild(div);
    });
}

function revealCell(idx) {
    if (gameOver || board[idx].revealed || board[idx].flagged) return;

    board[idx].revealed = true;
    revealedCount++;

    if (board[idx].isMine) {
        endGame(false);
        return;
    }

    if (board[idx].neighborMines === 0) {
        expandEmpty(board[idx].x, board[idx].y);
    }

    if (revealedCount === GRID_SIZE * GRID_SIZE - MINE_COUNT) {
        endGame(true);
    }

    render();
}

function expandEmpty(x, y) {
    for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
            let nx = x + dx;
            let ny = y + dy;
            if (nx >= 0 && nx < GRID_SIZE && ny >= 0 && ny < GRID_SIZE) {
                let idx = ny * GRID_SIZE + nx;
                if (!board[idx].revealed && !board[idx].isMine) {
                    board[idx].revealed = true;
                    revealedCount++;
                    if (board[idx].neighborMines === 0) {
                        expandEmpty(nx, ny);
                    }
                }
            }
        }
    }
}

function toggleFlag(idx) {
    if (gameOver || board[idx].revealed) return;
    board[idx].flagged = !board[idx].flagged;
    render();
}

function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        timerElement.textContent = seconds;
    }, 1000);
}

function endGame(win) {
    gameOver = true;
    clearInterval(timerInterval);
    board.forEach(cell => {
        if (cell.isMine) cell.revealed = true;
    });
    render();
    alert(win ? "YOU WIN!" : "BOOM! Game Over");
}

initGame();

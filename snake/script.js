const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score-val');

const box = 20;
let score = 0;
let snake = [{x: 9 * box, y: 10 * box}];
let food = {
    x: Math.floor(Math.random() * 19 + 1) * box,
    y: Math.floor(Math.random() * 19 + 1) * box
};
let d;

document.addEventListener('keydown', direction);

function direction(event) {
    if(event.keyCode == 37 && d != 'RIGHT') d = 'LEFT';
    else if(event.keyCode == 38 && d != 'DOWN') d = 'UP';
    else if(event.keyCode == 39 && d != 'LEFT') d = 'RIGHT';
    else if(event.keyCode == 40 && d != 'UP') d = 'DOWN';
}
document.getElementById('ctrl-up').onclick = () => { if(d != 'DOWN') d = 'UP'; };
document.getElementById('ctrl-down').onclick = () => { if(d != 'UP') d = 'DOWN'; };
document.getElementById('ctrl-left').onclick = () => { if(d != 'RIGHT') d = 'LEFT'; };
document.getElementById('ctrl-right').onclick = () => { if(d != 'LEFT') d = 'RIGHT'; };


function collision(head, array) {
    for(let i = 0; i < array.length; i++) {
        if(head.x == array[i].x && head.y == array[i].y) return true;
    }
    return false;
}

function draw() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for(let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i == 0) ? "green" : "lime";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "black";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if( d == "LEFT") snakeX -= box;
    if( d == "UP") snakeY -= box;
    if( d == "RIGHT") snakeX += box;
    if( d == "DOWN") snakeY += box;

    if(snakeX == food.x && snakeY == food.y) {
        score++;
        scoreElement.textContent = score;
        food = {
            x: Math.floor(Math.random() * 19 + 1) * box,
            y: Math.floor(Math.random() * 19 + 1) * box
        };
    } else {
        snake.pop();
    }

    let newHead = { x: snakeX, y: snakeY };

    if(snakeX < 0 || snakeX >= canvas.width || snakeY < 0 || snakeY >= canvas.height || collision(newHead, snake)) {
        clearInterval(game);
        alert("Game Over! Your Score: " + score);
        location.reload();
    }

    snake.unshift(newHead);
}

let game = setInterval(draw, 100);

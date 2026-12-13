const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");

canvas.width = 750;
canvas.height = 400;

let player = {
    x: 80,
    y: 300,
    width: 35,
    height: 35,
    speed: 5
};

let obstacles = [];
let score = 0;
let gameRunning = false;
let animationId;

function drawPlayer() {
    ctx.fillStyle = "#00d9ff";
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawObstacles() {
    ctx.fillStyle = "#ff4757";

    obstacles.forEach(obstacle => {
        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );
    });
}

function createObstacle() {
    obstacles.push({
        x: canvas.width,
        y: 320,
        width: 30,
        height: 30
    });
}

function update() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawPlayer();

    obstacles.forEach(obstacle => {
        obstacle.x -= 4;

        if (
            player.x < obstacle.x + obstacle.width &&
            player.x + player.width > obstacle.x &&
            player.y < obstacle.y + obstacle.height &&
            player.y + player.height > obstacle.y
        ) {
            gameRunning = false;
            alert("Game Over! Your score: " + score);
            return;
        }
    });

    obstacles = obstacles.filter(obstacle => obstacle.x > -30);

    drawObstacles();

    score++;

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 20, 30);

    animationId = requestAnimationFrame(update);
}

startButton.addEventListener("click", () => {
    if (!gameRunning) {
        gameRunning = true;
        update();
    }
});

restartButton.addEventListener("click", () => {
    cancelAnimationFrame(animationId);
    player.y = 300;
    obstacles = [];
    score = 0;
    gameRunning = true;
    update();
});

document.addEventListener("keydown", event => {
    if (event.code === "Space" && player.y >= 300) {
        player.y = 220;

        setTimeout(() => {
            player.y = 300;
        }, 400);
    }
});

setInterval(() => {
    if (gameRunning) {
        createObstacle();
    }
}, 1800);
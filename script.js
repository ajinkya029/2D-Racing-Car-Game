/* ==========================================================
   2D RACING GAME
   script.js

   Features
   -------------------------------------------
   ✓ Keyboard Controls
   ✓ Infinite Road
   ✓ Enemy Cars
   ✓ Collision Detection
   ✓ Score Counter
   ✓ Speed Increase
   ✓ Game Over
   ✓ Restart Game
========================================================== */


/* ==========================================================
    DOM ELEMENTS
========================================================== */

const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");

const startScreen = document.getElementById("startScreen");
const gameOverScreen = document.getElementById("gameOver");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const scoreElement = document.getElementById("score");
const speedElement = document.getElementById("speed");
const finalScore = document.getElementById("finalScore");

const roadLines = document.querySelectorAll(".line");


/* ==========================================================
    GAME VARIABLES
========================================================== */

let gameRunning = false;

let score = 0;
let speed = 5;

const maxSpeed = 15;

let animationFrame;

let roadOffset = 0;


/* ==========================================================
    PLAYER SETTINGS
========================================================== */

const playerData = {

    x: 175,

    y: 0,

    width: 70,

    height: 120,

    moveSpeed: 7
};


/* ==========================================================
    KEYBOARD CONTROLS
========================================================== */

const keys = {

    ArrowLeft: false,
    ArrowRight: false,
    ArrowUp: false,
    ArrowDown: false,

    a: false,
    d: false,
    w: false,
    s: false
};


document.addEventListener("keydown", (e) => {

    if (keys.hasOwnProperty(e.key)) {

        keys[e.key] = true;
    }

});


document.addEventListener("keyup", (e) => {

    if (keys.hasOwnProperty(e.key)) {

        keys[e.key] = false;
    }

});


/* ==========================================================
    ENEMY CARS
========================================================== */

let enemies = [];


/* ==========================================================
    START GAME
========================================================== */

startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", startGame);


function startGame() {

    cancelAnimationFrame(animationFrame);

    gameRunning = true;

    score = 0;

    speed = 5;

    playerData.x = 175;

    enemies = [];

    scoreElement.textContent = score;
    speedElement.textContent = speed;

    finalScore.textContent = score;

    startScreen.classList.remove("active");

    gameOverScreen.classList.remove("active");

    document
        .querySelectorAll(".enemy-car")
        .forEach(car => car.remove());

    createEnemies();

    gameLoop();

}


/* ==========================================================
    CREATE ENEMIES
========================================================== */

function createEnemies() {

    for (let i = 0; i < 3; i++) {

        const enemy = document.createElement("div");

        enemy.classList.add("enemy-car");

        enemy.innerHTML = "🚙";

        enemy.style.left = randomLane() + "px";

        enemy.style.top = (-250 * (i + 1)) + "px";

        gameArea.appendChild(enemy);

        enemies.push(enemy);

    }

}


/* ==========================================================
    RANDOM LANE
========================================================== */

function randomLane() {

    const lanes = [40, 135, 230, 325];

    return lanes[Math.floor(Math.random() * lanes.length)];

}


/* ==========================================================
    MAIN GAME LOOP
========================================================== */

function gameLoop() {

    if (!gameRunning)
        return;

    movePlayer();

    moveRoad();

    moveEnemies();

    updateScore();

    animationFrame = requestAnimationFrame(gameLoop);

}


/* ==========================================================
    MOVE PLAYER
========================================================== */

function movePlayer() {

    const roadWidth = gameArea.offsetWidth;

    const maxX = roadWidth - playerData.width;

    if (keys.ArrowLeft || keys.a) {

        playerData.x -= playerData.moveSpeed;

    }

    if (keys.ArrowRight || keys.d) {

        playerData.x += playerData.moveSpeed;

    }

    if (keys.ArrowUp || keys.w) {

        if (speed < maxSpeed)
            speed += 0.05;

    }

    if (keys.ArrowDown || keys.s) {

        if (speed > 3)
            speed -= 0.05;

    }

    if (playerData.x < 0)
        playerData.x = 0;

    if (playerData.x > maxX)
        playerData.x = maxX;

    player.style.left = playerData.x + "px";

    speedElement.textContent = speed.toFixed(1);

}


/* ==========================================================
    MOVE ROAD
========================================================== */

function moveRoad() {

    roadOffset += speed;

    roadLines.forEach(line => {

        let top = parseFloat(line.style.top || line.offsetTop);

        top += speed;

        if (top > gameArea.offsetHeight) {

            top = -120;

        }

        line.style.top = top + "px";

    });

}


/* ==========================================================
    MOVE ENEMY CARS
========================================================== */

function moveEnemies() {

    enemies.forEach(enemy => {

        let top = parseFloat(enemy.style.top);

        top += speed + 2;

        if (top > gameArea.offsetHeight) {

            top = -250;

            enemy.style.left = randomLane() + "px";

            score += 10;

        }

        enemy.style.top = top + "px";

        if (isCollide(player, enemy)) {

            endGame();

        }

    });

}


/* ==========================================================
    COLLISION DETECTION
========================================================== */

function isCollide(a, b) {

    const rect1 = a.getBoundingClientRect();

    const rect2 = b.getBoundingClientRect();

    return !(

        rect1.bottom < rect2.top ||

        rect1.top > rect2.bottom ||

        rect1.right < rect2.left ||

        rect1.left > rect2.right

    );

}


/* ==========================================================
    UPDATE SCORE
========================================================== */

function updateScore() {

    score++;

    scoreElement.textContent = score;

}


/* ==========================================================
    GAME OVER
========================================================== */

function endGame() {

    gameRunning = false;

    cancelAnimationFrame(animationFrame);

    player.classList.add("shake");

    finalScore.textContent = score;

    gameOverScreen.classList.add("active");

}


/* ==========================================================
    RESTART CLEANUP
========================================================== */

restartBtn.addEventListener("click", () => {

    player.classList.remove("shake");

});


/* ==========================================================
    PREVENT ARROW SCROLL
========================================================== */

window.addEventListener("keydown", function (e) {

    if (

        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)

    ) {

        e.preventDefault();

    }

});


/* ==========================================================
    OPTIONAL SPEED BOOST EVERY 500 POINTS
========================================================== */

setInterval(() => {

    if (!gameRunning)
        return;

    if (score > 0 && score % 500 === 0) {

        if (speed < maxSpeed)

            speed += 0.5;

    }

}, 1000);


/* ==========================================================
    INITIAL MESSAGE
========================================================== */

console.log(`
==========================================
      2D Racing Game Started
==========================================

Controls

← →  Move Car
↑     Increase Speed
↓     Reduce Speed

Avoid enemy cars!

Good Luck 🚗
==========================================
`);
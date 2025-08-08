const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 400;
canvas.height = 600;

let jetY = canvas.height / 2;
let velocity = 0;
const gravity = 0.5;
const lift = -10;
let score = 0;

const enemies = [];

function drawJet() {
  ctx.beginPath();
  ctx.arc(80, jetY, 15, 0, Math.PI * 2);
  ctx.fillStyle = 'cyan';
  ctx.shadowColor = 'cyan';
  ctx.shadowBlur = 20;
  ctx.fill();
}

function drawEnemy(x, height) {
  ctx.fillStyle = 'green';
  ctx.shadowColor = 'lime';
  ctx.shadowBlur = 15;
  ctx.fillRect(x, 0, 40, height);
  ctx.fillRect(x, height + 120, 40, canvas.height);
}

function update() {
  velocity += gravity;
  jetY += velocity;

  if (jetY > canvas.height || jetY < 0) reset();

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawJet();

  for (let i = 0; i < enemies.length; i++) {
    enemies[i].x -= 2;
    drawEnemy(enemies[i].x, enemies[i].height);

    if (
      80 > enemies[i].x &&
      80 < enemies[i].x + 40 &&
      (jetY < enemies[i].height || jetY > enemies[i].height + 120)
    ) {
      reset();
    }

    if (enemies[i].x + 40 < 0) {
      enemies.splice(i, 1);
      score++;
    }
  }

  if (frameCount % 90 === 0) {
    enemies.push({
      x: canvas.width,
      height: Math.floor(Math.random() * (canvas.height - 200))
    });
  }

  ctx.fillStyle = 'white';
  ctx.font = '20px Arial';
  ctx.fillText("Score: " + score, 10, 30);

  frameCount++;
  requestAnimationFrame(update);
}

function reset() {
  jetY = canvas.height / 2;
  velocity = 0;
  enemies.length = 0;
  score = 0;
}

let frameCount = 0;

document.addEventListener('keydown', () => {
  velocity = lift;
});
document.addEventListener('touchstart', () => {
  velocity = lift;
});

update();
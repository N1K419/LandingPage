const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

let spaceship = {
  x: canvas.width / 2,
  y: canvas.height - 50,
  width: 40,
  height: 40,
  speed: 5
};

let lasers = [];
let asteroids = [];
let score = 0;

let gameOver = false;

document.addEventListener('keydown', moveShip);
document.addEventListener('keydown', shootLaser);

function moveShip(e) {
  if (e.key === 'ArrowLeft' && spaceship.x > 0) {
    spaceship.x -= spaceship.speed;
  }
  if (e.key === 'ArrowRight' && spaceship.x < canvas.width - spaceship.width) {
    spaceship.x += spaceship.speed;
  }
}

function shootLaser(e) {
  if (e.key === ' ') {
    const laser = {
      x: spaceship.x + spaceship.width / 2 - 2.5,
      y: spaceship.y,
      width: 5,
      height: 20,
      speed: 7
    };
    lasers.push(laser);
  }
}

function createAsteroids() {
  if (Math.random() < 0.03) {
    const asteroid = {
      x: Math.random() * (canvas.width - 50),
      y: -50,
      width: 50,
      height: 50,
      speed: 3
    };
    asteroids.push(asteroid);
  }
}

function moveAsteroids() {
  asteroids.forEach(asteroid => {
    asteroid.y += asteroid.speed;
  });
}

function moveLasers() {
  lasers.forEach(laser => {
    laser.y -= laser.speed;
  });
}

function detectCollisions() {
  // Detect collision with asteroids
  asteroids.forEach((asteroid, asteroidIndex) => {
    if (
      asteroid.x < spaceship.x + spaceship.width &&
      asteroid.x + asteroid.width > spaceship.x &&
      asteroid.y < spaceship.y + spaceship.height &&
      asteroid.y + asteroid.height > spaceship.y
    ) {
      gameOver = true;
    }

    lasers.forEach((laser, laserIndex) => {
      if (
        laser.x < asteroid.x + asteroid.width &&
        laser.x + laser.width > asteroid.x &&
        laser.y < asteroid.y + asteroid.height &&
        laser.y + laser.height > asteroid.y
      ) {
        asteroids.splice(asteroidIndex, 1);
        lasers.splice(laserIndex, 1);
        score += 10;
      }
    });
  });
}

function draw() {
  if (gameOver) {
    alert('Game Over! Final Score: ' + score);
    document.location.reload();
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw spaceship
  ctx.fillStyle = '#00ffcc';
  ctx.fillRect(spaceship.x, spaceship.y, spaceship.width, spaceship.height);

  // Draw lasers
  lasers.forEach(laser => {
    ctx.fillStyle = '#00ffcc';
    ctx.fillRect(laser.x, laser.y, laser.width, laser.height);
  });

  // Draw asteroids
  asteroids.forEach(asteroid => {
    ctx.fillStyle = '#ff5722';
    ctx.fillRect(asteroid.x, asteroid.y, asteroid.width, asteroid.height);
  });

  // Draw score
  scoreElement.textContent = `Score: ${score}`;
}

function gameLoop() {
  createAsteroids();
  moveAsteroids();
  moveLasers();
  detectCollisions();
  draw();

  if (!gameOver) {
    requestAnimationFrame(gameLoop);
  }
}

gameLoop();

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let car1Color = '#0000ff'; // blue
let car2Color = '#ffff00'; // yellow

let car1 = { x: 50, y: 175, vx: 0, vy: 0, speed: 2 }; // Police
let car2 = { x: 750, y: 175, vx: 0, vy: 0, speed: 3 }; // Speeder
let crashed = false;
let resetting = false;

let keys = {};

document.addEventListener('keydown', (e) => {
  keys[e.code] = true;
});

document.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

document.getElementById('startBtn').addEventListener('click', () => {
  car1Color = document.getElementById('car1Color').value;
  car2Color = document.getElementById('car2Color').value;
  document.getElementById('controls').style.display = 'none';
  canvas.style.display = 'block';
  gameLoop();
});

function drawCar(car, label) {
  ctx.fillRect(car.x, car.y, 50, 30);
  if (label === 'Police') {
    // Add stripes for police
    ctx.fillStyle = 'white';
    ctx.fillRect(car.x + 10, car.y, 5, 30);
    ctx.fillRect(car.x + 35, car.y, 5, 30);
  }
  ctx.fillStyle = 'white';
  ctx.font = '10px Arial';
  ctx.fillText(label, car.x + 5, car.y + 20);
}

function update() {
  if (resetting) return; // Don't update during reset

  // Car1 controls: W A S D
  car1.vx = 0;
  car1.vy = 0;
  if (keys['KeyW']) car1.vy = -car1.speed;
  if (keys['KeyS']) car1.vy = car1.speed;
  if (keys['KeyA']) car1.vx = -car1.speed;
  if (keys['KeyD']) car1.vx = car1.speed;

  // Car2 controls: Arrow keys
  car2.vx = 0;
  car2.vy = 0;
  if (keys['ArrowUp']) car2.vy = -car2.speed;
  if (keys['ArrowDown']) car2.vy = car2.speed;
  if (keys['ArrowLeft']) car2.vx = -car2.speed;
  if (keys['ArrowRight']) car2.vx = car2.speed;

  car1.x += car1.vx;
  car1.y += car1.vy;
  car2.x += car2.vx;
  car2.y += car2.vy;

  // Keep within bounds
  car1.x = Math.max(0, Math.min(canvas.width - 50, car1.x));
  car1.y = Math.max(0, Math.min(canvas.height - 30, car1.y));
  car2.x = Math.max(0, Math.min(canvas.width - 50, car2.x));
  car2.y = Math.max(0, Math.min(canvas.height - 30, car2.y));

  // Check collision
  if (!crashed && Math.abs(car1.x - car2.x) < 50 && Math.abs(car1.y - car2.y) < 30) {
    crashed = true;
    resetting = true;
    setTimeout(() => {
      car1.x = 50;
      car1.y = 175;
      car2.x = 750;
      car2.y = 175;
      crashed = false;
      resetting = false;
    }, 3000);
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = car1Color;
  drawCar(car1, 'Police');
  ctx.fillStyle = car2Color;
  drawCar(car2, 'Speeder');

  if (crashed) {
    ctx.fillStyle = 'red';
    ctx.font = '48px Arial';
    ctx.fillText('BUSTED!', 350, 200);
  }
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

// ======================
// CONFIGURACIÓN DEL JUEGO
// ======================
const player = document.getElementById('player');
const floorNumber = document.getElementById('floor-number');
const scoreDisplay = document.getElementById('score');
const gameContainer = document.getElementById('game-container');

let score = 0;
let floor = 1;
let keysCollected = 0;
let timeLeft = 30;
let timer;
let floorInterval;
let particles = [];
let isGameOver = false;

// ======================
// MÚSICA Y SONIDOS
// ======================
const musicMain = new Audio('https://www.dropbox.com/scl/fi/0um6r7l29r2f76yo1n94j/pixelpanic_main.mp3?raw=1');
const musicFrenzy = new Audio('https://www.dropbox.com/scl/fi/qe5ddvgnf05s0i2p16omg/pixelpanic_frenzy.mp3?raw=1');
const soundKey = new Audio('https://www.dropbox.com/scl/fi/ajw8l5ezkw04fkk3osd7d/key_pickup.mp3?raw=1');
const soundDamage = new Audio('https://www.dropbox.com/scl/fi/s7tp09fyy6m5j2xy6dgtd/damage.mp3?raw=1');
const soundVictory = new Audio('https://www.dropbox.com/scl/fi/kydfw3kk39rnuf4mt3tf1/victory.mp3?raw=1');

musicMain.loop = true;
musicFrenzy.loop = true;

// ======================
// CREAR PARTÍCULAS VISUALES
// ======================
function createParticle(x, y) {
  const particle = document.createElement('div');
  particle.classList.add('particle');
  particle.style.left = `${x}px`;
  particle.style.top = `${y}px`;
  gameContainer.appendChild(particle);
  
  setTimeout(() => {
    particle.remove();
  }, 1000);
}

// ======================
// CAMBIO DE PISO
// ======================
function nextFloor() {
  floor++;
  floorNumber.textContent = floor;
  keysCollected = 0;
  gameContainer.style.background = randomGradient();
  spawnKey();
  spawnObstacle();
}

// ======================
// CREAR LLAVE
// ======================
function spawnKey() {
  const key = document.createElement('div');
  key.classList.add('key');
  key.style.left = `${Math.random() * (gameContainer.offsetWidth - 50)}px`;
  key.style.top = `${Math.random() * (gameContainer.offsetHeight - 50)}px`;
  
  key.addEventListener('click', () => {
    soundKey.play();
    score += 100;
    keysCollected++;
    scoreDisplay.textContent = score;
    createParticle(event.clientX, event.clientY);
    key.remove();
    
    if (keysCollected >= 1) {
      nextFloor();
    }
  });
  
  gameContainer.appendChild(key);
}

// ======================
// CREAR OBSTÁCULOS
// ======================
function spawnObstacle() {
  const obstacle = document.createElement('div');
  obstacle.classList.add('obstacle');
  obstacle.style.left = `${Math.random() * (gameContainer.offsetWidth - 50)}px`;
  obstacle.style.top = `${Math.random() * (gameContainer.offsetHeight - 50)}px`;
  
  setInterval(() => {
    obstacle.style.left = `${Math.random() * (gameContainer.offsetWidth - 50)}px`;
    obstacle.style.top = `${Math.random() * (gameContainer.offsetHeight - 50)}px`;
  }, 800);
  
  obstacle.addEventListener('mouseover', () => {
    soundDamage.play();
    score -= 50;
    scoreDisplay.textContent = score;
    if (score < 0) {
      gameOver();
    }
  });
  
  gameContainer.appendChild(obstacle);
}

// ======================
// FONDO ALEATORIO
// ======================
function randomGradient() {
  const colors = [
    '#ff4b1f, #1fddff',
    '#f83600, #f9d423',
    '#12c2e9, #c471ed, #f64f59',
    '#a1ffce, #faffd1',
    '#ffecd2, #fcb69f'
  ];
  const pick = colors[Math.floor(Math.random() * colors.length)];
  return `linear-gradient(45deg, ${pick})`;
}

// ======================
// TIMER Y JUEGO
// ======================
function startGame() {
  musicMain.play();
  floor = 1;
  score = 0;
  scoreDisplay.textContent = score;
  floorNumber.textContent = floor;
  spawnKey();
  spawnObstacle();
  
  timer = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      startFrenzy();
    }
  }, 1000);
}

function startFrenzy() {
  musicMain.pause();
  musicFrenzy.play();
  gameContainer.classList.add('frenzy');
  
  setTimeout(() => {
    musicFrenzy.pause();
    musicMain.play();
    timeLeft = 30;
    gameContainer.classList.remove('frenzy');
  }, 10000);
}

function gameOver() {
  isGameOver = true;
  clearInterval(timer);
  musicMain.pause();
  musicFrenzy.pause();
  soundVictory.play();
  alert('¡Juego Terminado! Puntuación final: ' + score);
}

// ======================
// INICIO AUTOMÁTICO
// ======================
startGame();
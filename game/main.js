const canvas = document.getElementById("game");
const context = canvas.getContext("2d");
const playerImage = new Image();
playerImage.src = "./Assets/player.png";

const playerSize = 64;
const player = { x: 0, y: 0 };
const movement = window.GameMovement.createController(canvas, player, playerSize);
let hasPosition = false;
let previousFrameTime = 0;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  if (!hasPosition) {
    player.x = (canvas.width - playerSize) / 2;
    player.y = (canvas.height - playerSize) / 2;
    hasPosition = true;
  }
  movement.keepPlayerInBounds();
  draw();
}

function draw() {
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingEnabled = false;
  if (playerImage.complete && playerImage.naturalWidth > 0) {
    context.drawImage(playerImage, player.x, player.y, playerSize, playerSize);
  }
}

function update(time) {
  const deltaTime = previousFrameTime
    ? Math.min((time - previousFrameTime) / 1000, 0.05)
    : 0;
  previousFrameTime = time;
  movement.update(deltaTime);
  draw();
  requestAnimationFrame(update);
}

window.addEventListener("resize", resize);
resize();
requestAnimationFrame(update);
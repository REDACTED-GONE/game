const canvas = document.getElementById("game");
const context = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const player = new window.GamePlayer(canvas);
let previousFrameTime = 0;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  player.keepInBounds();
  draw();
}

function draw() {
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  player.draw(context);
}

function update(time) {
  const deltaTime = previousFrameTime
    ? Math.min((time - previousFrameTime) / 1000, 0.05)
    : 0;
  previousFrameTime = time;
  player.update(deltaTime);
  draw();
  requestAnimationFrame(update);
}

window.addEventListener("resize", resize);
resize();
requestAnimationFrame(update);
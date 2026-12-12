const canvas = document.getElementById("game");
const context = canvas.getContext("2d");
const backgroundImage = new Image();
backgroundImage.src = "./Assets/temp_bg.avif";

const gameWindow = new window.GameWindow(canvas);
const player = new window.GamePlayer(canvas, gameWindow.scale);
let previousFrameTime = 0;

backgroundImage.addEventListener("error", () => {
  console.error("Failed to load background image:", backgroundImage.src);
});

function draw() {
  if (backgroundImage.complete && backgroundImage.naturalWidth > 0) {
    const scale = Math.max(
      canvas.width / backgroundImage.naturalWidth,
      canvas.height / backgroundImage.naturalHeight,
    );
    const width = backgroundImage.naturalWidth * scale;
    const height = backgroundImage.naturalHeight * scale;
    context.drawImage(
      backgroundImage,
      (canvas.width - width) / 2,
      (canvas.height - height) / 2,
      width,
      height,
    );
  } else {
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
  }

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

gameWindow.onResize((dimensions) => {
  player.resize(dimensions);
  draw();
});
requestAnimationFrame(update);
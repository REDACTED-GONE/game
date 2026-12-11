window.GamePlayer = class GamePlayer {
  constructor(canvas) {
    this.canvas = canvas;
    this.size = 64;
    this.speed = 240;
    this.x = (canvas.width - this.size) / 2;
    this.y = (canvas.height - this.size) / 2;
    this.image = new Image();
    this.image.src = "./Assets/player.png";
    this.pressedKeys = new Set();
    this.movementKeys = new Set(["w", "a", "s", "d"]);

    window.addEventListener("keydown", (event) => this.handleKeyDown(event));
    window.addEventListener("keyup", (event) => {
      this.pressedKeys.delete(event.key.toLowerCase());
    });
    window.addEventListener("blur", () => this.pressedKeys.clear());
  }

  handleKeyDown(event) {
    const key = event.key.toLowerCase();
    if (!this.movementKeys.has(key)) return;
    event.preventDefault();
    this.pressedKeys.add(key);
  }

  keepInBounds() {
    this.x = Math.max(0, Math.min(this.x, this.canvas.width - this.size));
    this.y = Math.max(0, Math.min(this.y, this.canvas.height - this.size));
  }

  update(deltaTime) {
    let horizontal =
      Number(this.pressedKeys.has("d")) - Number(this.pressedKeys.has("a"));
    let vertical =
      Number(this.pressedKeys.has("s")) - Number(this.pressedKeys.has("w"));
    const magnitude = Math.hypot(horizontal, vertical);

    if (magnitude === 0) return;

    horizontal /= magnitude;
    vertical /= magnitude;
    this.x += horizontal * this.speed * deltaTime;
    this.y += vertical * this.speed * deltaTime;
    this.keepInBounds();
  }

  draw(context) {
    context.imageSmoothingEnabled = false;
    if (this.image.complete && this.image.naturalWidth > 0) {
      context.drawImage(this.image, this.x, this.y, this.size, this.size);
    }
  }
};

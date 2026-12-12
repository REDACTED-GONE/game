window.GamePlayer = class GamePlayer {
  constructor(canvas, scale) {
    this.canvas = canvas;
    this.baseSize = 80;
    this.baseSpeed = 240;
    this.setScale(scale);
    this.x = (canvas.width - this.size) / 2;
    this.y = (canvas.height - this.size) / 2;
    this.keepInBounds();
    this.standingImage = this.loadImage("./Assets/Player/p_standing.png");
    this.walkingImage = this.loadImage("./Assets/Player/p_walking.png");
    this.shadowImage = this.loadImage("./Assets/Player/dropshadow.png");
    this.walkFrameWidth = 128;
    this.walkFrameHeight = 128;
    this.walkFrameCount = 4;
    this.spriteScale = 1.25;
    this.referenceFrameSize = 128;
    this.shadowBounds = { x: 40, y: 56, width: 52, height: 20 };
    this.walkFrameDuration = 0.24;
    this.walkFrame = 0;
    this.walkFrameTime = 0;
    this.isMoving = false;
    this.facingLeft = false;
    this.pressedKeys = new Set();
    this.movementKeys = new Set(["w", "a", "s", "d"]);

    window.addEventListener("keydown", (event) => this.handleKeyDown(event));
    window.addEventListener("keyup", (event) => {
      this.pressedKeys.delete(event.key.toLowerCase());
    });
    window.addEventListener("blur", () => this.pressedKeys.clear());
  }

  loadImage(source) {
    const image = new Image();
    image.addEventListener("error", () => {
      console.error(`Failed to load player image: ${source}`);
    });
    image.src = source;
    return image;
  }

  setScale(scale) {
    this.scale = scale;
    this.size = this.baseSize * this.scale;
    this.speed = this.baseSpeed * this.scale;
  }

  resize({ previousWidth, previousHeight, scale }) {
    const centerX = (this.x + this.size / 2) / previousWidth;
    const centerY = (this.y + this.size / 2) / previousHeight;
    this.setScale(scale);
    this.x = centerX * this.canvas.width - this.size / 2;
    this.y = centerY * this.canvas.height - this.size / 2;
    this.keepInBounds();
  }

  handleKeyDown(event) {
    const key = event.key.toLowerCase();
    if (!this.movementKeys.has(key)) return;
    event.preventDefault();
    this.pressedKeys.add(key);
  }

  keepInBounds() {
    const maxX = this.canvas.width - this.size;
    const maxY = this.canvas.height - this.size;
    this.x = Math.max(0, Math.min(Math.round(this.x * 100) / 100, maxX));
    this.y = Math.max(0, Math.min(Math.round(this.y * 100) / 100, maxY));
  }

  update(deltaTime) {
    let horizontal =
      Number(this.pressedKeys.has("d")) - Number(this.pressedKeys.has("a"));
    let vertical =
      Number(this.pressedKeys.has("s")) - Number(this.pressedKeys.has("w"));
    const magnitude = Math.hypot(horizontal, vertical);

    this.isMoving = magnitude > 0;
    if (!this.isMoving) {
      this.walkFrame = 1;
      this.walkFrameTime = 0;
      return;
    }

    if (horizontal !== 0) this.facingLeft = horizontal < 0;

    horizontal /= magnitude;
    vertical /= magnitude;
    this.x += horizontal * this.speed * deltaTime;
    this.y += vertical * this.speed * deltaTime;
    this.keepInBounds();

    this.walkFrameTime += deltaTime;
    while (this.walkFrameTime >= this.walkFrameDuration) {
      this.walkFrameTime -= this.walkFrameDuration;
      this.walkFrame = (this.walkFrame + 1) % this.walkFrameCount;
    }
  }

  draw(context) {
    context.imageSmoothingEnabled = false;
    if (this.shadowImage.complete && this.shadowImage.naturalWidth > 0) {
      const shadowWidth = this.size * 0.575;
      const shadowHeight =
        shadowWidth * (this.shadowBounds.height / this.shadowBounds.width);
      context.save();
      context.globalAlpha = 0.35;
      context.drawImage(
        this.shadowImage,
        this.shadowBounds.x,
        this.shadowBounds.y,
        this.shadowBounds.width,
        this.shadowBounds.height,
        this.x + (this.size - shadowWidth) / 2,
        this.y + this.size - shadowHeight / 2 - this.size * 0.05,
        shadowWidth,
        shadowHeight,
      );
      context.restore();
    }

    const walking =
      this.isMoving &&
      this.walkingImage.complete &&
      this.walkingImage.naturalWidth > 0;
    const image = walking ? this.walkingImage : this.standingImage;
    if (!image.complete || image.naturalWidth === 0) return;

    const sourceWidth = walking ? this.walkFrameWidth : image.naturalWidth;
    const sourceHeight = walking ? this.walkFrameHeight : image.naturalHeight;
    const spriteScale =
      (this.size / this.referenceFrameSize) * this.spriteScale;
    const destinationWidth = sourceWidth * spriteScale;
    const destinationHeight = sourceHeight * spriteScale;
    const destinationX = (this.size - destinationWidth) / 2;
    const destinationY = this.size - destinationHeight + this.size * 0.20;

    context.save();
    if (this.facingLeft) {
      context.translate(this.x + this.size, this.y);
      context.scale(-1, 1);
    } else {
      context.translate(this.x, this.y);
    }

    if (walking) {
      context.drawImage(
        image,
        0,
        this.walkFrame * this.walkFrameHeight,
        this.walkFrameWidth,
        this.walkFrameHeight,
        destinationX,
        destinationY,
        destinationWidth,
        destinationHeight,
      );
    } else {
      context.drawImage(
        image,
        destinationX,
        destinationY,
        destinationWidth,
        destinationHeight,
      );
    }
    context.restore();
  }
};

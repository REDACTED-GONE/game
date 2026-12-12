window.GameWindow = class GameWindow {
  constructor(canvas) {
    this.canvas = canvas;
    this.width = 0;
    this.height = 0;
    this.scale = 1;
    this.resizeListeners = new Set();

    window.addEventListener("resize", () => this.resize());
    this.resize();
  }

  onResize(listener) {
    this.resizeListeners.add(listener);
  }

  resize() {
    const previousWidth = this.width;
    const previousHeight = this.height;

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.scale = Math.max(this.height / 1080, 1);

    const dimensions = {
      width: this.width,
      height: this.height,
      previousWidth,
      previousHeight,
      scale: this.scale,
    };

    for (const listener of this.resizeListeners) {
      listener(dimensions);
    }
  }
};
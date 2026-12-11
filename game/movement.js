window.GameMovement = {
  createController(canvas, player, playerSize) {
    const playerSpeed = 240;
    const pressedKeys = new Set();
    const movementKeys = new Set(["w", "a", "s", "d"]);

    function keepPlayerInBounds() {
      player.x = Math.max(0, Math.min(player.x, canvas.width - playerSize));
      player.y = Math.max(0, Math.min(player.y, canvas.height - playerSize));
    }

    function update(deltaTime) {
      let horizontal =
        Number(pressedKeys.has("d")) - Number(pressedKeys.has("a"));
      let vertical =
        Number(pressedKeys.has("s")) - Number(pressedKeys.has("w"));
      const magnitude = Math.hypot(horizontal, vertical);

      if (magnitude === 0) return;

      horizontal /= magnitude;
      vertical /= magnitude;
      player.x += horizontal * playerSpeed * deltaTime;
      player.y += vertical * playerSpeed * deltaTime;
      keepPlayerInBounds();
    }

    window.addEventListener("keydown", (event) => {
      const key = event.key.toLowerCase();
      if (!movementKeys.has(key)) return;
      event.preventDefault();
      pressedKeys.add(key);
    });

    window.addEventListener("keyup", (event) => {
      pressedKeys.delete(event.key.toLowerCase());
    });
    window.addEventListener("blur", () => pressedKeys.clear());

    return { update, keepPlayerInBounds };
  },
};

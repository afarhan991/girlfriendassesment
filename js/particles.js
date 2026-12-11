export function createFloating(symbol, amount = 1) {

  for (let i = 0; i < amount; i++) {

    const el = document.createElement("div");

    el.className = "floating";

    el.textContent = symbol;

    el.style.left =
      Math.random() * 100 + "vw";

    el.style.bottom = "-35px";

    el.style.fontSize =
      (15 + Math.random() * 22) + "px";

    el.style.animationDuration =
      (4 + Math.random() * 4) + "s";

    document.body.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, 8500);

  }

}


// Automatic floating particles
setInterval(() => {

  const symbols = [
    "💗", "💕", "✨", "🌸", "💖"
  ];

  const random =
    symbols[Math.floor(Math.random() * symbols.length)];

  createFloating(random);

}, 850);

export function launchConfetti() {

  const pieces = [
    "💖", "💕", "💗",
    "✨", "🌸", "🎉"
  ];

  for (let i = 0; i < 65; i++) {

    setTimeout(() => {

      const el = document.createElement("div");

      el.className = "floating";

      el.textContent =
        pieces[Math.floor(Math.random() * pieces.length)];

      el.style.left =
        Math.random() * 100 + "vw";

      el.style.bottom = "-30px";

      el.style.fontSize =
        (18 + Math.random() * 24) + "px";

      el.style.animationDuration =
        (3 + Math.random() * 3) + "s";

      document.body.appendChild(el);

      setTimeout(() => {
        el.remove();
      }, 6500);

    }, i * 25);

  }

}

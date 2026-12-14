import { playButtonSound } from "./audio.js";
import { createFloating } from "./particles.js";

export function startQuestion(isOpen) {
  const noBtn = document.getElementById("noBtn");
  const noDodge = document.getElementById("noDodge");
  const yesBtn = document.getElementById("yesBtn");
  const buttonArea = document.getElementById("buttonArea");
  const counter = document.getElementById("counter");
  let escapes = 0;
  let lastEscape = 0;
  let lastTouch = -Infinity;

  const compactLayout = window.matchMedia("(max-width: 600px), (max-width: 820px) and (max-height: 480px)");

  function yesGrowth() {
    return Math.min(1 + escapes * .055, compactLayout.matches ? 1.12 : 1.75);
  }

  function moveNoButton(force = false) {
    const now = Date.now();
    if (!force && now - lastEscape < 180) return;

    const compact = compactLayout.matches;
    const scale = compact ? 1 : .96 + Math.random() * .08;
    const width = noBtn.offsetWidth;
    const height = noBtn.offsetHeight;
    const padding = 8;
    const minX = compact ? Math.ceil(buttonArea.clientWidth * .52) : padding;
    const maxX = buttonArea.clientWidth - width - padding;
    const maxY = buttonArea.clientHeight - height - padding;
    if (minX > maxX || maxY < padding) return;

    const grow = Math.min(1 + (escapes + 1) * .055, compact ? 1.12 : 1.75);
    const yes = {
      left: yesBtn.offsetLeft - yesBtn.offsetWidth * (grow - 1) / 2 - 7,
      right: yesBtn.offsetLeft + yesBtn.offsetWidth * (grow + 1) / 2 + 7,
      top: yesBtn.offsetTop - yesBtn.offsetHeight * (grow - 1) / 2 - 7,
      bottom: yesBtn.offsetTop + yesBtn.offsetHeight * (grow + 1) / 2 + 7
    };
    const extraX = width * (scale - 1) / 2;
    const extraY = height * (scale - 1) / 2;
    let destination;

    // Try the edges as a fallback in case there is little space around YES.
    const candidates = [];
    for (let i = 0; i < 12; i++) {
      candidates.push([minX + Math.random() * (maxX - minX), padding + Math.random() * (maxY - padding)]);
    }
    candidates.push([minX, padding], [maxX, padding], [minX, maxY], [maxX, maxY]);

    for (const [x, y] of candidates) {
      const overlapsYes = x - extraX < yes.right && x + width + extraX > yes.left &&
        y - extraY < yes.bottom && y + height + extraY > yes.top;
      if (overlapsYes) continue;
      const distance = Math.hypot(x - noDodge.offsetLeft, y - noDodge.offsetTop);
      if (!destination || distance > destination.distance) destination = { x, y, distance };
      if (distance > (compact ? 38 : 75)) break;
    }
    if (!destination || destination.distance < 12) return;

    lastEscape = now;
    noDodge.style.left = destination.x + "px";
    noDodge.style.top = destination.y + "px";
    noBtn.style.transform = `scale(${scale})`;
    showNoTaunt();

    escapes++;
    counter.textContent = `NO escape attempts: ${escapes} 😈`;
    yesBtn.style.transform = `scale(${yesGrowth()})`;
    createFloating("💨");
  }

  const noTaunt = document.getElementById("noTaunt");
  let tauntTimer = null;
  let tauntIndex = 0;
  const noTaunts = [
    "GAKENA! GAKENA! 😝",
    "EITSS, MELESET! 🤭",
    "HAMPIRRR… TAPI NGGAK! 💨",
    "NO-NO-NO, CATCH ME! 💗"
  ];

  function showNoTaunt() {
    if (!noTaunt) return;
    noTaunt.textContent = noTaunts[tauntIndex % noTaunts.length];
    tauntIndex++;
    noTaunt.classList.remove("show");
    // Restart the little pop animation on every near-catch.
    void noTaunt.offsetWidth;
    noTaunt.classList.add("show");
    window.clearTimeout(tauntTimer);
    tauntTimer = window.setTimeout(() => noTaunt.classList.remove("show"), 1050);
  }

  document.addEventListener("pointermove", (event) => {
    if (!isOpen() || event.pointerType !== "mouse") return;

    const rect = noBtn.getBoundingClientRect();
    const distance = Math.hypot(
      event.clientX - (rect.left + rect.width / 2),
      event.clientY - (rect.top + rect.height / 2)
    );
    if (distance < 105) moveNoButton();
  });

  noBtn.addEventListener("pointerdown", (event) => {
    if (!isOpen() || event.pointerType !== "touch" || !event.isPrimary) return;
    event.preventDefault();
    lastTouch = performance.now();
    void playButtonSound(noBtn);
    moveNoButton(true);
  });

  noBtn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isOpen()) return;
    if (event.detail > 0 && performance.now() - lastTouch < 700) return;
    void playButtonSound(noBtn);
    moveNoButton(true);
  });

  const resetButtonPosition = () => {
    noDodge.style.removeProperty("left");
    noDodge.style.removeProperty("top");
    yesBtn.style.transform = `scale(${yesGrowth()})`;
  };
  new ResizeObserver(resetButtonPosition).observe(buttonArea);
}

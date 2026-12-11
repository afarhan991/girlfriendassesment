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

  function moveNoButton(force = false) {
    const now = Date.now();

    if (!force && now - lastEscape < 180) return;

    lastEscape = now;

    const area = buttonArea.getBoundingClientRect();
    const btn = noBtn.getBoundingClientRect();

    const padding = 5;
    const gap = 12;
    const yesRect = yesBtn.getBoundingClientRect();
    const areaRect = area;
    const yesBox = {
      left: yesRect.left - areaRect.left - gap,
      right: yesRect.right - areaRect.left + gap,
      top: yesRect.top - areaRect.top - gap,
      bottom: yesRect.bottom - areaRect.top + gap
    };

    const maxX = Math.max(
      padding,
      area.width - btn.width - padding
    );

    const maxY = Math.max(
      padding,
      area.height - btn.height - padding
    );

    const oldX = noDodge.offsetLeft;
    const oldY = noDodge.offsetTop;

    let x = padding;
    let y = padding;
    let scale = 1;
    let rotation = 0;

    for (let i = 0; i < 24; i++) {
      // Keep the button playful, but avoid the harsh spinning/jumping effect.
      scale = 0.96 + Math.random() * 0.08;
      rotation = 0;
      const scaledWidth = noBtn.offsetWidth * scale;
      const scaledHeight = noBtn.offsetHeight * scale;
      const visualLeft = padding + Math.random() * Math.max(0, maxX - padding);
      const visualTop = padding + Math.random() * Math.max(0, maxY - padding);
      const candidate = {
        left: visualLeft - (scaledWidth - noBtn.offsetWidth) / 2,
        right: visualLeft + noBtn.offsetWidth + (scaledWidth - noBtn.offsetWidth) / 2,
        top: visualTop - (scaledHeight - noBtn.offsetHeight) / 2,
        bottom: visualTop + noBtn.offsetHeight + (scaledHeight - noBtn.offsetHeight) / 2
      };

      x = visualLeft;
      y = visualTop;

      const overlapsYes = candidate.left < yesBox.right &&
        candidate.right > yesBox.left &&
        candidate.top < yesBox.bottom &&
        candidate.bottom > yesBox.top;

      if (!overlapsYes && Math.hypot(x - oldX, y - oldY) > 75) break;
    }

    noDodge.style.left = x + "px";
    noDodge.style.top = y + "px";

    noBtn.style.transform = `scale(${scale})`;
    showNoTaunt();

    escapes++;

    counter.textContent =
      `NO escape attempts: ${escapes} 😈`;

    const yesScale = Math.min(
      1 + escapes * 0.055,
      1.75
    );

    yesBtn.style.transform = `scale(${yesScale})`;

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

    if (!isOpen()) return;

    const rect = noBtn.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distance = Math.hypot(
      event.clientX - centerX,
      event.clientY - centerY
    );

    if (distance < 105) {
      moveNoButton();
    }

  });

  noBtn.addEventListener("pointerdown", (event) => {
    if (!isOpen()) return;
    event.preventDefault();
    event.stopPropagation();

    // Keep the touch sequence attached to NO after it moves. Without capture,
    // mobile browsers can release the tap over YES and synthesize a YES click.
    if (event.pointerType === "touch" && noBtn.setPointerCapture) {
      noBtn.setPointerCapture(event.pointerId);
    }

    void playButtonSound(noBtn);
    moveNoButton(true);
  });

  noBtn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isOpen()) return;
    if (event.detail === 0) void playButtonSound(noBtn);
    moveNoButton(true);
  });
}

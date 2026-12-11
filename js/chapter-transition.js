const chapterTransition = document.getElementById("chapterTransition");
const chapterKicker = document.getElementById("chapterKicker");
const chapterTitle = document.getElementById("chapterTitle");
const chapterSubtitle = document.getElementById("chapterSubtitle");

export function playChapter({ kicker, title, subtitle, duration = 2300 }) {
  return new Promise((resolve) => {
    if (!chapterTransition) {
      resolve();
      return;
    }

    chapterKicker.textContent = kicker;
    chapterTitle.textContent = title;
    chapterSubtitle.textContent = subtitle;
    chapterTransition.classList.remove("chapter-out");
    chapterTransition.classList.add("chapter-in");
    chapterTransition.setAttribute("aria-hidden", "false");

    window.setTimeout(() => {
      chapterTransition.classList.remove("chapter-in");
      chapterTransition.classList.add("chapter-out");
      chapterTransition.setAttribute("aria-hidden", "true");
      window.setTimeout(resolve, 650);
    }, duration);
  });
}

import { startStory } from "./js/story.js";
import { startQuestion } from "./js/question.js?v=touch-2";
import { playChapter } from "./js/chapter-transition.js";
import { renderAnniversaryCalendar } from "./js/calendar.js";
import { startDatePlanner } from "./js/date-planner.js";
import { launchConfetti } from "./js/particles.js";
import { showFinaleNotes } from "./js/finale-notes.js";

const question = document.querySelector("main.card");
const yes = document.getElementById("yesBtn");
const celebration = document.getElementById("successScreen");
const startPlanner = document.getElementById("startDateChapter");
const dateSection = document.querySelector(".date-section");
const finale = document.getElementById("finale");
const finaleMessage = document.getElementById("finaleMessage");
const finaleCouple = document.getElementById("finaleCouple");
const again = document.getElementById("againBtn");

let screen = "story";

question.inert = true;
startStory(() => {
  screen = "question";
  question.inert = false;
  question.querySelector("h1").focus({ preventScroll: true });
});
startQuestion(() => screen === "question");
startDatePlanner({ isOpen: () => screen === "planner", onSent: showFinale });

yes.addEventListener("click", async () => {
  if (screen !== "question") return;
  screen = "celebration-transition";
  question.inert = true;
  renderAnniversaryCalendar(new Date());

  await playChapter({
    kicker: "CHAPTER 02 · THE ANSWER",
    title: "She said YES!",
    subtitle: "And his little pixel heart went boom boom. 💗",
    duration: 2600
  });

  screen = "celebration";
  celebration.style.display = "flex";
  celebration.classList.add("chapter-screen-enter");
  startPlanner.focus({ preventScroll: true });
  launchConfetti();
});

startPlanner.addEventListener("click", async () => {
  if (screen !== "celebration") return;
  screen = "planner-transition";
  startPlanner.disabled = true;

  await playChapter({
    kicker: "CHAPTER 03 · OUR LITTLE ADVENTURE",
    title: "Where should we go together?",
    subtitle: "The best memories are the ones we make side by side. ✨",
    duration: 2500
  });

  screen = "planner";
  startPlanner.hidden = true;
  dateSection.classList.add("chapter-visible");
  dateSection.querySelector("h2").focus({ preventScroll: true });
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  dateSection.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
});

async function showFinale() {
  if (screen !== "planner") return;
  screen = "finale-transition";
  celebration.inert = true;

  await playChapter({
    kicker: "CHAPTER 04 · IT'S A DATE",
    title: "Our little plan is official!",
    subtitle: "Two tiny pixels, one very happy adventure. 💞",
    duration: 2600
  });

  screen = "finale";
  celebration.style.display = "none";
  finale.hidden = false;
  finale.inert = false;

  const messageClosed = new Promise(resolve => {
    finaleMessage.addEventListener("close", resolve, { once: true });
  });
  finaleMessage.showModal();

  const walk = finaleCouple.getAnimations().find(animation => animation.animationName === "finaleWalk");
  await Promise.allSettled([messageClosed, walk?.finished]);
  again.hidden = false;
  showFinaleNotes();
}

again.addEventListener("click", () => window.location.reload());

export function startStory(onComplete) {
  const intro = document.getElementById("pixelIntro");
  const stage = document.getElementById("memoryStage");
  const placeLabel = document.getElementById("memoryLocation");
  const title = document.getElementById("memoryTitle");
  const description = document.getElementById("memoryDescription");
  const back = document.getElementById("memoryBack");
  const next = document.getElementById("memoryNext");
  const skip = document.getElementById("skipPixelIntro");
  const bubbles = stage.querySelectorAll(".memory-chat");
  const memories = [
    ["office", "OFFICE", "It started with a tumbler",
      "We were at a workshop together when you asked me to pick up the tumbler you'd left at the office.",
      "Bring it to the hotel →", ["I've got your tumbler.", "Thank you for getting it!"]],
    ["hotel", "HOTEL", "Special delivery!",
      "I brought your tumbler from the office to the hotel. After that, we started spending more time together.",
      "Grab a bite together →", ["Hey, here's your tumbler!", "You brought it all the way here! ♡"]],
    ["dinner", "HOTEL · RESTAURANT", "A table for two",
      "We ate together at the hotel. I loved getting a little more time with you over dinner.",
      "Head to Watsons →", ["Want to try mine?", "Only if you try mine!"]],
    ["watsons", "MALL · SHOPS", "A little skincare stop",
      "We walked through the mall and stopped at Watsons to pick up some skincare together.",
      "Get some Chagee →", ["Think we’ll find it here?", "Yep, let’s check this shelf."]],
    ["chagee", "FOOD COURT", "Two cups of tea",
      "We headed to Chagee for drinks. From delivering your tumbler to getting tea, my favorite part was getting to spend that time with you.",
      "Go to GBK →", ["What are you getting?", "Let’s try each other’s tea."]],
    ["softball", "GBK · SOFTBALL FIELD", "Side by side at GBK",
      "We went on a date at GBK and sat next to each other in the bleachers, watching people play softball.",
      "Walk to the bus stop →", ["That was a good hit!", "I like sitting here with you. ♡"]],
    ["walk-home", "GBK · AFTER THE GAME", "Walking to the bus stop",
      "After softball, I walked with you to the TransJakarta stop so I could take you home.",
      "Wait for the bus →", ["I'll ride with you.", "Then we get a little more time together. ♡"]],
    ["bus-board", "TRANSJAKARTA · PLATFORM", "Here comes our bus",
      "The bus pulled up, the doors opened, and we stepped on together.",
      "Find a seat together →", ["That's our bus!", "Come on, let's sit together."]],
    ["bus-ride", "TRANSJAKARTA · ON BOARD", "The ride home",
      "We sat side by side as Jakarta passed outside the window. When I said I wanted to ask you something, you made me laugh.",
      "Stay a little longer →", ["Can I ask you something?", "Is this about my tumbler again? ♡"]],
    ["bus-moment", "TRANSJAKARTA · ON BOARD", "A little longer",
      "The city lights slipped past the window. For a moment, we were quiet, sitting close enough for our shoulders to touch.",
      "Okay, ask me →", ["I wish this ride were a little longer.", "Me too. So, what did you want to ask? ♡"]]
  ];
  let current = 0;

  function showMemory(index) {
    current = index;
    const [scene, place, heading, story, action, [boyLine, girlLine]] = memories[index];
    stage.dataset.memory = scene;
    placeLabel.textContent = place;
    title.textContent = heading;
    description.textContent = story;
    next.textContent = action;
    back.disabled = index === 0;
    for (const bubble of bubbles) {
      bubble.textContent = bubble.dataset.speaker === "boy" ? boyLine : girlLine;
      for (const animation of bubble.getAnimations()) animation.currentTime = 0;
    }
  }

  function finishIntro() {
    if (intro.inert) return;
    intro.inert = true;
    intro.classList.add("pixel-intro-exit");
    document.body.classList.add("pixel-intro-finished");
    onComplete();
    window.setTimeout(() => intro.remove(), 1100);
  }

  back.addEventListener("click", () => showMemory(current - 1));
  next.addEventListener("click", () => {
    if (current === memories.length - 1) finishIntro();
    else showMemory(current + 1);
  });
  skip.addEventListener("click", finishIntro);
}

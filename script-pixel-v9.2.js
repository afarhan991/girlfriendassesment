/* =====================================
   PIXEL-ART INTRO
===================================== */
(() => {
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
    document.querySelector("main.card h1").focus({ preventScroll: true });
    window.setTimeout(() => intro.remove(), 1100);
  }

  back.addEventListener("click", () => showMemory(current - 1));
  next.addEventListener("click", () => {
    if (current === memories.length - 1) finishIntro();
    else showMemory(current + 1);
  });
  skip.addEventListener("click", finishIntro);
})();


/* =====================================
   PIXEL STORY CHAPTER TRANSITIONS
===================================== */
const chapterTransition = document.getElementById("chapterTransition");
const chapterKicker = document.getElementById("chapterKicker");
const chapterTitle = document.getElementById("chapterTitle");
const chapterSubtitle = document.getElementById("chapterSubtitle");

function playChapter({ kicker, title, subtitle, duration = 2300 }) {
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


/* =====================================
   ELEMENTS & VARIABLES
===================================== */

/*
  EMAILJS CONFIGURATION
  Isi tiga nilai ini dari dashboard EmailJS:
  1. publicKey  : Account > General > Public Key
  2. serviceId  : Email Services
  3. templateId: Email Templates

  Di template EmailJS:
  - To Email: {{to_email}}
  - Subject: It's a Date!! <3
  - Content/body HTML: paste email-template-pixel.html into the EmailJS editor.
    The existing {{message}} body also works as a plain-text fallback.
*/
const EMAILJS_PUBLIC_KEY = "uvb65z9Pvdn9NtYcE";
const EMAILJS_SERVICE_ID = "service_kkqsp0t";
const EMAILJS_TEMPLATE_ID = "template_gfpzyeq";

const noBtn = document.getElementById("noBtn");
const noDodge = document.getElementById("noDodge");
const yesBtn = document.getElementById("yesBtn");
const buttonArea = document.getElementById("buttonArea");
const counter = document.getElementById("counter");
const successScreen = document.getElementById("successScreen");
const musicBtn = document.getElementById("musicBtn");
const againBtn = document.getElementById("againBtn");

let escapes = 0;
let lastEscape = 0;
let selectedDateOption = null;
let isSendingDate = false;
let hasSentDate = false;

/* =====================================
   NO BUTTON ESCAPE
===================================== */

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

  if (!finale.hidden || successScreen.style.display === "flex") return;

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
  if (event.detail === 0) void playButtonSound(noBtn);
  moveNoButton(true);
});


/* =====================================
   YES BUTTON
===================================== */

yesBtn.addEventListener("click", async () => {

  const clickedAt = new Date();

  renderAnniversaryCalendar(clickedAt);

  await playChapter({
    kicker: "CHAPTER 02 · THE ANSWER",
    title: "She said YES!",
    subtitle: "And his little pixel heart went boom boom. 💗",
    duration: 2600
  });

  successScreen.style.display = "flex";
  successScreen.classList.add("chapter-screen-enter");
  launchConfetti();

});


/* =====================================
   ANNIVERSARY CALENDAR
===================================== */

function renderAnniversaryCalendar(date) {

  const calendar =
    document.getElementById("anniversaryCalendar");

  const anniversaryDate =
    document.getElementById("anniversaryDate");

  if (!calendar || !anniversaryDate) return;

  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();

  anniversaryDate.textContent =
    date.toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  calendar.innerHTML = "";

  const monthTitle = document.createElement("div");

  monthTitle.className = "calendar-month";

  monthTitle.textContent =
    date.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric"
    });

  calendar.appendChild(monthTitle);

  const grid = document.createElement("div");

  grid.className = "calendar-grid";

  const weekdays = [
    "SUN", "MON", "TUE",
    "WED", "THU", "FRI", "SAT"
  ];

  weekdays.forEach(name => {

    const el = document.createElement("div");

    el.className = "calendar-day weekday";
    el.textContent = name;

    grid.appendChild(el);

  });

  const firstDay = new Date(
    year,
    month,
    1
  ).getDay();

  const totalDays = new Date(
    year,
    month + 1,
    0
  ).getDate();

  // Empty spaces
  for (let i = 0; i < firstDay; i++) {

    grid.appendChild(
      document.createElement("div")
    );

  }

  // Generate dates
  for (let i = 1; i <= totalDays; i++) {

    const el = document.createElement("div");

    el.className = "calendar-day";
    el.textContent = i;

    if (i === day) {

      el.classList.add("special-day");

      el.title = "The day you said YES! 💗";

    }

    grid.appendChild(el);

  }

  calendar.appendChild(grid);

}


/* =====================================
   DATE INVITATION ELEMENTS
===================================== */

const dateOptions =
  document.querySelectorAll(".date-option");

const confirmDateBtn =
  document.getElementById("confirmDateBtn");

const dateForm =
  document.getElementById("dateForm");
const dateOptionError = document.getElementById("dateOptionError");

const startDateChapter = document.getElementById("startDateChapter");
const dateSection = document.querySelector(".date-section");

if (startDateChapter && dateSection) {
  startDateChapter.addEventListener("click", async () => {
    startDateChapter.disabled = true;
    await playChapter({
      kicker: "CHAPTER 03 · OUR LITTLE ADVENTURE",
      title: "Where should we go together?",
      subtitle: "The best memories are the ones we make side by side. ✨",
      duration: 2500
    });
    startDateChapter.hidden = true;
    dateSection.classList.add("chapter-visible");
    dateSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

const dateResult =
  document.getElementById("dateResult");

const finale = document.getElementById("finale");
const finaleMessage = document.getElementById("finaleMessage");
const finaleCouple = document.getElementById("finaleCouple");

async function showFinale() {
  successScreen.style.display = "none";
  document.querySelector("main.card").inert = true;
  finale.hidden = false;
  finale.inert = false;
  const messageClosed = new Promise(resolve => {
    finaleMessage.addEventListener("close", resolve, { once: true });
  });
  finaleMessage.showModal();

  const walk = finaleCouple.getAnimations().find(animation => animation.animationName === "finaleWalk");
  await Promise.allSettled([messageClosed, walk?.finished]);
  againBtn.hidden = false;
  againBtn.focus({ preventScroll: true });
}

againBtn.addEventListener("click", () => window.location.reload());

const dateInput =
  document.getElementById("dateInput");

const timeInput =
  document.getElementById("timeInput");

const emailInput =
  document.getElementById("emailInput");


/* =====================================
   DATE PICKER MINIMUM DATE
===================================== */

function getLocalDateString(date = new Date()) {

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;

}

dateInput.min = getLocalDateString();


/* =====================================
   DATE LOCATION SELECTION
===================================== */

dateOptions.forEach(option => {

  option.addEventListener("click", () => {

    dateOptions.forEach(item => {
      item.classList.remove("selected");
    });

    option.classList.add("selected");

    selectedDateOption = option.dataset.value;

    dateOptionError.hidden = true;
    dateResult.textContent = "";

  });

});


/* =====================================
   DATE & TIME VALIDATION
===================================== */

function updateConfirmButton() {
  confirmDateBtn.disabled = isSendingDate || hasSentDate;
}

dateForm.addEventListener("input", () => {
  dateResult.textContent = "";
});


/* =====================================
   DATE FORM SUBMISSION + EMAILJS
===================================== */

dateForm.addEventListener("submit", async (event) => {

  event.preventDefault();

  if (isSendingDate || hasSentDate) return;
  if (!selectedDateOption) {
    dateOptionError.hidden = false;
    dateOptions[0]?.focus();
    return;
  }

  dateInput.min = getLocalDateString();
  if (!dateForm.reportValidity()) return;

  isSendingDate = true;
  updateConfirmButton();
  setDateFieldsDisabled(true);
  confirmDateBtn.textContent = "Sending our little plan...";

  const selectedDate = new Date(dateInput.value + "T00:00:00");

  const formattedDate = selectedDate.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const [hours, minutes] = timeInput.value.split(":");
  const formattedTime = new Date(
    2000, 0, 1, Number(hours), Number(minutes)
  ).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });

  // Keep the invitation wording exactly as requested.
  const message =
    `Hiiii youuu!! <3\n\n` +
    `Sooo... I guess we're officially going on a date?! HEHE :)\n\n` +
    `Here's our little plan:\n\n` +
    `* The plan: ${selectedDateOption}\n` +
    `* The day: ${formattedDate}\n` +
    `* The time: ${formattedTime}\n\n` +
    `No backing out nowww! :p\n\n` +
    `You better be ready, because I'm claiming some quality time with you. Hehe.\n\n` +
    `See you, date partnerrr!\n` +
    `Can't wait <3`;

  // Show a sending status while EmailJS processes the request.
  dateResult.textContent = "Sending our little date plan to your inbox...";

  try {
    if (
      !window.emailjs ||
      EMAILJS_PUBLIC_KEY === "YOUR_EMAILJS_PUBLIC_KEY" ||
      EMAILJS_SERVICE_ID === "YOUR_EMAILJS_SERVICE_ID" ||
      EMAILJS_TEMPLATE_ID === "YOUR_EMAILJS_TEMPLATE_ID"
    ) {
      throw new Error("EmailJS is unavailable or its configuration is incomplete.");
    }

    // Initialize with the EmailJS public key.
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_email: emailInput.value.trim(),
        subject: "It's a Date!! <3",
        message: message,
        selected_date_option: selectedDateOption,
        formatted_date: formattedDate,
        formatted_time: formattedTime
      }
    );

    hasSentDate = true;

  } catch (error) {
    console.error("Email sending failed:", error);
    dateResult.textContent =
      "Oops! The email couldn't be sent just yet. Please check the email address or try again in a moment.";
  } finally {
    isSendingDate = false;
    confirmDateBtn.textContent = hasSentDate ? "Sent! 💌" : "This one! 💗";
    setDateFieldsDisabled(hasSentDate);
    updateConfirmButton();
  }

  if (hasSentDate) {
    await playChapter({
      kicker: "CHAPTER 04 · IT'S A DATE",
      title: "Our little plan is official!",
      subtitle: "Two tiny pixels, one very happy adventure. 💞",
      duration: 2600
    });
    await showFinale();
  }
});

function setDateFieldsDisabled(disabled) {
  dateOptions.forEach(option => {
    option.disabled = disabled;
  });
  dateInput.disabled = disabled;
  timeInput.disabled = disabled;
  emailInput.disabled = disabled;
}

/* =====================================
   FLOATING PARTICLES
===================================== */

function createFloating(symbol, amount = 1) {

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


/* =====================================
   BACKGROUND MUSIC
===================================== */

let audioContext = null;
let musicTimer = null;
let soundtrack = "pixel";
const melody = [72, 76, 79, null, 81, 79, 76, 74, 72, 76, 84, 81, 79, 74, 76, null];
const bass = [48, 53, 45, 55];

function playNote(context, pitch, startTime, duration, volume) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "triangle";
  oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
  gain.gain.setValueAtTime(.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + .025);
  gain.gain.exponentialRampToValueAtTime(.0001, startTime + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + .03);
}

function melodyLoop() {
  if (soundtrack !== "pixel" || audioContext?.state !== "running") {
    musicTimer = null;
    return;
  }

  const start = audioContext.currentTime + .05;
  const beat = .26;
  melody.forEach((note, index) => {
    if (note !== null) playNote(audioContext, note, start + index * beat, beat * .86, .043);
  });
  bass.forEach((note, index) => {
    const chordStart = start + index * 4 * beat;
    playNote(audioContext, note, chordStart, beat * 1.7, .035);
    playNote(audioContext, note + 7, chordStart + 2 * beat, beat * 1.5, .022);
  });

  musicTimer = setTimeout(melodyLoop, melody.length * beat * 1000);
}

async function getRunningAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;

  try {
    const context = audioContext ??= new AudioContextClass();
    if (context.state !== "running") await context.resume();
    return audioContext === context && context.state === "running" ? context : null;
  } catch {
    return null;
  }
}

async function startBackgroundMusic() {
  if (soundtrack !== "pixel") return;
  const context = await getRunningAudioContext();
  if (context && audioContext === context && musicTimer === null) melodyLoop();
}

async function playButtonSound(button) {
  if (soundtrack === "silent") return;
  const context = await getRunningAudioContext();
  if (!context || audioContext !== context || soundtrack === "silent") return;

  const start = context.currentTime + .01;
  if (button === yesBtn) {
    playNote(context, 76, start, .12, .055);
    playNote(context, 79, start + .055, .14, .055);
    playNote(context, 84, start + .12, .22, .05);
  } else if (button === noBtn) {
    playNote(context, 81, start, .075, .045);
    playNote(context, 69, start + .045, .11, .038);
  } else {
    playNote(context, 79, start, .09, .04);
  }
}

function stopBackgroundMusic() {
  clearTimeout(musicTimer);
  musicTimer = null;
  const context = audioContext;
  audioContext = null;
  if (context && context.state !== "closed") void context.close().catch(() => {});
}

const musicPanel = document.getElementById("musicPanel");
const spotifyPlayer = document.getElementById("spotifyPlayer");
const backgroundMusicBtn = document.getElementById("backgroundMusicBtn");
const spotifyMusicBtn = document.getElementById("spotifyMusicBtn");
const musicTrackTitle = document.getElementById("musicTrackTitle");
const musicTrackArtist = document.getElementById("musicTrackArtist");
const musicTrackCount = document.getElementById("musicTrackCount");
const musicSelect = document.getElementById("musicSelect");
const hideMusicBtn = document.getElementById("hideMusicBtn");
const prevTrackBtn = document.getElementById("prevTrackBtn");
const nextTrackBtn = document.getElementById("nextTrackBtn");

// Spotify's official embeds keep the music licensed and playable in-browser.
const playlistTracks = [
  {
    title: "Cupid (Twin Ver.)",
    artist: "FIFTY FIFTY",
    type: "track",
    id: "7FbrGaHYVDmfr7KoLIZnQ7"
  },
  {
    title: "MALU MALU",
    artist: "dia, INDAHKUS",
    type: "track",
    id: "4nx5dujfgjriMeQg1OWMsp"
  },
  {
    title: "Metafora Berpelukan",
    artist: "Dongker",
    type: "track",
    id: "4sO6fCMER2FByNbcUnKkOS"
  },
  {
    title: "Viral Hits Indonesia",
    artist: "Spotify Playlist · updated picks",
    type: "playlist",
    id: "37i9dQZEVXbObFQZ3JLcXt"
  }
];

let currentTrackIndex = 0;

function renderPlaylistTrack(index) {
  currentTrackIndex = (index + playlistTracks.length) % playlistTracks.length;
  const track = playlistTracks[currentTrackIndex];
  const embedType = track.type === "playlist" ? "playlist" : "track";
  const embedUrl = `https://open.spotify.com/embed/${embedType}/${track.id}?utm_source=generator&theme=0`;
  if (soundtrack === "spotify" && spotifyPlayer.src !== embedUrl) spotifyPlayer.src = embedUrl;
  spotifyPlayer.title = `${track.title} by ${track.artist} on Spotify`;
  spotifyPlayer.height = track.type === "playlist" ? "352" : "152";
  musicTrackTitle.textContent = track.title;
  musicTrackArtist.textContent = track.artist;
  musicTrackCount.textContent = `${String(currentTrackIndex + 1).padStart(2, "0")} / ${String(playlistTracks.length).padStart(2, "0")}`;
  musicSelect.value = String(currentTrackIndex);
}

function selectSpotifyTrack(index) {
  soundtrack = "spotify";
  stopBackgroundMusic();
  backgroundMusicBtn.setAttribute("aria-pressed", "false");
  spotifyPlayer.hidden = false;
  spotifyMusicBtn.hidden = true;
  renderPlaylistTrack(index);
}

function setMusicPanelOpen(isOpen) {
  musicPanel.classList.toggle("show", isOpen);
  musicBtn.setAttribute("aria-expanded", String(isOpen));
  musicPanel.setAttribute("aria-hidden", String(!isOpen));
  musicBtn.textContent = isOpen ? "♫ Hide playlist" : "♫ Our little playlist";
}

musicBtn.addEventListener("click", () => {
  setMusicPanelOpen(!musicPanel.classList.contains("show"));
});

hideMusicBtn.addEventListener("click", () => setMusicPanelOpen(false));
spotifyMusicBtn.addEventListener("click", () => selectSpotifyTrack(currentTrackIndex));
prevTrackBtn.addEventListener("click", () => selectSpotifyTrack(currentTrackIndex - 1));
nextTrackBtn.addEventListener("click", () => selectSpotifyTrack(currentTrackIndex + 1));
musicSelect.addEventListener("change", (event) => selectSpotifyTrack(Number(event.target.value)));
backgroundMusicBtn.addEventListener("click", () => {
  if (soundtrack === "pixel") {
    soundtrack = "silent";
    stopBackgroundMusic();
  } else {
    soundtrack = "pixel";
    spotifyPlayer.hidden = true;
    spotifyPlayer.removeAttribute("src");
    spotifyMusicBtn.hidden = false;
    void startBackgroundMusic();
  }
  backgroundMusicBtn.setAttribute("aria-pressed", String(soundtrack === "pixel"));
});
renderPlaylistTrack(0);

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) void playButtonSound(button);
});

for (const eventName of ["click", "keydown"]) {
  window.addEventListener(eventName, () => {
    if (musicTimer === null) void startBackgroundMusic();
  });
}
void startBackgroundMusic();


/* =====================================
   CONFETTI
===================================== */

function launchConfetti() {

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

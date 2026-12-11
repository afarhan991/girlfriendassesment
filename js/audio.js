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

export async function playButtonSound(button) {
  if (soundtrack === "silent") return;
  const context = await getRunningAudioContext();
  if (!context || audioContext !== context || soundtrack === "silent") return;

  const start = context.currentTime + .01;
  if (button.id === "yesBtn") {
    playNote(context, 76, start, .12, .055);
    playNote(context, 79, start + .055, .14, .055);
    playNote(context, 84, start + .12, .22, .05);
  } else if (button.id === "noBtn") {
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

const musicBtn = document.getElementById("musicBtn");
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
  const button = event.target instanceof Element && event.target.closest("button");
  if (button) void playButtonSound(button);
});

for (const eventName of ["click", "keydown"]) {
  window.addEventListener(eventName, () => {
    if (musicTimer === null) void startBackgroundMusic();
  });
}
void startBackgroundMusic();

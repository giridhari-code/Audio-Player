let songs = [];
let currentSongIndex = 0;
const audio = new Audio();

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const coverPlaceholder = document.getElementById("cover-placeholder");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");

// Fetch song list
fetch("/songs")
  .then(res => res.json())
  .then(data => {
    songs = data;
    loadSong(currentSongIndex);
  });

function loadSong(index) {
  const song = songs[index];
  audio.src = `/songs/${song}`;

  title.textContent = song.replace(".mp3", "");
  artist.textContent = "Unknown Artist";

  // Cover image check
  const coverPath = `/covers/${song.replace(".mp3", ".jpg")}`;
  fetch(coverPath)
    .then(res => {
      if (res.ok) {
        cover.src = coverPath;
        cover.classList.remove("hidden");
        coverPlaceholder.classList.add("hidden");
      } else {
        cover.classList.add("hidden");
        coverPlaceholder.classList.remove("hidden");
      }
    });
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸";
  } else {
    audio.pause();
    playBtn.textContent = "▶";
  }
});

prevBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
  audio.play();
  playBtn.textContent = "⏸";
});

nextBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(currentSongIndex);
  audio.play();
  playBtn.textContent = "⏸";
});

// Progress bar update
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

audio.addEventListener("ended", () => {
  nextBtn.click();
});

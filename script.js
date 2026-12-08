const welcomeScreen = document.getElementById("welcomeScreen");
const enterUniverse = document.getElementById("enterUniverse");

enterUniverse.addEventListener("click", () => {
  welcomeScreen.classList.add("dismissed");
  document.body.classList.remove("locked");
  window.setTimeout(() => welcomeScreen.remove(), 950);
});

const music = document.getElementById("backgroundMusic");
const toggle = document.getElementById("musicToggle");
const label = document.getElementById("musicLabel");
let playing = false;

toggle.addEventListener("click", async () => {
  try {
    if (playing) {
      music.pause();
      playing = false;
      label.textContent = "Music off";
      return;
    }
    await music.play();
    playing = true;
    label.textContent = "Music on";
  } catch {
    label.textContent = "Add your song";
    window.setTimeout(() => {
      if (!playing) label.textContent = "Music off";
    }, 2200);
  }
});

music.addEventListener("ended", () => {
  playing = false;
  label.textContent = "Music off";
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

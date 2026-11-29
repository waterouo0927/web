const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const siteBgm = document.querySelector("#site-bgm");
const musicToggle = document.querySelector("#music-toggle");
const musicLabel = musicToggle.querySelector(".music-label");

siteBgm.volume = 0.35;
siteBgm.play().catch(() => {
  musicToggle.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "MUSIC OFF";
  const startBgm = () => {
    siteBgm.play();
    musicToggle.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "MUSIC ON";
    document.removeEventListener("pointerdown", startBgm);
    document.removeEventListener("keydown", startBgm);
  };
  document.addEventListener("pointerdown", startBgm);
  document.addEventListener("keydown", startBgm);
});

musicToggle.addEventListener("click", () => {
  if (siteBgm.paused) {
    siteBgm.play();
    musicToggle.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "MUSIC ON";
  } else {
    siteBgm.pause();
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "MUSIC OFF";
  }
});

const codecButton = document.querySelector(".codec .btn");
const codecMessage = document.querySelector(".codec .typing");

codecButton.addEventListener("click", () => {
  document.querySelector(".codec .portrait").src = "images/snake.jpg";
  codecMessage.textContent = "Loud and clear octagon.";
  codecButton.textContent = "已接收";
  codecButton.disabled = true;
});

const guestbookForm = document.querySelector("#guestbook-form");
const guestbookFeed = document.querySelector("#guestbook-feed");

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

guestbookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(guestbookForm);
  const entry = document.createElement("article");
  entry.className = "guestbook-entry";
  entry.innerHTML = `
    <div class="entry-meta">
      <strong>${escapeHtml(String(data.get("nickname")))}</strong>
      <span>${escapeHtml(String(data.get("stage")))}</span>
    </div>
    <p>${escapeHtml(String(data.get("message")))}</p>
    <small>${escapeHtml(String(data.get("favorite")))}</small>
  `;
  guestbookFeed.prepend(entry);
  guestbookForm.reset();
});

const packages = [
  {
    title: "Individual online lesson",
    level: "One lesson at a time",
    description: "Choose a 50-minute lesson for $25 or a 90-minute lesson for $45. A live, one-to-one session shaped around your goals.",
    button: "View lesson options",
    url: "https://theschmutz.gumroad.com/l/saybuddo-english-lesson"
  },
  {
    title: "5 × 50-minute lessons",
    level: "Monthly lesson plan",
    description: "Five private 50-minute online English lessons each month. $125 per month, billed monthly.",
    button: "Choose this plan",
    url: "https://theschmutz.gumroad.com/l/saybuddo-5x50-monthly"
  },
  {
    title: "5 × 90-minute lessons",
    level: "Monthly lesson plan",
    description: "Five private 90-minute online English lessons each month. $225 per month, billed monthly.",
    button: "Choose this plan",
    url: "https://theschmutz.gumroad.com/l/saybuddo-5x90-monthly"
  }
];

const packageGrid = document.querySelector("#package-grid");

for (const item of packages) {
  const card = document.createElement("article");
  card.className = "package-card";

  const level = document.createElement("span");
  level.className = "package-level";
  level.textContent = item.level;

  const title = document.createElement("h3");
  title.textContent = item.title;

  const description = document.createElement("p");
  description.textContent = item.description;

  const button = document.createElement("a");
  button.className = "button package-button";
  button.textContent = item.button || "View on Gumroad";

  if (item.url) {
    button.href = item.url;
    button.target = "_blank";
    button.rel = "noopener noreferrer";
  } else {
    button.setAttribute("aria-disabled", "true");
    button.addEventListener("click", event => event.preventDefault());
  }

  card.append(level, title, description, button);
  packageGrid.append(card);
}

document.querySelector("#year").textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll("[data-scroll-target]").forEach(link => {
  link.addEventListener("click", event => {
    const target = document.getElementById(link.dataset.scrollTarget);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
  });
});

const introVideo = document.querySelector("#justin-intro-video");
const videoToggle = document.querySelector(".video-toggle");

if (introVideo && videoToggle) {
  const icon = videoToggle.querySelector(".material-symbols-outlined");

  const syncVideoToggle = () => {
    const isPlaying = !introVideo.paused && !introVideo.ended;
    icon.textContent = isPlaying ? "play_pause" : "play_circle";
    videoToggle.setAttribute("aria-label", `${isPlaying ? "Pause" : "Play"} introduction video`);
    videoToggle.hidden = isPlaying;
  };

  videoToggle.addEventListener("click", async () => {
    if (introVideo.paused || introVideo.ended) {
      try {
        await introVideo.play();
      } catch {
        syncVideoToggle();
      }
    } else {
      introVideo.pause();
    }
  });

  introVideo.addEventListener("play", syncVideoToggle);
  introVideo.addEventListener("pause", syncVideoToggle);
  introVideo.addEventListener("ended", syncVideoToggle);
  syncVideoToggle();
}

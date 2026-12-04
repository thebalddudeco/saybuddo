const packages = [
  {
    title: "Beginner English",
    level: "Starting out",
    description: "Friendly practice to help you get comfortable using English.",
    url: ""
  },
  {
    title: "Intermediate English",
    level: "Building confidence",
    description: "Supportive conversation practice for sharing ideas with more ease.",
    url: ""
  },
  {
    title: "Advanced English",
    level: "Ready for more",
    description: "Personal English practice shaped around the goals you want to reach.",
    url: ""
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
  button.textContent = item.url ? "View on Gumroad" : "Gumroad link coming soon";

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

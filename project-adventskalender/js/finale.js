/**
 * Festliches Finale-Overlay für Türchen 24.
 */

const FINALE_BAUBLE_COLORS = ["#e8b64c", "#c94f4f", "#5b8fd6", "#6fcf97", "#f5d78a"];
const FINALE_BAUBLE_COUNT = 26;

function createBaubles() {
  const container = document.createElement("div");
  container.className = "finale__baubles";
  container.setAttribute("aria-hidden", "true");

  for (let i = 0; i < FINALE_BAUBLE_COUNT; i += 1) {
    const bauble = document.createElement("span");
    bauble.className = "finale__bauble";
    bauble.style.left = Math.random() * 100 + "%";
    bauble.style.background = FINALE_BAUBLE_COLORS[i % FINALE_BAUBLE_COLORS.length];
    bauble.style.animationDuration = 6 + Math.random() * 7 + "s";
    bauble.style.animationDelay = -Math.random() * 10 + "s";
    bauble.style.width = bauble.style.height = 10 + Math.random() * 10 + "px";
    container.appendChild(bauble);
  }

  return container;
}

function openFinale(onClose) {
  const existing = document.getElementById("finale");
  if (existing) {
    existing.hidden = false;
    return;
  }

  const overlay = document.createElement("div");
  overlay.id = "finale";
  overlay.className = "finale";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "finale-greeting");

  overlay.appendChild(createBaubles());

  const content = document.createElement("div");
  content.className = "finale__content";

  const tree = document.createElement("div");
  tree.className = "finale__tree";
  tree.setAttribute("aria-hidden", "true");

  const star = document.createElement("span");
  star.className = "finale__star";
  star.textContent = "★";

  const trunk = document.createElement("span");
  trunk.className = "finale__trunk";

  tree.appendChild(star);
  tree.appendChild(trunk);

  const greeting = document.createElement("h2");
  greeting.id = "finale-greeting";
  greeting.className = "finale__greeting";
  greeting.textContent = "Frohe Weihnachten!";

  const subline = document.createElement("p");
  subline.className = "finale__subline";
  subline.textContent = "Du hast alle 24 Türchen geöffnet. Genieße die Festtage — und bis zum nächsten Advent!";

  const close = document.createElement("button");
  close.type = "button";
  close.className = "primary-button finale__close";
  close.textContent = "Zurück zum Kalender";
  close.addEventListener("click", function () {
    overlay.hidden = true;
    if (onClose) {
      onClose();
    }
  });

  content.appendChild(tree);
  content.appendChild(greeting);
  content.appendChild(subline);
  content.appendChild(close);
  overlay.appendChild(content);

  document.body.appendChild(overlay);
  close.focus();
}

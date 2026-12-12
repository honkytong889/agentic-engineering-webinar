/**
 * Mini-Games. Jedes Spiel bekommt die Aufgabe und einen Callback,
 * der mit true (gelöst) oder false (nicht gelöst) aufgerufen wird.
 */

function renderGame(question, onResult, onAttempt) {
  switch (question.type) {
    case "mc":
      return renderMultipleChoice(question, onResult, onAttempt);
    default:
      throw new Error("Unbekannter Aufgabentyp: " + question.type);
  }
}

function renderMultipleChoice(question, onResult, onAttempt) {
  const wrapper = document.createElement("div");
  wrapper.className = "game";

  const options = document.createElement("div");
  options.className = "options";
  options.setAttribute("role", "group");
  options.setAttribute("aria-label", "Antwortmöglichkeiten");

  const buttons = [];

  question.options.forEach(function (label, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = label;
    button.addEventListener("click", function () {
      if (onAttempt) {
        onAttempt();
      }
      const isCorrect = index === question.correctIndex;
      if (isCorrect) {
        buttons.forEach(function (other, otherIndex) {
          other.disabled = true;
          if (otherIndex === question.correctIndex) {
            other.classList.add("option--correct");
          }
        });
        onResult(true);
        return;
      }

      // Falsch: kurz markieren, dann erneuten Versuch ermöglichen.
      button.classList.add("option--wrong");
      buttons.forEach(function (other) {
        other.disabled = true;
      });
      onResult(false);
      window.setTimeout(function () {
        buttons.forEach(function (other) {
          other.disabled = false;
          other.classList.remove("option--wrong");
        });
      }, 900);
    });
    buttons.push(button);
    options.appendChild(button);
  });

  wrapper.appendChild(options);
  return wrapper;
}

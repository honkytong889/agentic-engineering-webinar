/**
 * Mini-Games. Jedes Spiel bekommt die Aufgabe und Callbacks:
 * onResult(true|false) meldet gelöst/nicht gelöst, onAttempt() setzt die
 * Rückmeldung zurück. Rückgabe ist das DOM-Element des Spiels.
 */

function renderGame(question, onResult, onAttempt) {
  switch (question.type) {
    case "mc":
      return renderMultipleChoice(question, onResult, onAttempt);
    case "text":
      return renderTextInput(question, onResult, onAttempt);
    case "speedclick":
      return renderSpeedClick(question, onResult, onAttempt);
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

function renderTextInput(question, onResult, onAttempt) {
  const wrapper = document.createElement("div");
  wrapper.className = "game";

  const form = document.createElement("form");
  form.className = "text-form";
  form.noValidate = true;

  const label = document.createElement("label");
  label.htmlFor = "text-answer";
  label.textContent = "Deine Antwort";

  const input = document.createElement("input");
  input.type = "text";
  input.id = "text-answer";
  input.className = "text-input";
  input.autocomplete = "off";
  input.spellcheck = false;

  const submit = document.createElement("button");
  submit.type = "submit";
  submit.className = "primary-button";
  submit.textContent = "Prüfen";

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (onAttempt) {
      onAttempt();
    }

    const given = normalizeAnswer(input.value);
    const accepted = question.answers.map(normalizeAnswer);
    const isCorrect = given.length > 0 && accepted.indexOf(given) !== -1;

    if (isCorrect) {
      input.disabled = true;
      submit.disabled = true;
      onResult(true);
      return;
    }

    input.classList.add("text-input--wrong");
    onResult(false);
    window.setTimeout(function () {
      input.classList.remove("text-input--wrong");
    }, 900);
  });

  form.appendChild(label);
  form.appendChild(input);
  form.appendChild(submit);
  wrapper.appendChild(form);
  return wrapper;
}

function renderSpeedClick(question, onResult, onAttempt) {
  const wrapper = document.createElement("div");
  wrapper.className = "game";

  const status = document.createElement("p");
  status.className = "speedclick-status";
  status.setAttribute("aria-live", "polite");

  const grid = document.createElement("div");
  grid.className = "speedclick-grid";
  grid.setAttribute("role", "group");
  grid.setAttribute("aria-label", "Sterne in aufsteigender Reihenfolge anklicken");

  const sequence = question.sequence.slice();
  const shuffled = shuffleInPlace(sequence.slice());
  const timeLimit = question.timeLimitMs || SPEEDCLICK_TIME_LIMIT_MS;

  let nextIndex = 0;
  let remaining = timeLimit;
  let finished = false;
  let timerId = null;

  const buttons = shuffled.map(function (value) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "speedclick-item";
    button.textContent = value;
    button.setAttribute("aria-label", "Stern " + value);
    button.addEventListener("click", function () {
      if (finished) {
        return;
      }
      if (onAttempt) {
        onAttempt();
      }

      if (value !== sequence[nextIndex]) {
        // Falsche Reihenfolge: Fortschritt zurücksetzen, Zeit läuft weiter.
        nextIndex = 0;
        buttons.forEach(function (other) {
          other.classList.remove("speedclick-item--done");
          other.disabled = false;
        });
        button.classList.add("speedclick-item--wrong");
        window.setTimeout(function () {
          button.classList.remove("speedclick-item--wrong");
        }, 400);
        onResult(false);
        return;
      }

      button.classList.add("speedclick-item--done");
      button.disabled = true;
      nextIndex += 1;

      if (nextIndex === sequence.length) {
        finish(true);
      }
    });
    grid.appendChild(button);
    return button;
  });

  function updateStatus() {
    const seconds = Math.ceil(remaining / 1000);
    status.textContent = "Noch " + seconds + " s — " + nextIndex + " von " + sequence.length + " Sternen.";
  }

  function finish(solved) {
    if (finished) {
      return;
    }
    finished = true;
    window.clearInterval(timerId);
    buttons.forEach(function (button) {
      button.disabled = true;
    });
    status.textContent = solved ? "Alle Sterne gefunden!" : "Die Zeit ist um — versuch es noch einmal.";
    onResult(solved);
  }

  timerId = window.setInterval(function () {
    remaining -= 100;
    if (remaining <= 0) {
      finish(false);
      return;
    }
    updateStatus();
  }, 100);

  // Aufräumen, wenn der Dialog geschlossen wird (z. B. per Esc).
  wrapper.addEventListener("game:dispose", function () {
    window.clearInterval(timerId);
  });

  updateStatus();
  wrapper.appendChild(status);
  wrapper.appendChild(grid);
  return wrapper;
}

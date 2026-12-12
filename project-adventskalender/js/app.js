/**
 * Bootstrap: Zustand laden, Kalender rendern, Dialoge verdrahten.
 */

(function () {
  const calendarEl = document.getElementById("calendar");
  const errorEl = document.getElementById("error-banner");
  const resetButton = document.getElementById("reset-button");
  const finaleButton = document.getElementById("finale-button");
  const taskDialog = document.getElementById("task-dialog");
  const confirmDialog = document.getElementById("confirm-dialog");

  let state = loadState();
  let questionsByDay = new Map();

  // Die Grid-Permutation muss schon beim ersten Laden festgeschrieben werden,
  // sonst würde sie bei jedem Reload neu gezogen.
  saveState(state);

  function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function render() {
    renderCalendar(calendarEl, state, openDay);
    finaleButton.hidden = !isDaySolved(BIG_DAY, state);
  }

  function focusNextPlayable() {
    const tile = calendarEl.querySelector(".tile--available");
    if (tile) {
      tile.focus();
    }
  }

  function openDay(day) {
    const question = questionsByDay.get(day);
    if (!question) {
      return;
    }
    renderTaskDialog(day, question);
    taskDialog.showModal();
    // Fokus auf das erste Bedienelement setzen, damit Tastaturnutzung direkt greift.
    const firstControl = taskDialog.querySelector(".option, .text-input, .speedclick-item");
    if (firstControl) {
      firstControl.focus();
    }
  }

  function renderTaskDialog(day, question) {
    taskDialog.textContent = "";

    const body = document.createElement("div");
    body.className = "dialog-body";

    const eyebrow = document.createElement("p");
    eyebrow.className = "dialog-eyebrow";
    eyebrow.textContent = "Türchen " + day;

    const title = document.createElement("h2");
    title.className = "dialog-title";
    title.id = "task-title";
    title.textContent = question.question;

    const feedback = document.createElement("p");
    feedback.className = "feedback";
    feedback.setAttribute("aria-live", "polite");

    const gameSlot = document.createElement("div");
    gameSlot.appendChild(renderGame(
      question,
      function (solved) {
        if (solved) {
          markSolved(day);
          showReward(body, gameSlot, question.reward, day);
        } else {
          feedback.textContent = "Noch nicht ganz — versuch es noch einmal.";
          feedback.classList.add("feedback--wrong");
        }
      },
      function () {
        feedback.textContent = "";
        feedback.classList.remove("feedback--wrong");
      }
    ));

    body.appendChild(eyebrow);
    body.appendChild(title);
    body.appendChild(gameSlot);
    body.appendChild(feedback);

    taskDialog.appendChild(body);
  }

  function showReward(body, gameSlot, rewardText, day) {
    gameSlot.hidden = true;

    const reward = document.createElement("div");
    reward.className = "reward";

    const splash = document.createElement("span");
    splash.className = "reward__splash";
    splash.setAttribute("aria-hidden", "true");
    splash.textContent = "✨";

    const text = document.createElement("p");
    text.className = "reward__text";
    text.textContent = rewardText;

    const next = document.createElement("button");
    next.type = "button";
    next.className = "primary-button";
    next.textContent = "Weiter";
    next.addEventListener("click", function () {
      taskDialog.close();
      if (day === BIG_DAY) {
        window.setTimeout(function () {
          openFinale(focusNextPlayable);
        }, 120);
        return;
      }
      // <dialog> stellt den Fokus beim Schließen selbst wieder her — das würde
      // unseren Fokus überschreiben, daher erst danach setzen.
      window.setTimeout(focusNextPlayable, 50);
    });

    reward.appendChild(splash);
    reward.appendChild(text);
    reward.appendChild(next);
    body.appendChild(reward);
    next.focus();
  }

  function markSolved(day) {
    if (state.solvedDays.indexOf(day) === -1) {
      state.solvedDays.push(day);
      state.solvedDays.sort(function (a, b) {
        return a - b;
      });
      saveState(state);
      render();
    }
  }

  function openResetConfirm() {
    confirmDialog.textContent = "";

    const body = document.createElement("div");
    body.className = "confirm-body";

    const title = document.createElement("h2");
    title.className = "confirm-title";
    title.id = "confirm-title";
    title.textContent = "Fortschritt zurücksetzen?";

    const text = document.createElement("p");
    text.className = "confirm-text";
    text.textContent = "Dein gesamter Fortschritt geht verloren. Das lässt sich nicht rückgängig machen.";

    const actions = document.createElement("div");
    actions.className = "confirm-actions";

    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "secondary-button";
    cancel.textContent = "Abbrechen";
    cancel.addEventListener("click", function () {
      confirmDialog.close();
    });

    const confirm = document.createElement("button");
    confirm.type = "button";
    confirm.className = "primary-button";
    confirm.textContent = "Zurücksetzen";
    confirm.addEventListener("click", function () {
      clearState();
      state = createInitialState();
      saveState(state);
      confirmDialog.close();
      render();
    });

    actions.appendChild(cancel);
    actions.appendChild(confirm);
    body.appendChild(title);
    body.appendChild(text);
    body.appendChild(actions);
    confirmDialog.appendChild(body);
    confirmDialog.showModal();
    cancel.focus();
  }

  resetButton.addEventListener("click", openResetConfirm);

  finaleButton.addEventListener("click", function () {
    openFinale(focusNextPlayable);
  });

  // Laufende Timer (z. B. speedclick) aufräumen, wenn der Dialog schließt.
  taskDialog.addEventListener("close", function () {
    const game = taskDialog.querySelector(".game");
    if (game) {
      game.dispatchEvent(new Event("game:dispose"));
    }
  });

  loadQuestions()
    .then(function (questions) {
      questionsByDay = indexQuestions(questions);
      render();
    })
    .catch(function (error) {
      console.warn("Aufgaben konnten nicht geladen werden:", error);
      showError(
        "Die Aufgaben konnten nicht geladen werden. Bitte das Projekt über einen lokalen Server öffnen " +
        "(z. B. npx serve) statt per Doppelklick auf die Datei."
      );
    });
})();

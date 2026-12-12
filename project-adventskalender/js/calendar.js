/**
 * Kalender-Rendering und Freischalt-Logik.
 */

function getTodayDay() {
  const now = new Date();
  if (now.getMonth() !== 11) {
    return 0;
  }
  return now.getDate();
}

function isDaySolved(day, state) {
  return state.solvedDays.indexOf(day) !== -1;
}

function isDayPlayable(day, state, todayDay) {
  if (isDaySolved(day, state)) {
    return true;
  }
  if (DATE_LOCK_ENABLED && day > todayDay) {
    return false;
  }
  if (day === 1) {
    return true;
  }
  return isDaySolved(day - 1, state);
}

function getDayState(day, state, todayDay) {
  if (isDaySolved(day, state)) {
    return "solved";
  }
  return isDayPlayable(day, state, todayDay) ? "available" : "locked";
}

function renderCalendar(container, state, onOpenDay) {
  const todayDay = getTodayDay();
  container.textContent = "";

  state.layout.forEach(function (day, position) {
    const geometry = GRID_POSITIONS[position];
    const dayState = getDayState(day, state, todayDay);

    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "tile tile--" + dayState;
    if (day === BIG_DAY) {
      tile.classList.add("tile--big");
    }
    tile.style.setProperty("--col", geometry.col);
    tile.style.setProperty("--row", geometry.row);
    tile.style.setProperty("--col-span", geometry.colSpan);
    tile.style.setProperty("--row-span", geometry.rowSpan);

    tile.setAttribute("aria-label", "Türchen " + day + ", " + STATE_LABELS[dayState]);
    tile.setAttribute("data-day", String(day));
    if (dayState === "locked") {
      tile.disabled = true;
      tile.setAttribute("aria-disabled", "true");
    }

    const dayLabel = document.createElement("span");
    dayLabel.className = "tile__day";
    dayLabel.textContent = String(day);

    const stateLabel = document.createElement("span");
    stateLabel.className = "tile__state";
    stateLabel.textContent = STATE_LABELS[dayState];

    tile.appendChild(dayLabel);
    tile.appendChild(stateLabel);

    tile.addEventListener("click", function () {
      onOpenDay(day);
    });

    container.appendChild(tile);
  });
}

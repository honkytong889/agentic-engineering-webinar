/**
 * Laden und Normalisieren der Aufgaben.
 */

function normalizeAnswer(value) {
  return String(value)
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/ä/g, "a")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/[^a-z0-9]/g, "");
}

function loadQuestions() {
  return fetch("data/questions.json").then(function (response) {
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    return response.json();
  });
}

function indexQuestions(questions) {
  const byDay = new Map();
  for (const question of questions) {
    byDay.set(question.day, question);
  }
  return byDay;
}

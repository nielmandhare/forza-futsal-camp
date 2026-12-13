const questions = [
  ["When and where is the camp?", "Forza Futsal Club hosts the camp at Forza Football, near Sun City, Sinhagad Road, from Friday 25 to Sunday 27 December 2026. The daily timetable is tentative."],
  ["Which ages can take part?", "The camp is open to players under 18. A parent or guardian can register the player."],
  ["How much does the camp cost?", "The camp fee is ₹2,000 per player."],
  ["How do I register my child?", "Select Register to open the camp form. Enter your contact details and answer the five futsal questions with your player, then select Submit."]
];

const questionList = document.querySelector(".questions");
for (const [question, answer] of questions) {
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  const paragraph = document.createElement("p");
  summary.textContent = question;
  paragraph.textContent = answer;
  details.append(summary, paragraph);
  questionList.append(details);
}

const registrationDeadline = Date.parse("2026-12-23T00:00:00+05:30");
const clockFields = document.querySelectorAll(".clock [data-unit]");

function updateCountdown() {
  const remaining = Math.max(0, Math.ceil((registrationDeadline - Date.now()) / 1000));
  const units = {
    days: Math.floor(remaining / 86400),
    hours: Math.floor(remaining / 3600) % 24,
    minutes: Math.floor(remaining / 60) % 60,
    seconds: remaining % 60
  };
  for (const field of clockFields) {
    field.textContent = String(units[field.dataset.unit]).padStart(2, "0");
  }
  if (remaining === 0) {
    document.querySelector("#clock-heading").textContent = "Registration closed";
    for (const link of document.querySelectorAll("[data-register]")) {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.textContent = "Registration closed";
    }
    return;
  }
  window.setTimeout(updateCountdown, 1000 - (Date.now() % 1000));
}
updateCountdown();

// Keep links to the timetable and FAQs clear of the sticky timer at any zoom.
const deadlineBanner = document.querySelector(".deadline");
new ResizeObserver(() => {
  document.documentElement.style.setProperty("--deadline-height", deadlineBanner.offsetHeight + "px");
}).observe(deadlineBanner);

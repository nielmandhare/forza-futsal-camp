const questions = [
  ["When and where is the camp?", "Forza Futsal Club hosts the camp at Forza Football, near Sun City, Sinhagad Road, from Friday 25 to Sunday 27 December 2026. The daily timetable is tentative."],
  ["Which ages can take part?", "The camp is open to players under 18. A parent or guardian can complete the registration preview."],
  ["How much does the camp cost?", "The camp fee is ₹2,000 per player."],
  ["How do I register my child?", "Select Register and enter sample player and parent details to try the form. Live enrolment will open once the academy confirms the camp details."]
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

const registration = document.createElement("dialog");
registration.setAttribute("aria-labelledby", "register-title");
registration.innerHTML = `
  <button type="button" class="close" aria-label="Close registration">×</button>
  <div class="entry">
    <h2 id="register-title">Register your player</h2>
    <p>Try the camp registration with sample details. This preview keeps entries only while the form is open.</p>
    <form method="dialog">
      <label>Player’s first name<input name="player" maxlength="80" required pattern=".*\\S.*" autocomplete="off"></label>
      <label>Player’s age in years (under 18)<input name="age" type="number" inputmode="numeric" min="1" max="17" required></label>
      <label>Parent or guardian’s name<input name="guardian" maxlength="100" required pattern=".*\\S.*" autocomplete="off"></label>
      <label>Parent or guardian’s email<input name="email" type="email" maxlength="254" required autocomplete="off"></label>
      <label class="check"><input name="guardianCheck" type="checkbox" required><span>I’m completing this form as a parent or guardian.</span></label>
      <button class="action" type="submit">Complete demo registration <span aria-hidden="true">↗</span></button>
    </form>
  </div>
  <div class="confirmation" hidden>
    <h2 id="success-title" tabindex="-1">Demo registration complete</h2>
    <p class="receipt"></p>
    <button class="action done" type="button">Back to camp</button>
  </div>`;
document.body.append(registration);
const entry = registration.querySelector(".entry");
const confirmation = registration.querySelector(".confirmation");
const form = registration.querySelector("form");
for (const trigger of document.querySelectorAll("[data-register]")) {
  trigger.addEventListener("click", () => {
    registration.showModal();
    form.elements.player.focus();
  });
}
for (const button of registration.querySelectorAll(".close, .done")) {
  button.addEventListener("click", () => registration.close());
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  registration.querySelector(".receipt").textContent =
    "You’ve finished the preview for " + form.elements.player.value.trim() +
    ". This was a practice submission. A camp place has not been booked.";
  entry.hidden = true;
  confirmation.hidden = false;
  registration.setAttribute("aria-labelledby", "success-title");
  registration.querySelector("#success-title").focus();
});
registration.addEventListener("close", () => {
  form.reset();
  entry.hidden = false;
  confirmation.hidden = true;
  registration.querySelector(".receipt").textContent = "";
  registration.setAttribute("aria-labelledby", "register-title");
});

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

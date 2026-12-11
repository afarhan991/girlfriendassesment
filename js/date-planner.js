import { sendDateEmail } from "./date-email.js";

function localDateString() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function startDatePlanner({ isOpen, onSent }) {
  const form = document.getElementById("dateForm");
  const options = form.querySelectorAll(".date-option");
  const confirm = document.getElementById("confirmDateBtn");
  const optionError = document.getElementById("dateOptionError");
  const result = document.getElementById("dateResult");
  const date = document.getElementById("dateInput");
  const time = document.getElementById("timeInput");
  const email = document.getElementById("emailInput");
  let selectedPlace = null;
  let sending = false;
  let sent = false;

  date.min = localDateString();

  for (const option of options) {
    option.addEventListener("click", () => {
      for (const item of options) item.classList.toggle("selected", item === option);
      selectedPlace = option.dataset.value;
      optionError.hidden = true;
      result.textContent = "";
    });
  }

  form.addEventListener("input", () => {
    result.textContent = "";
  });

  function setFormLocked(locked) {
    for (const control of [confirm, date, time, email, ...options]) control.disabled = locked;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!isOpen() || sending || sent) return;
    if (!selectedPlace) {
      optionError.hidden = false;
      options[0]?.focus();
      return;
    }

    date.min = localDateString();
    if (!form.reportValidity()) return;

    const invitation = {
      recipient: email.value.trim(),
      place: selectedPlace,
      date: date.value,
      time: time.value
    };

    sending = true;
    setFormLocked(true);
    confirm.textContent = "Sending our little plan...";
    result.textContent = "Sending our little date plan to your inbox...";

    try {
      await sendDateEmail(invitation);
      sent = true;
    } catch (error) {
      console.error("Email sending failed:", error);
      result.textContent =
        "Oops! The email couldn't be sent just yet. Please check the email address or try again in a moment.";
    } finally {
      sending = false;
      confirm.textContent = sent ? "Sent! 💌" : "This one! 💗";
      setFormLocked(sent);
    }

    if (sent) await onSent();
  });
}

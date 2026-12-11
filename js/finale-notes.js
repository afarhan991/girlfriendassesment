export function showFinaleNotes() {
  const notes = document.getElementById("finaleNotes");
  const form = document.getElementById("finaleNotesForm");
  const hope = document.getElementById("relationshipHope");
  const wish = document.getElementById("relationshipWish");
  const fallback = document.getElementById("finaleNotesCopy");
  const status = document.getElementById("finaleNotesStatus");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const hopeText = hope.value.trim();
    const wishText = wish.value.trim();

    if (!hopeText || !wishText) {
      status.textContent = "Write a little something for each question first. ♡";
      (hopeText ? wish : hope).focus();
      return;
    }

    const answer = [
      "A little note for us 💌",
      "What do you hope our relationship will be like?\n" + hopeText,
      "What would you love for us to do together?\n" + wishText
    ].join("\n\n");

    try {
      await navigator.clipboard.writeText(answer);
      fallback.hidden = true;
      status.textContent = "Copied! You can paste your answers into a chat. ♡";
    } catch {
      fallback.value = answer;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      status.textContent = "Your answers are selected below so you can copy them.";
    }
  });

  notes.hidden = false;
  notes.querySelector("h2").focus({ preventScroll: true });
}

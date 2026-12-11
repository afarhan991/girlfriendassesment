/*
  EMAILJS CONFIGURATION
  Isi tiga nilai ini dari dashboard EmailJS:
  1. publicKey  : Account > General > Public Key
  2. serviceId  : Email Services
  3. templateId: Email Templates

  Di template EmailJS:
  - To Email: {{to_email}}
  - Subject: It's a Date!! <3
  - Content/body HTML: paste email-template-pixel.html into the EmailJS editor.
    The existing {{message}} body also works as a plain-text fallback.
*/
const EMAILJS_PUBLIC_KEY = "uvb65z9Pvdn9NtYcE";
const EMAILJS_SERVICE_ID = "service_kkqsp0t";
const EMAILJS_TEMPLATE_ID = "template_gfpzyeq";

export async function sendDateEmail({ recipient, place, date, time }) {
  const { emailjs } = window;
  if (
    !emailjs ||
    EMAILJS_PUBLIC_KEY === "YOUR_EMAILJS_PUBLIC_KEY" ||
    EMAILJS_SERVICE_ID === "YOUR_EMAILJS_SERVICE_ID" ||
    EMAILJS_TEMPLATE_ID === "YOUR_EMAILJS_TEMPLATE_ID"
  ) {
    throw new Error("EmailJS is unavailable or its configuration is incomplete.");
  }

  const selectedDate = new Date(date + "T00:00:00");

  const formattedDate = selectedDate.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const [hours, minutes] = time.split(":");
  const formattedTime = new Date(
    2000, 0, 1, Number(hours), Number(minutes)
  ).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });

  // Keep the invitation wording exactly as requested.
  const message =
    `Hiiii youuu!! <3\n\n` +
    `Sooo... I guess we're officially going on a date?! HEHE :)\n\n` +
    `Here's our little plan:\n\n` +
    `* The plan: ${place}\n` +
    `* The day: ${formattedDate}\n` +
    `* The time: ${formattedTime}\n\n` +
    `No backing out nowww! :p\n\n` +
    `You better be ready, because I'm claiming some quality time with you. Hehe.\n\n` +
    `See you, date partnerrr!\n` +
    `Can't wait <3`;

  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    to_email: recipient,
    subject: "It's a Date!! <3",
    message,
    selected_date_option: place,
    formatted_date: formattedDate,
    formatted_time: formattedTime
  });
}

export function renderAnniversaryCalendar(date) {

  const calendar =
    document.getElementById("anniversaryCalendar");

  const anniversaryDate =
    document.getElementById("anniversaryDate");

  if (!calendar || !anniversaryDate) return;

  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();

  anniversaryDate.textContent =
    date.toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  calendar.innerHTML = "";

  const monthTitle = document.createElement("div");

  monthTitle.className = "calendar-month";

  monthTitle.textContent =
    date.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric"
    });

  calendar.appendChild(monthTitle);

  const grid = document.createElement("div");

  grid.className = "calendar-grid";

  const weekdays = [
    "SUN", "MON", "TUE",
    "WED", "THU", "FRI", "SAT"
  ];

  weekdays.forEach(name => {

    const el = document.createElement("div");

    el.className = "calendar-day weekday";
    el.textContent = name;

    grid.appendChild(el);

  });

  const firstDay = new Date(
    year,
    month,
    1
  ).getDay();

  const totalDays = new Date(
    year,
    month + 1,
    0
  ).getDate();

  // Empty spaces
  for (let i = 0; i < firstDay; i++) {

    grid.appendChild(
      document.createElement("div")
    );

  }

  // Generate dates
  for (let i = 1; i <= totalDays; i++) {

    const el = document.createElement("div");

    el.className = "calendar-day";
    el.textContent = i;

    if (i === day) {

      el.classList.add("special-day");

      el.title = "The day you said YES! 💗";

    }

    grid.appendChild(el);

  }

  calendar.appendChild(grid);

}

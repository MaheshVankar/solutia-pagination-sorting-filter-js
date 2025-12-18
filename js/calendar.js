// js/calendar.js

const calendarContainer = document.getElementById("calendar-view");

calendarContainer.innerHTML = `
  <div class="card">
    <div class="card-header">
      <strong>Available Dates</strong>
    </div>
    <div class="card-body">
      <div id="calendar" class="calendar-grid"></div>
    </div>
  </div>
`;
const calendarEl = document.getElementById("calendar");

const today = new Date();
const year = today.getFullYear();
const month = today.getMonth(); // 0-based

function renderCalendar() {
  calendarEl.innerHTML = "";

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // empty cells before month start
  for (let i = 0; i < firstDay; i++) {
    calendarEl.innerHTML += `<div></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    const isAvailable = AVAILABLE_DATES.includes(dateStr);

    calendarEl.innerHTML += `
      <div class="calendar-day ${isAvailable ? "available" : "unavailable"}"
           data-date="${dateStr}">
        ${day}
      </div>
    `;
  }
}

renderCalendar();
calendarEl.addEventListener("click", e => {
  const day = e.target;

  if (!day.classList.contains("available")) return;

  const date = day.dataset.date;
  const dateInput = document.getElementById("reservationDate");

  if (dateInput) {
    dateInput.value = date;
    dateInput.scrollIntoView({ behavior: "smooth" });
  }
});

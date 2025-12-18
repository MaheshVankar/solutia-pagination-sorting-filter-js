// js/reservation.js

document.getElementById("reservation-form").innerHTML = `
  <div class="card">
    <div class="card-header">
      <strong>Create Reservation</strong>
    </div>
    <div class="card-body">
      <form id="reservationForm" novalidate>

        <div class="mb-3">
          <label class="form-label">Employee ID</label>
          <input type="text" id="employeeId" class="form-control" required />
          <div class="invalid-feedback">Employee ID is required.</div>
        </div>

        <div class="mb-3">
          <label class="form-label">Item</label>
          <select id="itemSelect" class="form-select" required>
            <option value="">Select item</option>
          </select>
          <div class="invalid-feedback">Item selection is required.</div>
        </div>

        <div class="mb-3">
          <label class="form-label">Reservation Date</label>
          <input type="date" id="reservationDate" class="form-control" required />
          <div class="invalid-feedback">Valid future date required.</div>
        </div>

        <button type="submit" class="btn btn-primary">
          Submit Reservation
        </button>

        <div id="formMessage" class="mt-3"></div>

      </form>
    </div>
  </div>
`;
const itemSelect = document.getElementById("itemSelect");

ITEMS.forEach(item => {
  const option = document.createElement("option");
  option.value = item.id;
  option.textContent = `${item.name} (${item.type})`;
  itemSelect.appendChild(option);
});

const form = document.getElementById("reservationForm");
const messageBox = document.getElementById("formMessage");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  messageBox.innerHTML = "";

  let isValid = true;

  const employeeId = document.getElementById("employeeId");
  const itemId = itemSelect.value;
  const dateInput = document.getElementById("reservationDate");

  // Employee ID
  if (!employeeId.value.trim()) {
    employeeId.classList.add("is-invalid");
    isValid = false;
  } else {
    employeeId.classList.remove("is-invalid");
  }

  // Item
  if (!itemId) {
    itemSelect.classList.add("is-invalid");
    isValid = false;
  } else {
    itemSelect.classList.remove("is-invalid");
  }

  // Date logic
  const selectedDate = new Date(dateInput.value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!dateInput.value || selectedDate < today) {
    dateInput.classList.add("is-invalid");
    isValid = false;
  } else {
    dateInput.classList.remove("is-invalid");
  }

  if (!isValid) return;

  submitReservation({
    employeeId: employeeId.value,
    itemId,
    date: dateInput.value
  });
});


async function submitReservation(payload) {
  messageBox.innerHTML = `
    <div class="text-info">Submitting reservation...</div>
  `;

  try {
    await postReservation(payload);
    triggerEmailNotification();


    messageBox.innerHTML = `
      <div class="alert alert-success">
        Reservation created successfully.
      </div>
    `;

    form.reset();

    // optional: trigger email
    sendNotificationEmail();

  } catch (err) {
    console.error(err);
    messageBox.innerHTML = `
      <div class="alert alert-danger">
        Failed to create reservation.
      </div>
    `;
  }
}

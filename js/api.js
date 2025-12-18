// js/api.js

function postReservation(payload) {
  console.log("POST /api/reservations", payload);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!payload.employeeId) {
        reject({ message: "Invalid payload" });
      } else {
        resolve({ success: true });
      }
    }, 800);
  });
}

function fetchEquipmentHistory() {
  console.log("GET /api/equipment-history");

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(RESERVATION_HISTORY);
    }, 800);
  });
}

function sendNotificationEmail() {
  console.log("POST /api/notify");

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // simulate success most of the time
      if (Math.random() > 0.2) {
        resolve({ sent: true });
      } else {
        reject(new Error("Email service unavailable"));
      }
    }, 500);
  });
}


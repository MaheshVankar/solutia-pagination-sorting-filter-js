// js/notify.js

function triggerEmailNotification() {
  const messageBox = document.getElementById("formMessage");

  sendNotificationEmail()
    .then(() => {
      messageBox.innerHTML += `
        <div class="alert alert-info mt-2">
          Confirmation email sent.
        </div>
      `;
    })
    .catch(() => {
      messageBox.innerHTML += `
        <div class="alert alert-danger mt-2">
          Email notification failed.
        </div>
      `;
    });
}

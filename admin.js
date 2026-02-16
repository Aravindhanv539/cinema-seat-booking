const loginBtn = document.getElementById("loginBtn");
const resetSection = document.getElementById("resetSection");       // Container div holding reset UI
const resetTicketsBtn = document.getElementById("resetTicketBtn");  // Reset Tickets button
const errorMsg = document.getElementById("errorMsg");
const showInfo = document.getElementById("showInfo");

loginBtn.addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "admin@123" && password === "admin@123") {
    // Show reset section on successful login
    resetSection.style.display = "block";
    errorMsg.innerText = "";

    // Read current booking info from localStorage
    const screen = localStorage.getItem("bookingScreen") || "Not booked yet";
    const time = localStorage.getItem("bookingTime") || "Not booked yet";
    const date = localStorage.getItem("bookingDate") || "Not booked yet";

    // Display booking info
    showInfo.innerText = `Screen: ${screen} | Time: ${time} | Date: ${date}`;
  } else {
    // Show error message on failed login and hide reset section
    errorMsg.innerText = "Invalid admin credentials";
    resetSection.style.display = "none";
  }
});

document.addEventListener("DOMContentLoaded", function () {

  const resetTicketsBtn = document.getElementById("resetTicketsBtn");
  const showInfo = document.getElementById("showInfo");

  if (!resetTicketsBtn) {
    console.error("resetTicketsBtn not found in HTML");
    return;
  }

  resetTicketsBtn.addEventListener("click", () => {

    const screen = localStorage.getItem("bookingScreen");
    const time = localStorage.getItem("bookingTime");
    const date = localStorage.getItem("bookingDate");

    if (!screen || !time || !date) {
      alert("Booking details not found. Cannot reset tickets.");
      return;
    }

    fetch(`http://localhost:8080/api/bookings/reset?screen=${screen}&time=${encodeURIComponent(time)}&date=${date}`, {
      method: "DELETE"
    })
    .then(response => {
      if (!response.ok) throw new Error("Failed to reset tickets");
      return response.text();
    })
    .then(() => {
      alert("Tickets reset successfully!");

      if (showInfo) {
        showInfo.innerText =
          `Screen: ${screen} | Time: ${time} | Date: ${date} (Reset Done)`;
      }

      // optional — clear storage after reset
      // localStorage.removeItem("bookingScreen");
      // localStorage.removeItem("bookingTime");
      // localStorage.removeItem("bookingDate");
    })
    .catch(err => {
      alert("Error resetting tickets: " + err.message);
      console.error(err);
    });

  });

});


/*resetTicketsBtn.addEventListener("click", () => {
  const screen = localStorage.getItem("bookingScreen");
  const time = localStorage.getItem("bookingTime");
  const date = localStorage.getItem("bookingDate");

  if (!screen || !time || !date) {
    alert("Booking details not found. Cannot reset tickets.");
    return;
  }

  fetch(`http://localhost:8080/api/bookings/reset?screen=${screen}&time=${encodeURIComponent(time)}&date=${date}`, {
    method: "DELETE"
  })
    .then(response => {
      if (!response.ok) throw new Error("Failed to reset tickets");
      return response.text();
    })
    .then(data => {
      alert("Tickets reset successfully!");
      showInfo.innerText = `Screen: ${screen} | Time: ${time} | Date: ${date} (Reset Done)`;

      // Optional: Clear booking info after reset
      // localStorage.removeItem("bookingScreen");
      // localStorage.removeItem("bookingTime");
      // localStorage.removeItem("bookingDate");
    })
    .catch(err => {
      alert("Error resetting tickets: " + err.message);
    });
});*/

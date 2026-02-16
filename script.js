// =======================
// GET HTML ELEMENTS
// =======================
const container = document.getElementById("seat-container");
const count = document.getElementById("count");
const total = document.getElementById("total");
const screenSelect = document.getElementById("screen");
const timeSelect = document.getElementById("time");
const dateInput = document.getElementById("date");
const mobileInput = document.getElementById("mobile");
const bookBtn = document.getElementById("bookBtn");
const successMessage = document.getElementById("successMessage");
const selectedInfo = document.getElementById("selectedInfo");

// =======================
// CONSTANT VALUES
// =======================
const ticketPrice = 190;
const rows = ["A", "B", "C", "D", "E", "F", "G"];

// =======================
// DATE RESTRICTION (Today to Next 5 Days)
// =======================
const today = new Date();
const maxDate = new Date();
maxDate.setDate(today.getDate() + 5);

function formatDate(date) {
  return date.toISOString().split("T")[0];
}

dateInput.min = formatDate(today);
dateInput.max = formatDate(maxDate);
dateInput.value = formatDate(today);

// =======================
// RENDER SEATS
// =======================
function renderSeats() {
  container.innerHTML = '<div class="screen"></div>';

  rows.forEach(rowLabel => {
    const row = document.createElement("div");
    row.className = "row";

    const label = document.createElement("div");
    label.className = "row-label";
    label.innerText = rowLabel;
    row.appendChild(label);

    for (let i = 1; i <= 15; i++) {
      const seat = document.createElement("div");
      seat.className = "seat";
      seat.dataset.seat = `${rowLabel}${i}`;
      row.appendChild(seat);
    }

    container.appendChild(row);
  });

  updateCount();
}

// =======================
// SEAT CLICK HANDLER
// =======================
container.addEventListener("click", (e) => {
  if (e.target.classList.contains("seat") && !e.target.classList.contains("occupied")) {
    e.target.classList.toggle("selected");
    updateCount();
  }
});

// =======================
// UPDATE SEAT COUNT & PRICE
// =======================
function updateCount() {
  const selectedSeats = container.querySelectorAll(".seat.selected");
  count.innerText = selectedSeats.length;
  total.innerText = selectedSeats.length * ticketPrice;
}

// =======================
// UPDATE MOVIE INFO
// =======================
function updateSelectedInfo() {
  const movieName = screenSelect.options[screenSelect.selectedIndex].text.split("-")[1].trim();
  selectedInfo.innerText = `${movieName} | ${timeSelect.value} | ${dateInput.value}`;
}

// =======================
// SAVE BOOKING INFO FOR ADMIN PAGE
// =======================
function saveBookingInfo() {
  localStorage.setItem("bookingScreen", screenSelect.value);
  localStorage.setItem("bookingTime", timeSelect.value);
  localStorage.setItem("bookingDate", dateInput.value);
}

// =======================
// EVENT LISTENERS
// =======================
screenSelect.addEventListener("change", () => {
  renderSeats();
  updateSelectedInfo();
  saveBookingInfo();
});

timeSelect.addEventListener("change", () => {
  updateSelectedInfo();
  saveBookingInfo();
});

dateInput.addEventListener("change", () => {
  updateSelectedInfo();
  saveBookingInfo();
});

// =======================
// PAGE LOAD
// =======================
window.addEventListener("DOMContentLoaded", () => {
  renderSeats();
  updateSelectedInfo();
  saveBookingInfo();
});

// =======================
// BOOK NOW BUTTON
// =======================
bookBtn.addEventListener("click", () => {
  const selectedSeats = Array.from(container.querySelectorAll(".seat.selected"))
                             .map(seat => seat.dataset.seat);

  const mobile = mobileInput.value.trim();

  // =======================
  // VALIDATION
  // =======================
  if (selectedSeats.length === 0) {
    alert("Please select at least one seat");
    return;
  }

  if (!/^[6-9]\d{9}$/.test(mobile)) {
    alert("Please enter a valid 10-digit mobile number");
    return;
  }

  // =======================
  // SAVE BOOKING INFO BEFORE SENDING
  // =======================
  saveBookingInfo();

  // =======================
  // PREPARE REQUEST BODY
  // =======================
  const payload = {
    screen: screenSelect.value,
    time: timeSelect.value,
    date: dateInput.value,
    mobile: mobile,
    seats: selectedSeats
  };

  // =======================
  // SEND DATA TO BACKEND
  // =======================
  fetch("http://localhost:8080/api/bookings/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
    .then(res => res.json())
    .then(data => {
      // MARK SEATS AS OCCUPIED
      selectedSeats.forEach(seatNum => {
        const seat = container.querySelector(`.seat[data-seat="${seatNum}"]`);
        if (seat) {
          seat.classList.remove("selected");
          seat.classList.add("occupied");
        }
      });

      mobileInput.value = "";
      updateCount();

      successMessage.style.display = "block";
      setTimeout(() => {
        successMessage.style.display = "none";
      }, 3000);

      console.log("Booking successful:", data);
    })
    .catch(err => {
      console.error("Booking error:", err);
      alert("Booking failed. Please try again.");
    });
});

// =======================
// RESET BUTTON (ADMIN REDIRECT)
// =======================
document.getElementById("resetBtn").addEventListener("click", () => {
  window.location.href = "admin-login.html";
});

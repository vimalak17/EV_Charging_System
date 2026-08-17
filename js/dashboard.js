// ==========================================
// EV Charging Management System
// dashboard.js
// ==========================================

// Welcome Message
window.onload = function () {

    console.log("EV Charging Dashboard Loaded Successfully");

};

// =============================
// Dashboard Buttons
// =============================

function goToStations() {

    window.location.href = "stations.html";

}

function goToBooking() {

    window.location.href = "booking.html";

}

function goToPayment() {

    window.location.href = "payment.html";

}

function goToProfile() {

    window.location.href = "profile.html";

}

// =============================
// Booking Page
// =============================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let name = document.getElementById("customerName").value;
        let station = document.getElementById("stationName").value;
        let vehicle = document.getElementById("vehicleNumber").value;

        if (name == "" || vehicle == "") {

            alert("Please fill all required fields.");

            return;

        }

        alert("Booking Successful!\n\nCustomer : " + name +
            "\nStation : " + station);

        bookingForm.reset();

    });

}

// =============================
// Payment Page
// =============================

const paymentForm = document.getElementById("paymentForm");

if (paymentForm) {

    paymentForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let holder = document.getElementById("cardHolder").value;
        let card = document.getElementById("cardNumber").value;
        let cvv = document.getElementById("cvv").value;

        if (holder == "" || card == "" || cvv == "") {

            alert("Please Enter Card Details");

            return;

        }

        alert("Payment Successful!");

        paymentForm.reset();

    });

}

// =============================
// Profile Page
// =============================

const profileForm = document.getElementById("profileForm");

if (profileForm) {

    profileForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let fullname = document.getElementById("fullName").value;

        if (fullname == "") {

            alert("Please Enter Your Name");

            return;

        }

        alert("Profile Updated Successfully");

    });

}

// =============================
// Contact Page
// =============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let name = document.getElementById("contactName").value;

        if (name == "") {

            alert("Please Enter Your Name");

            return;

        }

        alert("Message Sent Successfully");

        contactForm.reset();

    });

}

// =============================
// Search Station
// =============================

const stationSearchForm = document.getElementById("stationSearchForm");

if (stationSearchForm) {

    stationSearchForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let city = document.getElementById("city").value;

        alert("Showing Available Stations in " + city);

    });

}

// =============================
// Receipt Download
// =============================

const receiptBtn = document.getElementById("receiptBtn");

if (receiptBtn) {

    receiptBtn.onclick = function () {

        alert("Receipt Downloaded Successfully");

    };

}

// =============================
// Logout
// =============================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.onclick = function () {

        let confirmLogout = confirm("Do you want to Logout?");

        if (confirmLogout) {

            window.location.href = "login.html";

        }

    };

}

// =============================
// Dashboard Statistics
// =============================

function updateDashboard() {

    let stations = 125;
    let bookings = 28;
    let battery = 82;
    let wallet = 2350;

    console.log("Stations :", stations);
    console.log("Bookings :", bookings);
    console.log("Battery :", battery + "%");
    console.log("Wallet : ₹" + wallet);

}

updateDashboard();

// =============================
// Current Date
// =============================

function currentDate() {

    const today = new Date();

    console.log(today.toDateString());

}

currentDate();

// =============================
// Current Time
// =============================

function currentTime() {

    const now = new Date();

    console.log(now.toLocaleTimeString());

}

currentTime();

// =============================
// Notification
// =============================

function showNotification(message) {

    alert(message);

}

// Example
// showNotification("Welcome to EV Charging System");
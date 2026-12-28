// ==============================
// FARMLINK BOOKING SYSTEM
// ==============================

let booking = {
    commodity: "Paddy",
    centre: "Coimbatore Procurement Centre",
    date: "08 September 2026",
    time: "09:00 AM - 11:00 AM",
    bookingId: "FL-" + Math.floor(100000 + Math.random() * 900000)
};


// Save booking

function saveBooking() {

    booking.commodity = selectedCommodity;

    booking.centre = getSelectedCentre();

    booking.date = selectedDate;

    booking.time = selectedTime;

    localStorage.setItem(
        "farmLinkBooking",
        JSON.stringify(booking)
    );

    console.log("Booking saved successfully!");

}


function selectCommodity(commodity, button) {

    selectedCommodity = commodity;

    // Remove selection from all buttons
    const buttons = document.querySelectorAll(".crop-btn");

    buttons.forEach(function(btn) {
        btn.classList.remove("selected-crop");
    });

    // Highlight selected button
    button.classList.add("selected-crop");

    console.log("Selected commodity:", commodity);
}
function getSelectedCentre() {

    const centre =
        document.getElementById("centreSelect").value;

    console.log("Selected centre:", centre);

    return centre;
}
let selectedDate = "08 September 2026";

function selectDate(date, button) {

    selectedDate = date;

    const buttons =
        document.querySelectorAll(".date-btn");

    buttons.forEach(function(btn) {
        btn.classList.remove("selected-date");
    });

    button.classList.add("selected-date");

    console.log("Selected date:", date);
}
let selectedTime = "09:00 AM - 11:00 AM";

function selectTime(time, button) {

    selectedTime = time;

    const buttons =
        document.querySelectorAll(".time-btn");

    buttons.forEach(function(btn) {
        btn.classList.remove("selected-time");
    });

    button.classList.add("selected-time");

    console.log("Selected time:", time);
}
function confirmBooking() {

    if (!selectedCommodity) {
        alert("Please select a commodity.");
        return;
    }

    if (!selectedDate) {
        alert("Please select a date.");
        return;
    }

    if (!selectedTime) {
        alert("Please select a time slot.");
        return;
    }

    saveBooking();

    window.location.href = "confirmation.html";
}
// ==============================
// NOTIFICATION BOOKING DETAILS
// ==============================

const savedNotificationBooking =
    JSON.parse(localStorage.getItem("farmLinkBooking"));

if (savedNotificationBooking) {

    const notificationCommodity =
        document.getElementById("notificationCommodity");

    const notificationDate =
        document.getElementById("notificationDate");

    const notificationTime =
        document.getElementById("notificationTime");

    if (notificationCommodity) {
        notificationCommodity.textContent =
            savedNotificationBooking.commodity;
    }

    if (notificationDate) {
        notificationDate.textContent =
            savedNotificationBooking.date;
    }

    if (notificationTime) {
        notificationTime.textContent =
            savedNotificationBooking.time;
    }
}
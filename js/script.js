// ===================================================
// Car Showroom Management System - script.js
// This one file is used by all four HTML pages.
// ===================================================


// ---------- 1. A SIMPLE CLASS ----------
// A class is like a blueprint for making objects.
// This Car class stores a car name and a price.
class Car {

    // The constructor runs when we create a new Car
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    // A method (function inside a class) that returns the car details
    getDetails() {
        return "Car Name: " + this.name + "\nPrice: Rs. " + this.price;
    }
}


// ---------- 2. VIEW DETAILS BUTTON (cars.html) ----------
// Called by onclick on each "View Details" button
function showCarDetails(name, price) {
    // Create an object from the Car class
    var myCar = new Car(name, price);

    // Show the details in an alert box
    alert(myCar.getDetails());
}


// ---------- 3. PAGE SETUP (runs when a page loads) ----------
// Called by <body onload="runPageSetup()">
function runPageSetup() {

    // Access an element by its ID
    var yearBox = document.getElementById("footerYear");
    yearBox.innerHTML = new Date().getFullYear();

    // Access elements by their CLASS name
    // This returns a list of all elements with class "car-card"
    var carCards = document.getElementsByClassName("car-card");

    // The car count paragraph only exists on cars.html
    var countBox = document.getElementById("carCount");
    if (countBox != null) {
        countBox.innerHTML = "Total cars available: " + carCards.length;
    }
}


// ---------- 4. HELPER FUNCTIONS FOR VALIDATION ----------

// Checks that an email has "@" and "."
function isValidEmail(email) {
    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        return false;
    } else {
        return true;
    }
}

// Checks that a phone number has only digits and at least 10 characters
function isValidPhone(phone) {
    if (isNaN(phone) || phone.length < 10) {
        return false;
    } else {
        return true;
    }
}

// Access elements by TAG name:
// finds every <input> on the page and gives empty ones a red border
function markEmptyFields() {
    var allInputs = document.getElementsByTagName("input");

    for (var i = 0; i < allInputs.length; i++) {
        if (allInputs[i].value == "") {
            allInputs[i].style.border = "2px solid red";
        } else {
            allInputs[i].style.border = "1px solid #999999";
        }
    }
}


// ---------- 5. BOOKING FORM VALIDATION (booking.html) ----------
// Called by onsubmit="return validateBooking()"
// Returning false stops the form from being submitted.
function validateBooking() {

    // Get the values typed by the user
    var name = document.getElementById("customerName").value;
    var phone = document.getElementById("phone").value;
    var email = document.getElementById("email").value;
    var car = document.getElementById("carSelect").value;
    var date = document.getElementById("bookingDate").value;

    // Highlight empty input boxes
    markEmptyFields();

    // Check required fields one by one
    if (name == "" || phone == "" || email == "" || car == "" || date == "") {
        alert("Please fill in all required fields.");
        return false;
    }

    if (isValidPhone(phone) == false) {
        alert("Please enter a valid phone number (digits only, at least 10).");
        return false;
    }

    if (isValidEmail(email) == false) {
        alert("Please enter a valid email address.");
        return false;
    }

    // Everything is correct
    alert("Thank you, " + name + "! Your booking for " + car + " on " + date + " was submitted successfully.");

    // Clear the form and stop the page from reloading
    document.getElementById("bookingForm").reset();
    return false;
}


// ---------- 6. CONTACT FORM VALIDATION (contact.html) ----------
// Called by onsubmit="return validateContact()"
function validateContact() {

    var name = document.getElementById("contactName").value;
    var email = document.getElementById("contactEmail").value;
    var phone = document.getElementById("contactPhone").value;
    var message = document.getElementById("contactMessage").value;

    markEmptyFields();

    if (name == "" || email == "" || phone == "" || message == "") {
        alert("Please fill in all fields.");
        return false;
    }

    if (isValidEmail(email) == false) {
        alert("Please enter a valid email address.");
        return false;
    }

    if (isValidPhone(phone) == false) {
        alert("Please enter a valid phone number (digits only, at least 10).");
        return false;
    }

    alert("Thank you, " + name + "! Your message has been sent.");

    document.getElementById("contactForm").reset();
    return false;
}


// DAY 25: EVENTS AND FORM HANDLING

// 1. Select the counter elements
const display = document.querySelector("#display");
const addButton = document.querySelector("#addButton");
const subtractButton = document.querySelector("#subtractButton");
const resetButton = document.querySelector("#resetButton");

// Store the counter value
let count = 0;

// Function to update the counter display
function updateDisplay() {
    display.textContent = count;
}

// Add button
function addOne() {
    count++;
    updateDisplay();
}

addButton.addEventListener("click", addOne);

// Subtract button
function subtractOne() {
    count--;
    updateDisplay();
}

subtractButton.addEventListener("click", subtractOne);

// Reset button
function resetCount() {
    count = 0;
    updateDisplay();
}

resetButton.addEventListener("click", resetCount);


// 2. Live greeting
const nameInput = document.querySelector("#nameInput");
const greetingMessage = document.querySelector("#greetingMessage");

nameInput.addEventListener("input", function () {
    const name = nameInput.value.trim();

    if (name === "") {
        greetingMessage.textContent = "Hello, friend!";
    } else {
        greetingMessage.textContent = `Hello, ${name}!`;
    }
});


// 3. Sign-up form handling
const form = document.querySelector("#signupForm");
const message = document.querySelector("#message");

form.addEventListener("submit", function (event) {

    // Stop the page from reloading
    event.preventDefault();

    // Get the values entered in the form
    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();

    // Check if the details are valid
    if (name === "" || !email.includes("@")) {

        message.textContent = "Please enter your name and a valid email.";
        message.className = "error";

    } else {

        message.textContent = `Thank you, ${name}! You are signed up.`;
        message.className = "success";

        // Clear the form after successful submission
        form.reset();
    }
});


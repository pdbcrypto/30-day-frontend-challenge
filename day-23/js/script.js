
// DAY 23: JAVASCRIPT FUNCTIONS

// 1. GREETING FUNCTION

function greet(name = "friend") {
    return `Hello, ${name}!`;
}

console.log(greet("Perfect"));
console.log(greet("Ada"));
console.log(greet());


// 2. ADDITION FUNCTION

function add(a, b) {
    return a + b;
}

const sum = add(20, 30);

console.log("Addition result:", sum);


// 3. DISCOUNT CALCULATOR

function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

const discountedPrice = calculateDiscount(5000, 10);

console.log("Discounted price:", discountedPrice);


// 4. CHECK IF SOMEONE IS AN ADULT

function isAdult(age) {
    return age >= 18;
}

const age = 20;

if (isAdult(age)) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}


// 5. ARROW FUNCTION

const addArrow = (a, b) => a + b;

console.log("Arrow function result:", addArrow(15, 25));


// 6. FUNCTION SCOPE

function showMessage() {
    const message = "This variable belongs to the function.";

    console.log(message);
}

showMessage();

// The message variable cannot be accessed outside showMessage().

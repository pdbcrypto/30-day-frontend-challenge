
// DAY 21: JAVASCRIPT OPERATORS AND CONDITIONS

// 1. Arithmetic operators
const firstNumber = 20;
const secondNumber = 10;

console.log("ADDITION:", firstNumber + secondNumber);
console.log("SUBTRACTION:", firstNumber - secondNumber);
console.log("MULTIPLICATION:", firstNumber * secondNumber);
console.log("DIVISION:", firstNumber / secondNumber);
console.log("REMAINDER:", firstNumber % secondNumber);

// 2. Arithmetic shortcuts
let total = 10;

total += 5;
console.log("After += 5:", total);

total++;
console.log("After ++:", total);

// 3. Comparison operators
console.log("20 > 10:", 20 > 10);
console.log("20 < 10:", 20 < 10);
console.log("20 >= 20:", 20 >= 20);
console.log("10 <= 20:", 10 <= 20);
console.log("20 === 20:", 20 === 20);
console.log("20 !== 10:", 20 !== 10);

// 4. Voting eligibility checker
const ageInput = prompt("Enter your age:");
const votingAge = Number(ageInput);

if (ageInput === null || ageInput.trim() === "") {
    console.log("Please enter your age.");
} else if (!Number.isFinite(votingAge) || votingAge < 0) {
    console.log("Please enter a valid age.");
} else if (votingAge >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are too young to vote.");
}

// 5. Grade calculator
const scoreInput = prompt("Enter your examination score:");
const score = Number(scoreInput);

if (scoreInput === null || scoreInput.trim() === "") {
    console.log("Please enter a score.");
} else if (!Number.isFinite(score) || score < 0 || score > 100) {
    console.log("Please enter a valid score between 0 and 100.");
} else if (score >= 70) {
    console.log("Your grade is A.");
} else if (score >= 60) {
    console.log("Your grade is B.");
} else if (score >= 50) {
    console.log("Your grade is C.");
} else if (score >= 45) {
    console.log("Your grade is D.");
} else {
    console.log("Your grade is E.");
}

// 6. Logical AND (&&) - Login check
const username = "Perfect";
const password = "frontend123";

if (username === "Perfect" && password === "frontend123") {
    console.log("Login successful!");
} else {
    console.log("Incorrect username or password.");
}

// 7. Logical OR (||) - Weekend check
const day = "Saturday";

if (day === "Saturday" || day === "Sunday") {
    console.log("It is the weekend!");
} else {
    console.log("It is a weekday.");
}

// 8. Logical NOT (!) - Reverse a boolean value
const isLearning = true;

console.log("Am I not learning?", !isLearning);


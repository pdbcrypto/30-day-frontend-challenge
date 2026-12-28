
// DAY 22: JAVASCRIPT LOOPS AND ARRAYS

// 1. CREATE AN ARRAY OF FIVE HOBBIES

const hobbies = [
    "Reading",
    "Football",
    "Coding",
    "Graphic Design",
    "Learning"
];

// Print the first hobby
console.log("First hobby:", hobbies[0]);

// Print the number of hobbies
console.log("Number of hobbies:", hobbies.length);


// 2. CHANGE THE ARRAY

// Add a new hobby
hobbies.push("Music");

console.log("After adding:", hobbies);

// Remove the last hobby
hobbies.pop();

console.log("After removing the last hobby:", hobbies);

// Change one hobby using its index
hobbies[2] = "JavaScript";

console.log("After changing an item:", hobbies);


// 3. FOR LOOP: PRINT NUMBERS 1 TO 10

console.log("Numbers 1 to 10:");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// 4. MULTIPLICATION TABLE

const number = 7;

console.log("Multiplication table of", number);

for (let i = 1; i <= 12; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}


// 5. FOR...OF LOOP: PRINT EVERY HOBBY

console.log("My hobbies:");

for (const hobby of hobbies) {
    console.log("I enjoy " + hobby);
}


// 6. WHILE LOOP: COUNTDOWN FROM 5 TO 1

console.log("Countdown:");

let countdown = 5;

while (countdown > 0) {
    console.log(countdown);
    countdown--;
}

console.log("Go!");


// 7. ADD NUMBERS IN AN ARRAY

const numbers = [10, 20, 30, 40, 50];

let total = 0;

for (const num of numbers) {
    total += num;
}

console.log("Numbers:", numbers);
console.log("Total:", total);

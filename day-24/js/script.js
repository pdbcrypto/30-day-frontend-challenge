
// DAY 24: JAVASCRIPT DOM MANIPULATION

// 1. SELECT HTML ELEMENTS

const heading = document.querySelector("h1");
const description = document.querySelector("#description");
const list = document.querySelector("#hobbyList");
const image = document.querySelector("#profileImage");
const button = document.querySelector("#moodButton");


// 2. CHANGE THE HEADING TEXT

heading.textContent = "Hello from JavaScript!";


// 3. CHANGE THE HEADING STYLE

heading.style.color = "teal";


// 4. ADD A CSS CLASS

heading.classList.add("highlight");


// 5. TOGGLE A CSS CLASS

description.classList.add("highlight");

description.classList.toggle("highlight");

description.classList.toggle("highlight");


// 6. REMOVE A CSS CLASS

description.classList.remove("highlight");


// 7. CHANGE AN HTML ATTRIBUTE

image.setAttribute(
    "alt",
    "Updated profile picture of Perfect Deekor Bariaala"
);


// 8. CREATE A NEW HTML ELEMENT

const item = document.createElement("li");

item.textContent = "Learning JavaScript DOM Manipulation";

list.append(item);


// 9. CHANGE THE MOOD

heading.textContent = "Hello from JavaScript! Feeling Creative!";

document.body.classList.add("mood-two");

button.textContent = "Mood Changed!";

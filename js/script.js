// Part 1: Variable declarations and conditionals
const myNumber = 10;
const myString = "Hello, World!";
let isButtonActive = true;

if (myNumber > 5) {
    console.log("The number is greater than 5.");
} else {
    console.log("The number is 5 or less.");
}

// Part 2: At least 2 custom functions
function showMessage() {
    const messageElement = document.getElementById("message");
    if (messageElement) {
        messageElement.textContent = myString;
    }
}

function createListItem(text) {
    const listItem = document.createElement("li");
    listItem.textContent = text;
    return listItem;
}

// Part 3: At least 2 loop examples
const fruits = ["Apple", "Banana", "Cherry"];
const listElement = document.getElementById("list");

// For loop
for (let i = 0; i < fruits.length; i++) {
    const item = createListItem(fruits[i]);
    if (listElement) {
        listElement.appendChild(item);
    }
}

// For...of loop
for (const fruit of fruits) {
    console.log(fruit);
}


// Part 4: At least 3 DOM interactions
// 1. Get an element by its ID
const button = document.getElementById("myButton");

// 2. Add an event listener to the button
// Corrected line: removed the parentheses from showMessage
if (button) {
    button.addEventListener("click", showMessage);
}
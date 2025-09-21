/* ================================
   Part 1: Variables & Conditionals
   ================================ */
let age = 20;
let name = "Alex";

if (age >= 18) {
  console.log(name + " is an adult.");
} else {
  console.log(name + " is a minor.");
}

/* ================================
   Part 2: Custom Functions
   ================================ */
function greetUser(userName) {
  return "Hello, " + userName + "!";
}

function squareNumber(num) {
  return num * num;
}

// Call functions and log results
console.log(greetUser("Delta"));
console.log("Square of 5 is: " + squareNumber(5));

/* ================================
   Part 3: Loops
   ================================ */
// For loop
for (let i = 1; i <= 3; i++) {
  console.log("For loop count: " + i);
}

// While loop
let count = 1;
while (count <= 3) {
  console.log("While loop count: " + count);
  count++;
}

/* ================================
   Part 4: DOM Interactions
   ================================ */

// 1. Change text in a paragraph
document.getElementById("changeTextBtn").addEventListener("click", function() {
  document.getElementById("message").textContent = "The text has been changed!";
});

// 2. Add a new list item
document.getElementById("addItemBtn").addEventListener("click", function() {
  let newItem = document.createElement("li");
  newItem.textContent = "New Item";
  document.getElementById("itemList").appendChild(newItem);
});

// 3. Change color of paragraph
document.getElementById("changeColorBtn").addEventListener("click", function() {
  document.getElementById("message").style.color = "blue";
});
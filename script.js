
// Part 1: Variable Declarations & Conditionals

let userName = "Princess";
let age = 21;

if (age >= 18) {
    console.log(userName + " is an adult 🎉");
} else {
    console.log(userName + " is a minor ❌");
}


// Part 2: Custom Functions


// Function 1: greet user
function greetUser(name) {
    alert("Hello, " + name + "! 🌸 Welcome to my interactive page!");
}

// Function 2: sum two numbers
function sumNumbers(a, b) {
    alert("The sum of " + a + " + " + b + " is " + (a + b) + " 🧮");
}


// Part 3: Loop Examples


// Loop Example 1: for loop - used in DOM interaction
// Loop Example 2: while loop - used in console
let counter = 1;
while (counter <= 3) {
    console.log("Counter loop: " + counter);
    counter++;
}


// Part 4: DOM Interactions


const messageEl = document.getElementById("message");
const greetBtn = document.getElementById("greetBtn");
const sumBtn = document.getElementById("sumBtn");
const loopBtn = document.getElementById("loopBtn");
const listContainer = document.getElementById("listContainer");

// Interaction 1: Greet user
greetBtn.addEventListener("click", () => {
    greetUser(userName);
});

// Interaction 2: Sum numbers
sumBtn.addEventListener("click", () => {
    let num1 = parseInt(prompt("Enter first number:"));
    let num2 = parseInt(prompt("Enter second number:"));
    sumNumbers(num1, num2);
});

// Interaction 3: Add list items dynamically
loopBtn.addEventListener("click", () => {
    listContainer.innerHTML = ""; // clear previous list
    for (let i = 1; i <= 5; i++) {
        let listItem = document.createElement("p");
        listItem.textContent = "🌈 Web development week " + i;
        listContainer.appendChild(listItem);

        // Interaction 4: Change color on click (extra fun)
        listItem.addEventListener("click", () => {
            listItem.style.color = "#" + Math.floor(Math.random()*16777215).toString(16);
        });
    }
});

// Interaction 5: Change background of main message on click
messageEl.addEventListener("click", () => {
    messageEl.style.backgroundColor = "#" + Math.floor(Math.random()*16777215).toString(16);
});

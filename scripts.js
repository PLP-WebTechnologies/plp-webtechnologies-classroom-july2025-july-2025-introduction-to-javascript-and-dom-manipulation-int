// ========================
// Part 1: JavaScript Basics
// ========================
let userName = "Samson"; // variable
let age = 22;
let isAdult = age >= 18; // conditional

if (isAdult) {
  document.getElementById("greeting").textContent =
    "Hello " + userName + ", you are an adult.";
} else {
  document.getElementById("greeting").textContent =
    "Hello " + userName + ", you are not an adult.";
}

// ========================
// Part 2: Functions
// ========================
// Function 1: Add two numbers
function addNumbers(a, b) {
  return a + b;
}

// Function 2: Calculate total price with tax
function calculateTotal(price, taxRate) {
  return price + price * taxRate;
}

function showTotal() {
  let total = calculateTotal(100, 0.15); // example: $100 + 15% tax
  document.getElementById("totalResult").textContent = "Total price: $" + total;
}

// ========================
// Part 3: Loops
// ========================
// Example 1: For loop countdown
function showCountdown() {
  let list = document.getElementById("countdownList");
  list.innerHTML = ""; // clear before adding

  for (let i = 5; i > 0; i--) {
    let li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
  }

  let li = document.createElement("li");
  li.textContent = "Blast off! 🚀";
  list.appendChild(li);
}

// Example 2: While loop
let numbers = [2, 4, 6, 8];
let index = 0;
while (index < numbers.length) {
  console.log("Number:", numbers[index]);
  index++;
}

// ========================
// Part 4: DOM Manipulation
// ========================
let toggleBtn = document.getElementById("toggleBtn");
let domText = document.getElementById("domText");

toggleBtn.addEventListener("click", function () {
  domText.classList.toggle("highlight");
});

// Extra DOM example: Create element dynamically
let newPara = document.createElement("p");
newPara.textContent = "This paragraph was added using JavaScript!";
document.getElementById("dom").appendChild(newPara);

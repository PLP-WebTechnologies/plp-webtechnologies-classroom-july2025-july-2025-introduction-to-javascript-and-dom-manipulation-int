// ===============================================
//  PART 1: JavaScript Basics
// ===============================================

let userName = prompt("Enter your name:");
let hour = new Date().getHours();

function showGreeting() {
  let greeting;
  if (hour < 12) {
    greeting = `Good morning, ${userName}!`;
  } else if (hour < 18) {
    greeting = `Good afternoon, ${userName}!`;
  } else {
    greeting = `Good evening, ${userName}!`;
  }
  document.getElementById("greeting").textContent = greeting;
}

// ===============================================
//  PART 2: Functions
// ===============================================

function calculateTotal() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(num1) || isNaN(num2)) {
    document.getElementById("result").textContent = "Please enter valid numbers.";
    return;
  }

  let total = num1 + num2;
  document.getElementById("result").textContent = `Total: ${total}`;
}

function formatName(name) {
  return name.trim().charAt(0).toUpperCase() + name.slice(1).toLowerCase();
}

// ===============================================
//  PART 3: Loops
// ===============================================

function generateList() {
  const numberList = document.getElementById("numberList");
  numberList.innerHTML = "";

  for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    li.textContent = `Number ${i}`;
    numberList.appendChild(li);
  }

  console.log("Countdown:");
  let countdown = 5;
  while (countdown > 0) {
    console.log(countdown);
    countdown--;
  }
}

// ===============================================
//  PART 4: DOM Manipulation
// ===============================================

const toggleBtn = document.getElementById("toggleBtn");
const message = document.getElementById("message");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  message.textContent = document.body.classList.contains("dark-mode")
    ? "Dark mode activated 🌙"
    : "Light mode active ☀️";
});
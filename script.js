/* 
=========================================
🎯 PART 1: VARIABLES & CONDITIONALS
=========================================
*/
const introBtn = document.getElementById("introBtn");
introBtn.addEventListener("click", () => {
  let name = prompt("What's your name?");
  let age = prompt("How old are you?");
  age = parseInt(age);

  if (!name || isNaN(age)) {
    document.getElementById("greeting").textContent =
      "Please enter valid details!";
  } else if (age < 18) {
    document.getElementById("greeting").textContent =
      `Hey ${name}, you're still young — enjoy learning JavaScript! 👶`;
  } else {
    document.getElementById("greeting").textContent =
      `Welcome ${name}! Great to have an adult learner here. 🚀`;
  }
});

/* 
=========================================
❤️ PART 2: FUNCTIONS
=========================================
*/

// Function to add two numbers
function calculateTotal(num1, num2) {
  return num1 + num2;
}

// Function to display total
function showTotal() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  const resultElement = document.getElementById("result");

  if (isNaN(n1) || isNaN(n2)) {
    resultElement.textContent = "Please enter valid numbers.";
  } else {
    const total = calculateTotal(n1, n2);
    resultElement.textContent = `✅ Total = ${total}`;
  }
}

document.getElementById("calcBtn").addEventListener("click", showTotal);

/* 
=========================================
🔁 PART 3: LOOPS
=========================================
*/
const loopBtn = document.getElementById("loopBtn");
const countdownElement = document.getElementById("countdown");

loopBtn.addEventListener("click", () => {
  countdownElement.textContent = "";
  for (let i = 5; i >= 1; i--) {
    setTimeout(() => {
      countdownElement.textContent = `⏳ Counting down: ${i}`;
      if (i === 1) countdownElement.textContent = "🎉 Done!";
    }, (6 - i) * 700);
  }
});

/* 
=========================================
🌐 PART 4: DOM MANIPULATION
=========================================
*/
const toggleBtn = document.getElementById("toggleBtn");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

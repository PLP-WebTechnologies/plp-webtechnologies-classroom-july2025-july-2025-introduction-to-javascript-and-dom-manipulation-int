
// Variables and conditionals
let userAge = 20;
if (userAge >= 18) {
    console.log("You are an adult ✅");
} else {
    console.log("You are a minor ❌");
}


// Function to greet the user
function greetUser(name) {
    return `Hello, ${name}! 👋 Welcome to my page.`;
}

// Function to calculate square
function squareNumber(num) {
    return num * num;
}

// Loop: Generate numbers 1 to 5
let result = "";
for (let i = 1; i <= 5; i++) {
    result += i + " ";
}
document.getElementById("loopResult").innerText = "Loop result: " + result;



document.getElementById("greetBtn").addEventListener("click", function() {
    let message = greetUser("Tito");
    alert(message);  
});

//Toggle sidebar background color
document.getElementById("toggleBtn").addEventListener("click", function() {
    let sidebar = document.querySelector("aside");
    sidebar.style.backgroundColor =
        sidebar.style.backgroundColor === "lightblue" ? "#eee" : "lightblue";
});

//Change footer text dynamically
document.querySelector("footer p").innerText += " | Powered by JavaScript ⚡";



// ============================================
// PART 1: JavaScript Basics
// ============================================

// Global variables and data types
const appState = {
    userName: "JavaScript Learner",
    userScore: 0,
    isActive: true,
    programmingLanguages: ["JavaScript", "Python", "Java", "C++"],
    userPreferences: {
        theme: "dark",
        notifications: true,
        language: "en"
    }
};

/**
 * Validates user input for age and country
 * @param {number} age - User's age
 * @param {string} country - User's country
 * @returns {Object} Validation result with isValid and message
 */
function validateUserInput(age, country) {
    if (isNaN(age) || age <= 0) {
        return { isValid: false, message: "Please enter a valid age." };
    }
    
    if (country === "") {
        return { isValid: false, message: "Please select a country." };
    }
    
    return { isValid: true, message: "" };
}

/**
 * Determines eligibility based on age and country
 * @param {number} age - User's age
 * @param {string} country - User's country
 * @returns {string} HTML message with eligibility results
 */
function checkEligibility(age, country) {
    let message = "";
    
    if (age >= 18) {
        message += `<p>✅ You are <strong>eligible</strong> for our main services.</p>`;
        
        // Country-specific messages
        if (country === "US" || country === "CA") {
            message += `<p>🌎 You're from North America. Special offers available!</p>`;
        } else if (country === "UK" || country === "AU") {
            message += `<p>🌍 You're from an English-speaking country. Welcome!</p>`;
        } else {
            message += `<p>🌏 Welcome to our international services!</p>`;
        }
        
        // Age-specific benefits
        if (age >= 65) {
            message += `<p>👵 Senior discount available!</p>`;
        }
    } else {
        message += `<p>❌ You are <strong>not eligible</strong> for our main services.</p>`;
        message += `<p>🔞 You must be 18 or older. Please check our youth programs.</p>`;
    }
    
    // Update user score
    appState.userScore = age * 10;
    message += `<p>📊 Your current score: <strong>${appState.userScore}</strong></p>`;
    
    return message;
}

// Event handler for Part 1
function handleEligibilityCheck() {
    const ageInput = document.getElementById('user-age');
    const countrySelect = document.getElementById('user-country');
    const outputDiv = document.getElementById('part1-output');
    
    const age = parseInt(ageInput.value);
    const country = countrySelect.value;
    
    const validation = validateUserInput(age, country);
    if (!validation.isValid) {
        outputDiv.innerHTML = `<p style='color: red;'>${validation.message}</p>`;
        return;
    }
    
    const message = checkEligibility(age, country);
    outputDiv.innerHTML = message;
}

// ============================================
// PART 2: JavaScript Functions
// ============================================

/**
 * Calculates total price with tax
 * @param {number} price - Original price
 * @param {number} taxRate - Tax rate percentage
 * @returns {Object|string} Calculation result or error message
 */
function calculateTotal(price, taxRate) {
    // Input validation
    if (isNaN(price) || price < 0) {
        return "Invalid price entered";
    }
    
    if (isNaN(taxRate) || taxRate < 0) {
        return "Invalid tax rate entered";
    }
    
    const taxAmount = price * (taxRate / 100);
    const total = price + taxAmount;
    
    return {
        originalPrice: price,
        taxRate: taxRate,
        taxAmount: taxAmount,
        total: total
    };
}

/**
 * Formats text with different styles
 * @param {string} text - Text to format
 * @param {string} style - Formatting style
 * @returns {string} Formatted text
 */
function formatText(text, style = "normal") {
    if (!text || text.trim() === "") {
        return "No text provided";
    }
    
    switch(style) {
        case "uppercase":
            return text.toUpperCase();
        case "lowercase":
            return text.toLowerCase();
        case "capitalize":
            return text.replace(/\b\w/g, char => char.toUpperCase());
        case "reverse":
            return text.split('').reverse().join('');
        default:
            return text;
    }
}

/**
 * Checks if a number is prime
 * @param {number} number - Number to check
 * @returns {boolean} True if number is prime
 */
function isPrime(number) {
    if (number < 2) return false;
    if (number === 2) return true;
    if (number % 2 === 0) return false;
    
    for (let i = 3; i <= Math.sqrt(number); i += 2) {
        if (number % i === 0) return false;
    }
    
    return true;
}

// Event handlers for Part 2
function handleCalculateTotal() {
    const price = parseFloat(document.getElementById('price-input').value);
    const taxRate = parseFloat(document.getElementById('tax-rate').value);
    const outputDiv = document.getElementById('part2-output');
    
    const result = calculateTotal(price, taxRate);
    
    if (typeof result === 'string') {
        outputDiv.innerHTML = `<p style="color: red;">${result}</p>`;
    } else {
        outputDiv.innerHTML = `
            <p>Original Price: $${result.originalPrice.toFixed(2)}</p>
            <p>Tax Rate: ${result.taxRate}%</p>
            <p>Tax Amount: $${result.taxAmount.toFixed(2)}</p>
            <p><strong>Total: $${result.total.toFixed(2)}</strong></p>
        `;
    }
}

function handleFormatText() {
    const text = document.getElementById('text-to-format').value;
    const outputDiv = document.getElementById('part2-output');
    
    let outputHTML = `<h4>Text Formatting Results:</h4>`;
    outputHTML += `<p><strong>Original:</strong> ${text}</p>`;
    outputHTML += `<p><strong>Uppercase:</strong> ${formatText(text, 'uppercase')}</p>`;
    outputHTML += `<p><strong>Lowercase:</strong> ${formatText(text, 'lowercase')}</p>`;
    outputHTML += `<p><strong>Capitalized:</strong> ${formatText(text, 'capitalize')}</p>`;
    outputHTML += `<p><strong>Reversed:</strong> ${formatText(text, 'reverse')}</p>`;
    
    // Also demonstrate prime number function
    const randomNum = Math.floor(Math.random() * 100) + 1;
    outputHTML += `<p><strong>Random Prime Check:</strong> ${randomNum} is ${isPrime(randomNum) ? 'prime' : 'not prime'}</p>`;
    
    outputDiv.innerHTML = outputHTML;
}

// ============================================
// PART 3: JavaScript Loops
// ============================================

/**
 * Generates a sequence of numbers using a for loop
 * @param {number} count - Number of elements to generate
 * @returns {Object} Generated elements and sum
 */
function generateNumberSequence(count) {
    const numbers = [];
    let sum = 0;
    
    // For loop to generate numbers
    for (let i = 1; i <= count; i++) {
        numbers.push(i);
        sum += i;
    }
    
    return { numbers, sum };
}

/**
 * Creates user cards from a list of names
 * @param {string} userList - Comma-separated list of names
 * @returns {Array} Array of user card objects
 */
function createUserCards(userList) {
    const names = userList.split(',').map(name => name.trim()).filter(name => name !== '');
    const userCards = [];
    
    // forEach loop to process each name
    names.forEach((name, index) => {
        const userId = Math.floor(Math.random() * 10000) + 1;
        userCards.push({
            id: index + 1,
            name: name,
            userId: userId,
            status: index % 2 === 0 ? 'Active' : 'Inactive'
        });
    });
    
    return userCards;
}

/**
 * Gets name lengths using for...of loop
 * @param {Array} names - Array of names
 * @returns {Array} Array of name length information
 */
function getNameLengths(names) {
    const nameLengths = [];
    for (const name of names) {
        nameLengths.push(`${name} (${name.length} chars)`);
    }
    return nameLengths;
}

// Event handlers for Part 3
function handleGenerateNumbers() {
    const count = parseInt(document.getElementById('loop-count').value);
    const numberSequenceDiv = document.getElementById('number-sequence');
    
    // Input validation
    if (isNaN(count) || count < 1 || count > 20) {
        numberSequenceDiv.innerHTML = "<p style='color: red;'>Please enter a number between 1 and 20.</p>";
        return;
    }
    
    // Clear previous content
    numberSequenceDiv.innerHTML = '';
    
    const { numbers, sum } = generateNumberSequence(count);
    
    // Create number boxes
    numbers.forEach(number => {
        const numberBox = document.createElement('div');
        numberBox.className = 'number-box';
        numberBox.textContent = number;
        numberBox.id = `number-${number}`;
        numberSequenceDiv.appendChild(numberBox);
    });
    
    // Display sum
    const sumElement = document.createElement('p');
    sumElement.style.marginTop = '10px';
    sumElement.textContent = `Sum of numbers from 1 to ${count} is ${sum}`;
    numberSequenceDiv.appendChild(sumElement);
}

function handleCreateUserCards() {
    const userListInput = document.getElementById('user-list').value;
    const userCardsContainer = document.getElementById('user-cards-container');
    
    if (!userListInput.trim()) {
        userCardsContainer.innerHTML = "<p style='color: red;'>Please enter some names.</p>";
        return;
    }
    
    // Clear previous content
    userCardsContainer.innerHTML = '';
    
    const userCards = createUserCards(userListInput);
    const names = userListInput.split(',').map(name => name.trim()).filter(name => name !== '');
    
    // Create user cards
    userCards.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        userCard.innerHTML = `
            <h4>User #${user.id}</h4>
            <p><strong>Name:</strong> ${user.name}</p>
            <p><strong>User ID:</strong> ${user.userId}</p>
            <p><strong>Status:</strong> ${user.status}</p>
        `;
        userCardsContainer.appendChild(userCard);
    });
    
    // Display name lengths
    const nameLengths = getNameLengths(names);
    const lengthInfo = document.createElement('p');
    lengthInfo.textContent = `Name lengths: ${nameLengths.join(', ')}`;
    userCardsContainer.appendChild(lengthInfo);
}

function handleToggleHighlight() {
    const numberBoxes = document.querySelectorAll('.number-box');
    
    // Using a for loop to toggle classes
    for (let i = 0; i < numberBoxes.length; i++) {
        const number = parseInt(numberBoxes[i].textContent);
        if (number % 2 === 0) {
            numberBoxes[i].classList.toggle('highlight');
        }
    }
}

// ============================================
// PART 4: DOM Manipulation
// ============================================

const domManager = {
    elementCounter: 1,
    contentChanged: false,
    
    /**
     * Toggles active state of DOM element
     * @param {HTMLElement} element - DOM element to toggle
     */
    toggleElementState(element) {
        element.classList.toggle('active');
    },
    
    /**
     * Changes content of DOM element
     * @param {HTMLElement} element - DOM element to modify
     */
    changeElementContent(element) {
        if (!this.contentChanged) {
            element.innerHTML = `
                <h3>DOM Element 2 (Updated)</h3>
                <p>This content has been dynamically changed!</p>
                <p>Current time: ${new Date().toLocaleTimeString()}</p>
            `;
            element.style.backgroundColor = '#e6f7ff';
            this.contentChanged = true;
        } else {
            element.innerHTML = `
                <h3>DOM Element 2</h3>
                <p>This element will change when you click the button below.</p>
            `;
            element.style.backgroundColor = '';
            this.contentChanged = false;
        }
    },
    
    /**
     * Creates and adds a new DOM element
     * @param {string} text - Text content for new element
     * @param {HTMLElement} container - Container to append new element to
     */
    addNewElement(text, container) {
        const newElement = document.createElement('div');
        newElement.className = 'dom-element';
        newElement.innerHTML = `
            <h3>Dynamic Element ${this.elementCounter}</h3>
            <p>${text}</p>
            <button class="remove-specific">Remove This</button>
        `;
        
        // Add event listener to the remove button
        newElement.querySelector('.remove-specific').addEventListener('click', () => {
            container.removeChild(newElement);
        });
        
        container.appendChild(newElement);
        this.elementCounter++;
    },
    
    /**
     * Removes the last element from container
     * @param {HTMLElement} container - Container to remove from
     */
    removeLastElement(container) {
        const elements = container.querySelectorAll('.dom-element');
        if (elements.length > 0) {
            container.removeChild(elements[elements.length - 1]);
            this.elementCounter = Math.max(1, this.elementCounter - 1);
        }
    }
};

// Additional DOM utilities
const domUtils = {
    /**
     * Changes page title when window loses focus
     */
    setupTitleChange() {
        const originalTitle = document.title;
        
        window.addEventListener('focus', () => {
            document.title = originalTitle;
        });
        
        window.addEventListener('blur', () => {
            document.title = "Come back! 😊";
        });
    }
};

// ============================================
// EVENT LISTENER SETUP
// ============================================

/**
 * Initializes all event listeners
 */
function initializeEventListeners() {
    // Part 1: JavaScript Basics
    document.getElementById('check-eligibility').addEventListener('click', handleEligibilityCheck);
    
    // Part 2: JavaScript Functions
    document.getElementById('calculate-total').addEventListener('click', handleCalculateTotal);
    document.getElementById('format-text').addEventListener('click', handleFormatText);
    
    // Part 3: JavaScript Loops
    document.getElementById('generate-numbers').addEventListener('click', handleGenerateNumbers);
    document.getElementById('toggle-highlight').addEventListener('click', handleToggleHighlight);
    document.getElementById('create-user-cards').addEventListener('click', handleCreateUserCards);
    
    // Part 4: DOM Manipulation
    document.getElementById('dom-element-1').addEventListener('click', function() {
        domManager.toggleElementState(this);
    });
    
    document.getElementById('change-content').addEventListener('click', function() {
        const element = document.getElementById('dom-element-2');
        domManager.changeElementContent(element);
    });
    
    document.getElementById('add-element').addEventListener('click', function() {
        const newElementText = document.getElementById('new-element-text').value || 
                              `New Element ${domManager.elementCounter}`;
        const container = document.getElementById('dynamic-elements');
        domManager.addNewElement(newElementText, container);
        
        // Clear the input
        document.getElementById('new-element-text').value = '';
    });
    
    document.getElementById('remove-last-element').addEventListener('click', function() {
        const container = document.getElementById('dynamic-elements');
        domManager.removeLastElement(container);
    });
    
    // Additional DOM utilities
    domUtils.setupTitleChange();
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeEventListeners);

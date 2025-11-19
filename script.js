// Get the DOM elements
const primaryInput = document.getElementById("primaryInput");
const resultOutput = document.getElementById("resultOutput");
const primaryLabel = document.getElementById("primaryLabel");
const resultLabel = document.getElementById("resultLabel");
const formulaDisplay = document.getElementById("formulaDisplay");
const swapButton = document.getElementById("swapButton");
const messageElement = document.getElementById("message");

// State variable to track the current mode
let conversionMode = "C_to_F"; // Initial mode: Celsius to Fahrenheit

// --- Conversion Formulas ---

function celsiusToFahrenheit(c) {
  return c * 1.8 + 32;
}

function fahrenheitToCelsius(f) {
  return (f - 32) * (5 / 9);
}

// --- Main Conversion Logic ---

function convertTemperature() {
  const inputValue = parseFloat(primaryInput.value);

  // Clear previous output and messages
  resultOutput.textContent = "---";
  messageElement.textContent = "";

  // Check for valid input
  if (isNaN(inputValue) || primaryInput.value.trim() === "") {
    messageElement.textContent = "Please enter a valid temperature.";
    messageElement.style.color = "#dc3545";
    return;
  }

  let result;
  let resultUnit;

  if (conversionMode === "C_to_F") {
    // C to F
    result = celsiusToFahrenheit(inputValue);
    resultUnit = "°F";
    // Add specific messages for C to F
    if (inputValue >= 100)
      messageElement.textContent = "That's the boiling point of water!";
    else if (inputValue <= 0)
      messageElement.textContent = "That's the freezing point of water!";
  } else {
    // F to C
    result = fahrenheitToCelsius(inputValue);
    resultUnit = "°C";
    // Add specific messages for F to C
    if (inputValue >= 212)
      messageElement.textContent = "That's the boiling point of water!";
    else if (inputValue <= 32)
      messageElement.textContent = "That's the freezing point of water!";
  }

  // Round the result and display
  resultOutput.textContent = result.toFixed(2) + " " + resultUnit;
  messageElement.style.color = "#666"; // Reset color for general messages
}

// --- Swap Units Logic ---

function swapUnits() {
  // 1. Toggle the mode
  if (conversionMode === "C_to_F") {
    conversionMode = "F_to_C";
  } else {
    conversionMode = "C_to_F";
  }

  // 2. Update the UI based on the new mode
  if (conversionMode === "C_to_F") {
    primaryLabel.textContent = "Enter Celsius (°C):";
    resultLabel.textContent = "Fahrenheit Result (°F):";
    formulaDisplay.innerHTML = "Formula: F = C &times; 1.8 + 32";
    primaryInput.placeholder = "e.g., 25";
  } else {
    primaryLabel.textContent = "Enter Fahrenheit (°F):";
    resultLabel.textContent = "Celsius Result (°C):";
    formulaDisplay.innerHTML = "Formula: C = (F - 32) &times; 5/9";
    primaryInput.placeholder = "e.g., 77";
  }

  // 3. Clear input and run conversion to refresh output
  primaryInput.value = "";
  convertTemperature();
}

// --- Event Listeners ---

// Attach the main conversion function to the input event
primaryInput.addEventListener("input", convertTemperature);

// Attach the swap function to the button click
swapButton.addEventListener("click", swapUnits);

// Initialize the state on load
convertTemperature();

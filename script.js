import { calculate, percentage } from "./calculator.js";
// Store result
let result = null;

// Create the operations
// Create the digits' pad
const digits = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "%", "0", "."];
const digitPad = digits.map((digit) => {
  const btn = document.createElement("button");
  btn.textContent = digit;
  return btn;
});

// Create classic operators pad
const operators = ["÷", "×", "-", "+"];
const operatorsPad = operators.map((op) => {
  const btn = document.createElement("button");
  btn.textContent = op;
  return btn;
});

// Create 'result', 'clear' and 'backspace' buttons
const equal = document.createElement("button");
equal.textContent = "=";
equal.setAttribute(
  "style",
  "background : rgb(46, 225, 49); color: white; flex: 2",
);

const clear = document.createElement("button");
clear.setAttribute(
  "style",
  "background : rgb(255, 60, 79); color: white; flex: 1",
);
clear.textContent = "✖";

const backspace = document.createElement("button");
backspace.setAttribute(
  "style",
  "background : rgb(255, 185, 63); color: white; flex: 1",
);
backspace.textContent = "⬅";

// Append the fore-created elements to proper divs
const digitDiv = document.querySelector(".digits");
for (let digit of digitPad) {
  digitDiv.appendChild(digit);
}

const opDiv = document.querySelector(".classicOperators");
for (let op of operatorsPad) {
  opDiv.appendChild(op);
}

const resClr = document.querySelector(".result-clear");
resClr.appendChild(backspace);
resClr.appendChild(clear);
resClr.appendChild(equal);

// Create the logic to take and display the user input
const inputDisplay = document.querySelector(".input-display");
let userInput = "";
digitDiv.addEventListener("click", (event) => {
  const entry = event.target.textContent;

  // Ignore clicks that are not on a button
  if (event.target.tagName !== "BUTTON") return;

  resultDisplay.textContent = "";

  // Handle percentage input
  if (entry === "%") {
    const lastInput = userInput[userInput.length - 1];

    // Percentage requires a valid preceding number
    if (
      !userInput ||
      operators.includes(lastInput) ||
      userInput.includes("%")
    ) {
      return;
    }

    userInput += "%";
    inputDisplay.textContent = userInput;
    return;
  }

  // Prevent adding digits after a percentage
  if (userInput.endsWith("%")) return;

  // Check if input after the last operator is decimal
  let op = [...userInput].find((a) => operators.includes(a));
  let isDecimal;
  if (op) {
    isDecimal = userInput.split(op)[1].includes(".");
  } else {
    isDecimal = userInput.includes(".");
  }

  // Check if the last entry is an operator
  const isLastOp = operators.includes(userInput[userInput.length - 1]);
  if (entry == "." && (!userInput || isLastOp)) {
    // Append leading 0 if input is empty with or last entry is an operator
    userInput = userInput + "0.";
  } else if (entry == "." && isDecimal) {
    // Prevent additional decimal dot in the input
  } else {
    switch (entry) {
      case "1":
        userInput = userInput + "1";
        break;
      case "2":
        userInput = userInput + "2";
        break;
      case "3":
        userInput = userInput + "3";
        break;
      case "4":
        userInput = userInput + "4";
        break;
      case "5":
        userInput = userInput + "5";
        break;
      case "6":
        userInput = userInput + "6";
        break;
      case "7":
        userInput = userInput + "7";
        break;
      case "8":
        userInput = userInput + "8";
        break;
      case "9":
        userInput = userInput + "9";
        break;
      case "0":
        userInput = userInput + "0";
        break;
      case ".":
        userInput = userInput + ".";
        break;
      default:
        break;
    }
  }
  inputDisplay.textContent = userInput;
});

// Create the logic to clear input
function clearInput() {
  userInput = "";
  inputDisplay.textContent = "";
}
clear.addEventListener("click", clearInput);

// Create the logic for backspace
backspace.addEventListener("click", () => {
  userInput = userInput.slice(0, -1);
  inputDisplay.textContent = userInput;
});

// Create logic for computation.
function compute(input) {
  // Find the mathematical operator
  const operator = operators.find((op) => input.includes(op));

  // Handle standalone percentage: 50% = 0.5
  if (!operator) {
    if (input.endsWith("%")) {
      result = percentage(Number(input.slice(0, -1)));
      return result;
    }

    result = Number(input);
    return result;
  }

  // Extract the two operands
  const [left, right] = input.split(operator);

  // Detect percentage operands
  const leftIsPercentage = left.endsWith("%");
  const rightIsPercentage = right.endsWith("%");

  const leftValue = leftIsPercentage
    ? percentage(Number(left.slice(0, -1)))
    : Number(left);

  const rightValue = rightIsPercentage
    ? Number(right.slice(0, -1))
    : Number(right);

  // Calculate the result
  result = calculate(leftValue, operator, rightValue, rightIsPercentage);

  return result;
}

// Create logic for operators
opDiv.addEventListener("click", (event) => {
  if (event.target.tagName !== "BUTTON") return;

  resultDisplay.textContent = "";

  const key = event.target.textContent;
  const lastInput = userInput[userInput.length - 1];

  if (!userInput) return;

  // Replace the previous operator if necessary
  if (operators.includes(lastInput)) {
    userInput = userInput.slice(0, -1) + key;
  } else {
    // Compute the previous operation before chaining
    const hasOperator = operators.some((op) => userInput.includes(op));

    if (hasOperator) {
      try {
        compute(userInput);
        userInput = String(result);
      } catch (error) {
        resultDisplay.textContent = "Error";
        return;
      }
    }

    userInput += key;
  }

  inputDisplay.textContent = userInput;
});

// Add logic to get and display result.
const resultDisplay = document.querySelector(".result-display");

equal.addEventListener("click", () => {
  if (!userInput) return;

  const lastInput = userInput[userInput.length - 1];

  // Do not calculate incomplete expressions
  if (operators.includes(lastInput)) return;

  try {
    compute(userInput);

    inputDisplay.textContent = "";
    userInput = "";

    resultDisplay.textContent = result;
  } catch (error) {
    inputDisplay.textContent = "";
    userInput = "";

    resultDisplay.textContent = "Error";
  }
});

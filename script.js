"use strict";

const keypad = document.querySelector("#keypad");
const resultDisplay = document.querySelector("#result");
const expressionDisplay = document.querySelector("#expression");

const operatorSymbols = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷"
};

let currentInput = "0";
let previousValue = null;
let operator = null;
let waitingForOperand = false;
let expression = "";
let hasError = false;

function formatNumber(value) {
  return new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 10
  }).format(value);
}

function render() {
  const numericValue = Number(currentInput);
  resultDisplay.textContent = Number.isFinite(numericValue)
    ? formatNumber(numericValue)
    : currentInput;
  expressionDisplay.textContent = expression;
}

function enterDigit(digit) {
  if (hasError) clearCalculator();
  if (waitingForOperand) {
    currentInput = digit;
    waitingForOperand = false;
  } else if (currentInput === "0") {
    currentInput = digit;
  } else if (currentInput.replace("-", "").length < 15) {
    currentInput += digit;
  }
  render();
}

function enterDecimal() {
  if (hasError) clearCalculator();
  if (waitingForOperand) {
    currentInput = "0.";
    waitingForOperand = false;
  } else if (!currentInput.includes(".")) {
    currentInput += ".";
  }
  render();
}

function calculate(left, right, selectedOperator) {
  switch (selectedOperator) {
    case "+": return left + right;
    case "-": return left - right;
    case "*": return left * right;
    case "/": return right === 0 ? null : left / right;
    default: return right;
  }
}

function formatInput(value) {
  return formatNumber(Number(value));
}

function chooseOperator(nextOperator) {
  if (hasError) return;
  const inputValue = Number(currentInput);

  if (operator && !waitingForOperand) {
    const result = calculate(previousValue, inputValue, operator);
    if (result === null || !Number.isFinite(result)) {
      showError(result === null ? "Não é possível dividir por zero" : "Resultado fora do limite");
      return;
    }
    currentInput = String(Number(result.toPrecision(12)));
    previousValue = Number(currentInput);
  } else {
    previousValue = inputValue;
  }

  operator = nextOperator;
  waitingForOperand = true;
  expression = `${formatInput(currentInput)} ${operatorSymbols[nextOperator]}`;
  render();
}

function showError(message) {
  currentInput = message;
  previousValue = null;
  operator = null;
  waitingForOperand = true;
  expression = "";
  hasError = true;
  resultDisplay.textContent = message;
  expressionDisplay.textContent = "";
}

function equals() {
  if (!operator || previousValue === null || waitingForOperand || hasError) return;
  const left = previousValue;
  const right = Number(currentInput);
  const selectedOperator = operator;
  const result = calculate(left, right, selectedOperator);

  if (result === null || !Number.isFinite(result)) {
    showError(result === null ? "Não é possível dividir por zero" : "Resultado fora do limite");
    return;
  }

  expression = `${formatInput(String(left))} ${operatorSymbols[selectedOperator]} ${formatInput(currentInput)} =`;
  currentInput = String(Number(result.toPrecision(12)));
  previousValue = null;
  operator = null;
  waitingForOperand = true;
  render();
}

function clearCalculator() {
  currentInput = "0";
  previousValue = null;
  operator = null;
  waitingForOperand = false;
  expression = "";
  hasError = false;
  render();
}

function backspace() {
  if (hasError) {
    clearCalculator();
    return;
  }
  if (waitingForOperand) return;
  currentInput = currentInput.length > 1
    ? currentInput.slice(0, -1)
    : "0";
  if (currentInput === "-") currentInput = "0";
  render();
}

function handleAction(action) {
  if (action === "clear") clearCalculator();
  if (action === "backspace") backspace();
  if (action === "decimal") enterDecimal();
  if (action === "equals") equals();
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.digit !== undefined) enterDigit(button.dataset.digit);
  if (button.dataset.operator) chooseOperator(button.dataset.operator);
  if (button.dataset.action) handleAction(button.dataset.action);
});

document.addEventListener("keydown", (event) => {
  if (/^\d$/.test(event.key)) {
    enterDigit(event.key);
  } else if (event.key === "." || event.key === ",") {
    enterDecimal();
  } else if (Object.hasOwn(operatorSymbols, event.key)) {
    chooseOperator(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    equals();
  } else if (event.key === "Backspace") {
    backspace();
  } else if (event.key === "Escape" || event.key === "Delete") {
    clearCalculator();
  }
});

render();

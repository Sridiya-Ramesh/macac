let currentOperand = '0';
let previousOperand = '';
let operation = undefined;

const currentDisplay = document.getElementById('current-operand');
const previousDisplay = document.getElementById('previous-operand');

function updateDisplay() {
  currentDisplay.innerText = currentOperand;
  previousDisplay.innerText = operation ? `${previousOperand} ${operation}` : '';
}

function appendNumber(number) {
  if (number === '.' && currentOperand.includes('.')) return;
  if (currentOperand === '0' && number !== '.') {
    currentOperand = number;
  } else {
    currentOperand += number;
  }
  updateDisplay();
}

function chooseOperation(op) {
  if (currentOperand === '') return;
  if (previousOperand !== '') {
    compute();
  }
  operation = op;
  previousOperand = currentOperand;
  currentOperand = '';
  updateDisplay();
}

function compute() {
  let computation;
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return;

  switch (operation) {
    case '+': computation = prev + current; break;
    case '-': computation = prev - current; break;
    case '×': computation = prev * current; break;
    case '÷':
      if (current === 0) {
        alert("Cannot divide by zero");
        clearAll();
        return;
      }
      computation = prev / current;
      break;
    default: return;
  }

  currentOperand = Math.round(computation * 100000000) / 100000000 + '';
  operation = undefined;
  previousOperand = '';
  updateDisplay();
}

function clearAll() {
  currentOperand = '0';
  previousOperand = '';
  operation = undefined;
  updateDisplay();
}

function deleteLast() {
  currentOperand = currentOperand.toString().slice(0, -1);
  if (currentOperand === '') currentOperand = '0';
  updateDisplay();
}

function applyPercent() {
  currentOperand = (parseFloat(currentOperand) / 100).toString();
  updateDisplay();
}

document.querySelectorAll('.number').forEach(btn => {
  btn.addEventListener('click', () => appendNumber(btn.dataset.number));
});

document.querySelectorAll('.operator').forEach(btn => {
  btn.addEventListener('click', () => chooseOperation(btn.dataset.operator));
});

document.querySelector('[data-action="equals"]').addEventListener('click', compute);
document.querySelector('[data-action="clear"]').addEventListener('click', clearAll);
document.querySelector('[data-action="delete"]').addEventListener('click', deleteLast);
document.querySelector('[data-action="percent"]').addEventListener('click', applyPercent);
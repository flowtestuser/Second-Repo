import { createCalculator } from './calculator.mjs';

const calculator = createCalculator();
const display = document.querySelector('#display');
const expression = document.querySelector('#expression');

function press(key) {
  const next = calculator.press(key);
  display.value = next.display;
  display.classList.toggle('compact', next.display.length > 8);
  expression.textContent = next.display === 'Error' ? 'Cannot divide by zero or show this result' : next.expression;
}

document.querySelector('.keypad').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-key]');
  if (button) press(button.dataset.key);
});

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === 'Enter' && event.target instanceof HTMLButtonElement && event.target.matches(':focus-visible')) return;
  const key = event.key === 'Enter' ? '=' : event.key;
  if (!/^[0-9.+*/%=-]$/.test(key) && key !== 'Escape' && key !== 'Backspace') return;
  event.preventDefault();
  press(key);
});

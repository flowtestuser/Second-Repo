export const operatorLabels = Object.freeze({ '+': '+', '-': '−', '*': '×', '/': '÷' });

const initialState = { display: '0', left: null, operator: null, replace: true, expression: '' };

export function createCalculator() {
  let state = { ...initialState };

  function evaluate(left, operator, right) {
    const a = Number(left);
    const b = Number(right);
    const value = operator === '+' ? a + b : operator === '-' ? a - b : operator === '*' ? a * b : a / b;
    return format(value);
  }

  function format(value) {
    return Number.isFinite(value) ? String(Number(value.toPrecision(12))) : 'Error';
  }

  return {
    press(key) {
      let { display, left, operator, replace, expression } = state;
      if (key === 'Escape' || display === 'Error') {
        ({ display, left, operator, replace, expression } = initialState);
        if (key !== 'Escape' && !/^[0-9.]$/.test(key)) key = null;
      }

      if (/^[0-9.]$/.test(key)) {
        if (replace || /e/i.test(display)) display = '0';
        if (!operator) expression = '';
        if (key === '.') {
          if (!display.includes('.')) display += '.';
        } else if (display.replace(/[-.]/g, '').length < 12) {
          display = display === '0' ? key : display + key;
        }
        replace = false;
      } else if (key === 'Backspace' && !replace && !/e/i.test(display)) {
        display = display.slice(0, -1);
        if (!display || display === '-') display = '0';
      } else if ((key === 'sign' || key === '%') && !(operator && replace)) {
        display = key === 'sign' ? format(-Number(display)) : format(Number(display) / 100);
        if (!operator) expression = '';
        replace = false;
      } else if (Object.hasOwn(operatorLabels, key)) {
        if (operator && !replace) display = evaluate(left, operator, display);
        left = display === 'Error' ? null : display;
        operator = left === null ? null : key;
        expression = operator ? `${left} ${operatorLabels[operator]}` : '';
        replace = true;
      } else if (key === '=' && operator && !replace) {
        expression = `${left} ${operatorLabels[operator]} ${display} =`;
        display = evaluate(left, operator, display);
        left = null;
        operator = null;
        replace = true;
      }

      state = { display, left, operator, replace, expression };
      return { display, expression };
    },
  };
}

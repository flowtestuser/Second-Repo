import assert from 'node:assert/strict';
import test from 'node:test';
import { createCalculator } from '../public/calculator.mjs';

function enter(calculator, keys) {
  let result;
  for (const key of keys) result = calculator.press(key);
  return result;
}

test('evaluates all four operators', () => {
  for (const [keys, display] of [['8+2=', '10'], ['8-2=', '6'], ['8*2=', '16'], ['8/2=', '4']]) {
    assert.equal(enter(createCalculator(), keys).display, display);
  }
});

test('chains operations left to right and replaces a pending operator', () => {
  assert.deepEqual(enter(createCalculator(), '2+3/*4='), { display: '20', expression: '5 × 4 =' });
});

test('accepts decimals without duplicate decimal points or floating point artifacts', () => {
  assert.equal(enter(createCalculator(), '.1+.2.=').display, '0.3');
});

test('changes sign and converts a percentage to a decimal', () => {
  assert.equal(enter(createCalculator(), ['5', '0', 'sign', '%']).display, '-0.5');
});

test('uses a percentage operand even when it is written in scientific notation', () => {
  assert.equal(enter(createCalculator(), '2*.000001%=').display, '2e-8');
});

test('deletes digits and clears a pending operation', () => {
  const calculator = createCalculator();
  assert.equal(enter(calculator, ['4', '2', 'Backspace']).display, '4');
  assert.deepEqual(enter(calculator, ['+', 'Escape']), { display: '0', expression: '' });
  assert.equal(enter(calculator, '8=').display, '8');
});

test('reports division by zero and recovers on new input', () => {
  const calculator = createCalculator();
  assert.equal(enter(calculator, '8/0=').display, 'Error');
  assert.deepEqual(calculator.press('3'), { display: '3', expression: '' });
});

test('starts a fresh number after equals but can reuse the result with an operator', () => {
  const calculator = createCalculator();
  assert.equal(enter(calculator, '5+5=*2=').display, '20');
  assert.equal(calculator.press('7').display, '7');
});

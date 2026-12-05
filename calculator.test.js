import { test } from "node:test";
import assert from "node:assert/strict";

import { calculate, percentage } from "./calculator.js";

// Normal calculations
test("200 + 10 should return 210", () => {
  assert.equal(calculate(200, "+", 10), 220);
});

test("200 - 10 should return 190", () => {
  assert.equal(calculate(200, "-", 10), 190);
});

test("200 × 10 should return 2000", () => {
  assert.equal(calculate(200, "×", 10), 2000);
});

test("200 ÷ 10 should return 20", () => {
  assert.equal(calculate(200, "÷", 10), 20);
});

// Percentage calculations
test("50% should return 0.5", () => {
  assert.equal(percentage(50), 0.5);
});

test("Adding 10% to 200 should return 220", () => {
  assert.equal(calculate(200, "+", 10, true), 220);
});

test("Subtracting 10% from 200 should return 180", () => {
  assert.equal(calculate(200, "-", 10, true), 180);
});

test("Multiplying 200 by 10% should return 20", () => {
  assert.equal(calculate(200, "×", 10, true), 20);
});

test("Dividing 200 by 10% should return 2000", () => {
  assert.equal(calculate(200, "÷", 10, true), 2000);
});

// Error handling
test("Division by zero should throw an error", () => {
  assert.throws(() => calculate(200, "÷", 0), /Division by zero/);
});

test("Unknown operators should throw an error", () => {
  assert.throws(() => calculate(200, "^", 10), /Unknown operator/);
});

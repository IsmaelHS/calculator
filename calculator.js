export function percentage(value) {
  if (!Number.isFinite(value)) {
    throw new Error("Invalid percentage value");
  }

  return value / 100;
}

export function calculate(a, operator, b, isPercentage = false) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error("Operands must be finite numbers");
  }

  // Convert the second operand when % is pressed
  const operand = isPercentage ? percentage(b) : b;

  switch (operator) {
    case "+":
      return isPercentage ? a + a * operand : a + operand;

    case "-":
      return isPercentage ? a - a * operand : a - operand;

    case "×":
      return a * operand;

    case "÷":
      if (operand === 0) {
        throw new Error("Division by zero");
      }
      return a / operand;

    default:
      throw new Error("Unknown operator");
  }
}

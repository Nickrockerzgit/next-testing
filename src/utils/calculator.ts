// File has logic errors but valid syntax for testing

export function add(a: number, b: number): string {
  // BUG: Wrong return type - returns string instead of number (TYPE_ERROR)
  return String(a + b);
}

export function subtract(a: number, b: number): number {
  // BUG: Logic error - should be a - b (LOGIC error)
  return b - a;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}

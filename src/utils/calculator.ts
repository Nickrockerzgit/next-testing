// BUG: Missing import (IMPORT error)
// Missing: import { format } from 'date-fns';

export function add(a: number, b: number) {
  // BUG: Wrong return type - returns string instead of number (TYPE_ERROR)
  return String(a + b);
}

export function subtract(a: number, b: number): number {
  // BUG: Logic error - should be a - b (LOGIC error)
  return b - a;
}

export function multiply(a, b) {
  // BUG: Missing type annotations (LINTING error)
  return a * b;
}

// BUG: Syntax error - missing closing brace (SYNTAX error)
export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Division by zero');
  
  return a / b;
}

// BUG: Unused function (LINTING error)
function unusedHelper() {
  console.log('This is never used');
}

export function formatDate(date: Date): string {
  // BUG: format is not imported (IMPORT error)
  return format(date, 'yyyy-MM-dd');
}

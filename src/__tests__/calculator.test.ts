import { add, subtract, multiply, divide } from '@/utils/calculator';

describe('Calculator', () => {
  test('add function', () => {
    // BUG: This will fail because add returns string, not number (TYPE_ERROR)
    expect(add(2, 3)).toBe(5);
  });
  
  test('subtract function', () => {
    // BUG: This will fail because subtract has wrong logic (LOGIC error)
    expect(subtract(5, 3)).toBe(2);
  });
  
  test('multiply function', () => {
    expect(multiply(4, 5)).toBe(20);
  });
  
  test('divide function', () => {
    expect(divide(10, 2)).toBe(5);
  });
  
  test('divide by zero throws error', () => {
    expect(() => divide(10, 0)).toThrow('Division by zero');
  });
});

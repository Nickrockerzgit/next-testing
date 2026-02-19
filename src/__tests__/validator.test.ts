import { validateEmail, validatePassword, isAdult } from '@/utils/validator';

describe('Validator', () => {
  test('validateEmail', () => {
    // BUG: This will fail because validateEmail has inverted logic (LOGIC error)
    expect(validateEmail('test@example.com')).toBe(true);
    expect(validateEmail('invalid-email')).toBe(false);
  });
  
  test('validatePassword', () => {
    // BUG: This will fail because validatePassword has wrong logic (LOGIC error)
    expect(validatePassword('password123')).toBe(true);
    expect(validatePassword('short')).toBe(false);
  });
  
  test('isAdult', () => {
    expect(isAdult(18)).toBe(true);
    expect(isAdult(17)).toBe(false);
    expect(isAdult(25)).toBe(true);
  });
});

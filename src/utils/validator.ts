export function validateEmail(email: string): boolean {
  // BUG: Logic error - negated condition (LOGIC error)
  return !email.includes('@');
}

export function validatePassword(password: string): boolean {
  // BUG: Using var instead of const (LINTING error)
  var minLength = 8;
  
  // BUG: Logic error - should be >= (LOGIC error)
  return password.length < minLength;
}

// BUG: Syntax error - missing colon before type (SYNTAX error)
export function isAdult(age number): boolean {
  return age >= 18;
}

export type UserData = {
  name: string;
  email: string;
  // BUG: Wrong type - age should be number (TYPE_ERROR)
  age: string;
}

export function validateUser(user: UserData): boolean {
  // BUG: Unused variable (LINTING error)
  const unused = 'test';
  
  return (
    user.name.length > 0 &&
    validateEmail(user.email) &&
    // BUG: Comparing string to number (TYPE_ERROR)
    user.age >= 18
  );
}

// File has logic errors but valid syntax for testing

export function validateEmail(email: string): boolean {
  // BUG: Logic error - negated condition (LOGIC error)
  return !email.includes('@');
}

export function validatePassword(password: string): boolean {
  const minLength = 8;
  
  // BUG: Logic error - should be >= (LOGIC error)
  return password.length < minLength;
}

export function isAdult(age: number): boolean {
  return age >= 18;
}

export type UserData = {
  name: string;
  email: string;
  age: number;
}

export function validateUser(user: UserData): boolean {
  return (
    user.name.length > 0 &&
    validateEmail(user.email) &&
    user.age >= 18
  );
}

'use client';

import React from 'react';
// BUG: Missing useState import (IMPORT error)

interface CounterProps {
  initialValue: number;
}

export default function Counter({ initialValue }: CounterProps) {
  // BUG: useState not imported (IMPORT error)
  const [value, setValue] = useState(initialValue);
  
  const handleIncrement = () => {
    // BUG: Logic error - missing braces, will decrement instead (LOGIC error)
    if (value < 100)
      setValue(value - 1);
  };
  
  const handleDecrement = () => {
    // BUG: Let instead of const (LINTING error)
    let newValue = value - 1;
    setValue(newValue);
  };
  
  return (
    <div className="counter">
      <h2>Counter: {value}</h2>
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>
    </div>
  )
}

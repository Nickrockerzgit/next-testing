'use client';

import React, { useState } from 'react';

interface CounterProps {
  initialValue: number;
}

export default function Counter({ initialValue }: CounterProps) {
  const [value, setValue] = useState(initialValue);
  
  const handleIncrement = () => {
    // BUG: Logic error - decrements instead of increments (LOGIC error)
    if (value < 100) {
      setValue(value - 1);
    }
  };
  
  const handleDecrement = () => {
    const newValue = value - 1;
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

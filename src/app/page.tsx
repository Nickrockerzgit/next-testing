// BUG: Missing import for useState (IMPORT error)
import React from 'react';

export default function Home() {
  // BUG: Using let instead of const (LINTING error)
  let title = 'Welcome to Test App';
  
  // BUG: useState is not imported (IMPORT error)
  const [count, setCount] = useState(0);
  
  // BUG: Incorrect logic - should be count < 10 (LOGIC error)
  const canIncrement = count > 10;
  
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold">{title}</h1>
      
      <div className="mt-8">
        <p>Count: {count}</p>
        <button 
          onClick={() => setCount(count + 1)}
          disabled={!canIncrement}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Increment
        </button>
      </div>
    </main>
  )
}

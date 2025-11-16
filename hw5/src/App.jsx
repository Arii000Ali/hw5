import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const plus = () =>{
    setCount((prev) =>{
      const newCount = prev + 5;
      if (newCount > 50) return prev;
      return newCount;
    });
  };
  const minus = () =>{
    setCount((prev) =>{
      const newCount = prev - 5;
      if (newCount < 0) return prev;
      return newCount;
    });
  };
   
  return (
    <div>
      <h1>{count}</h1>
      <div>
        <button onClick={plus}>plus</button>
        <button onClick={minus}>minus</button>
        </div>

      
    </div>
  )
}

export default App

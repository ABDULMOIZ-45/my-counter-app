import { useState } from "react";
import "./App.css";

function Counter() {
  let [count, setCount] = useState(0);
  function increament() {
    setCount(count + 1);
    // const updatedValue = number + 1;
    // setNumber(updatedValue);
  }

  function decreament() {
    if (count === 0) {
      return;
    }
    setCount(count - 1);
  }

  function resetCounter() {
    setCount(0);
  }

  function increamentby5() {
    setCount(count + 5);
  }

  function decreamentby5() {
    setCount((prev) => Math.max(0, prev - 5));
    // if (count - 5 < 0) {
    //   setCount(0);
    //   return;
    // }
    // setCount(count - 5);
  }

  return (
    <div className="counter-container">
      <h1 className="counter-header">Counter</h1>
      <div className="counter-display">{count}</div>
      <div className="btn-row">
        <button onClick={increament}>Increament</button>
        <button onClick={decreament}>Decreament</button>
      </div>

      <div className="btn-row">
        <button onClick={increamentby5}>Increament By 5</button>
        <button onClick={decreamentby5}>Decreament By 5</button>
      </div>

      <div className="reset-row">
        <button onClick={resetCounter}>Reset Counter</button>
      </div>
    </div>
  );
}

export default Counter;

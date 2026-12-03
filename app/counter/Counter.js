"use client";

import { useState } from "react";

export default function Counter(props) {
  const [count, setCount] = useState(0);

  function add() {
    let next = count + props.step;
    if (next > 10) {
      next = 0;
    }
    setCount(next);
  }
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={add} style={{ backgroundColor: props.color, padding: "12px 32px" }}>
        +{props.step}
      </button>
    </div>
  );
}
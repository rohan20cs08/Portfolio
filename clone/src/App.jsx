import React, { useState } from "react";
import CounterButton from "./practice";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Counte number: {count}</h2>
      <CounterButton increment={() => setCount(count + 1)} />
    </div>
  );
}

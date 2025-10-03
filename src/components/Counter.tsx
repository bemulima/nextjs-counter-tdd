import { useState } from "react";

export default function Counter({ initial = 0 }) {
  const [count, setCount] = useState(initial);

  const add = () => setCount((prev) => prev + 1);
  const remove = () => setCount((prev) => (prev === 0 ? 0 : prev - 1));
  const clear = () => setCount(0);

  return (
    <div>
      <div>{count}</div>
      <button onClick={add}>Add</button>
      <button onClick={remove}>Remove</button>
      <button onClick={clear}>Clear</button>
    </div>
  );
}

import { useState } from "react";

export default function Counter({ initial = 0 }) {
  const [count, setCount] = useState(initial);

  return (
    <div>
      <div>{count}</div>
      <button>Add</button>
      <button>Remove</button>
      <button>Clear</button>
    </div>
  );
}

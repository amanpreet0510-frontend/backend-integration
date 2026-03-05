// useOptimistic shows UI changes instantly before server response.
// It creates a temporary optimistic state on top of real state.
// After server confirms, the real state updates and syncs automatically.


"use client";
import { useOptimistic, startTransition, useState } from "react";

const OptimisticHook = () => {
  const [count, setCount] = useState(0);

  const [optimisticcount, addOptimisticCount] = useOptimistic(
    count,
    (state) => state + 1,
  );

  const handleOptimisticCount = () => {
    startTransition(() => {
      addOptimisticCount();
    });

    setTimeout(() => {
      setCount((prev) => prev + 1);
    }, 1000);
  };

  return (
    <>
    <div style={{display: 'flex', gap: '10px'}}>
      <p>Count: {optimisticcount}</p>
      <button onClick={() => handleOptimisticCount()}>+</button>
      </div>
    </>
  );
};

export default OptimisticHook;

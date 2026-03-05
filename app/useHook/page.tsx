// use() is used to read a Promise directly during rendering (mainly in Server Components).
// It pauses rendering until the Promise resolves.
// In Server Components, Suspense is not required; in Client Components, it must be wrapped in <Suspense>.

// "use client";
import React, { use } from "react";
import { Suspense } from "react";

export default function UseHook() {

  async function getData() {
    try {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      if (!res.ok) {
        throw new Error("failed to fetch");
      }
      return res.json();
    } catch (error) {
      console.log(error);
    }
  }

  const user = use(getData());
  console.log(user);

  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>     
        <div>
          {user.map((item: any) => (
            <div key={item.id}>{item.name}</div>
          ))}
        </div>
        </Suspense>
      
    </>
  );
}

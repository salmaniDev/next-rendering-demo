"use client";

import { useState } from "react";

export default function Dashboard() {
  const [number, setNumber] = useState(0);

  return (
    <>
      Dashboard page - time :{new Date().toLocaleString()}
      <button onClick={() => setNumber((prev) => prev + 1)}>{number}</button>
    </>
  );
}

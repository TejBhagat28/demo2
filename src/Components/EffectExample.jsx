import React, { useState, useEffect } from "react";

export default function EffectExample() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer); // cleanup
  }, []);

  return (
    <div>
      <h2>useEffect Example</h2>
      <p>Current Time: {time}</p>
    </div>
  );
}

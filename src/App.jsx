import React from "react";
import StateExample from "./Components/StateExample";
import EffectExample from "./Components/EffectExample";
import RefExample from "./Components/RefExample"; // fixed typo

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Hooks Examples</h1>
      <StateExample />
      <EffectExample />
      <RefExample />
    </div>
  );
}

export default App;

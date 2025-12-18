import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Matrixcalculator from "./Matrixcalculator";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Matrixcalculator />
    </>
  );
}

export default App;

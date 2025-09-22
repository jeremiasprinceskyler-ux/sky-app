import React, { useState } from "react";
import "./index.css"; // Make sure you have styles for light & dark
import { evaluate } from "mathjs";

export default function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [isResult, setIsResult] = useState(false); // <-- track if last action was "="
const [warning, setWarning] = useState(""); 
  const handleClick = (value) => {
    if (isResult) {
      // if last action was "=", start fresh
      setInput(value);
      setResult("");
      setIsResult(false);
    } else {
      setInput((prev) => prev + value);
    }
  };

  const handleClear = () => {
    setInput("");
    setResult("");
    setIsResult(false);
  };

  const handleBackspace = () => {
    if (!isResult) {
      setInput((prev) => prev.slice(0, -1));
    }
  };

const handleCalculate = () => {
  if (input.trim() === "") {
    setWarning("⚠️ Please input number first!");

    // ⏳ hide warning after 2 seconds
    setTimeout(() => {
      setWarning("");
    }, 2000);

    return;
  }

  try {
    setResult(evaluate(input).toString());
    setIsResult(true);
    setWarning(""); // clear warning if success
  } catch {
    setResult("Error");
    setIsResult(true);
    setWarning("");
  }
    
  };

  return (
    <div className={`calculator ${darkMode ? "dark" : "light"}`}>
      <button className="mode-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div className="display">
        <div className="input">{input || "0"}</div>
        <div className="result">{result}</div>
          {warning && <div className="warning">{warning}</div>}
      </div>




      <div className="buttons">
        
        <button onClick={handleClear}>AC</button>
        <button onClick={handleBackspace}>C</button>
        <button onClick={() => handleClick("/")} className="divide">/</button>
        <button onClick={() => handleClick("*")} className="times">*</button>

        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("-")} className="minus">-</button>

        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("+")} className="op">+</button>

        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button className="equals" onClick={handleCalculate}>=</button>

        <button onClick={() => handleClick("0")} className="zero">0</button>
        <button onClick={() => handleClick(".")}>.</button>
      </div>
    </div>
 


);


}


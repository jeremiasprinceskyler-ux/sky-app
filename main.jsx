import React, { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      setInput(eval(input).toString()); // ⚠️ eval only for demo, not for production
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-200">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-80">
        <h1 className="text-xl font-bold text-center mb-4">React Calculator</h1>

        {/* Display */}
        <input
          type="text"
          value={input}
          readOnly
          className="w-full p-3 mb-4 text-right text-lg border rounded-md bg-gray-100"
        />

        {/* Buttons Grid */}
        <div className="grid grid-cols-4 gap-2">
          {["7", "8", "9", "/",
            "4", "5", "6", "*",
            "1", "2", "3", "-",
            "0", ".", "=", "+"].map((btn) => (
            <button
              key={btn}
              onClick={() => (btn === "=" ? handleCalculate() : handleClick(btn))}
              className="p-3 text-lg bg-gray-300 rounded-lg hover:bg-gray-400"
            >
              {btn}
            </button>
          ))}

          {/* Clear Button */}
          <button
            onClick={handleClear}
            className="col-span-4 p-3 text-lg bg-red-400 text-white rounded-lg hover:bg-red-500"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

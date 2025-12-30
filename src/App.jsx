import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const appendValue = (value) => {
    setExpression((prev) => prev + value);
  };

  const clearDisplay = () => {
    setExpression("");
    setResult("");
  };

  const calculate = () => {
    // Requirement: Output "Error" if clicking = directly on empty input
    if (expression.trim() === "") {
      setResult("Error");
      return;
    }

    try {
      // eval() follows BODMAS/PEMDAS and handles 0/0 (NaN) and x/0 (Infinity)
      const evalResult = eval(expression);
      setResult(String(evalResult));
    } catch (err) {
      setResult("Error");
    }
  };

  return (
    <div className="calculator">
      {/* Requirement: Single input element */}
      <input type="text" value={expression} readOnly />

      {/* Requirement: Single div element for result */}
      <div id="result">{result}</div>

      <div className="buttons">
        <button onClick={() => appendValue("7")}>7</button>
        <button onClick={() => appendValue("8")}>8</button>
        <button onClick={() => appendValue("9")}>9</button>
        <button onClick={() => appendValue("/")}>/</button>

        <button onClick={() => appendValue("4")}>4</button>
        <button onClick={() => appendValue("5")}>5</button>
        <button onClick={() => appendValue("6")}>6</button>
        <button onClick={() => appendValue("*")}>*</button>

        <button onClick={() => appendValue("1")}>1</button>
        <button onClick={() => appendValue("2")}>2</button>
        <button onClick={() => appendValue("3")}>3</button>
        <button onClick={() => appendValue("-")}>-</button>

        <button onClick={clearDisplay}>C</button>
        <button onClick={() => appendValue("0")}>0</button>
        <button onClick={calculate}>=</button>
        <button onClick={() => appendValue("+")}>+</button>
      </div>
    </div>
  );
}

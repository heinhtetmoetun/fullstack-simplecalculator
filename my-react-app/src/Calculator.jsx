"use client"

import { useState } from "react"

function Calculator() {
  const [num1, setNum1] = useState("")
  const [num2, setNum2] = useState("")
  const [result, setResult] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const performOperation = async (operation) => {
    if (!num1 || !num2) {
      setError("Please enter both numbers")
      return
    }

    setLoading(true)
    setError("")
    setResult("")

    try {
      const response = await fetch(`/api/${operation}`, {

        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          num1: Number.parseFloat(num1),
          num2: Number.parseFloat(num2),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setResult(data.result)
      } else {
        setError(data.error || "An error occurred")
      }
    } catch (err) {
      setError("Failed to connect to server")
    } finally {
      setLoading(false)
    }
  }

  const clearAll = () => {
    setNum1("")
    setNum2("")
    setResult("")
    setError("")
  }

  return (
    <div className="calculator">
      <div className="input-section">
        <div className="input-group">
          <label htmlFor="num1">First Number:</label>
          <input
            id="num1"
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            placeholder="Enter first number"
          />
        </div>
        <div className="input-group">
          <label htmlFor="num2">Second Number:</label>
          <input
            id="num2"
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            placeholder="Enter second number"
          />
        </div>
      </div>

      <div className="operations">
        <button className="operation-btn add" onClick={() => performOperation("add")} disabled={loading}>
          Add (+)
        </button>
        <button className="operation-btn subtract" onClick={() => performOperation("subtract")} disabled={loading}>
          Subtract (-)
        </button>
        <button className="operation-btn multiply" onClick={() => performOperation("multiply")} disabled={loading}>
          Multiply (×)
        </button>
        <button className="operation-btn divide" onClick={() => performOperation("divide")} disabled={loading}>
          Divide (÷)
        </button>
      </div>

      <div className="result-section">
        {loading && <div className="loading">Calculating...</div>}
        {result !== "" && !loading && (
          <div className="result">
            <strong>Result: {result}</strong>
          </div>
        )}
        {error && (
          <div className="error">
            <strong>Error: {error}</strong>
          </div>
        )}
      </div>

      <button className="clear-btn" onClick={clearAll}>
        Clear All
      </button>
    </div>
  )
}

export default Calculator

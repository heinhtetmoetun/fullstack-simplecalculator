const http = require("http")
const url = require("url")

const server = http.createServer((req, res) => {
  const reqUrl = url.parse(req.url, true)

  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*")
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type")

  // Handle preflight requests
  if (req.method === "OPTIONS") {
    res.writeHead(204)
    res.end()
    return
  }

  const getRequestBody = (req) => {
    return new Promise((resolve, reject) => {
      let body = ""
      req.on("data", (chunk) => {
        body += chunk.toString()
      })
      req.on("end", () => {
        try {
          resolve(JSON.parse(body))
        } catch (error) {
          reject(error)
        }
      })
    })
  }

  const getNumbers = async (req, reqUrl) => {
    if (req.method === "POST") {
      try {
        const body = await getRequestBody(req)
        return { num1: body.num1, num2: body.num2 }
      } catch (error) {
        return null
      }
    } else {
      // Support GET with query params as fallback
      return { num1: reqUrl.query.num1, num2: reqUrl.query.num2 }
    }
  }

  const calculate = (num1, num2, operation) => {
    const n1 = Number.parseFloat(num1)
    const n2 = Number.parseFloat(num2)

    if (isNaN(n1) || isNaN(n2)) {
      throw new Error("Invalid numbers provided")
    }

    let expression
    switch (operation) {
      case "add":
        expression = `${n1}+${n2}`
        break
      case "subtract":
        expression = `${n1}-${n2}`
        break
      case "multiply":
        expression = `${n1}*${n2}`
        break
      case "divide":
        if (n2 === 0) {
          throw new Error("Divided by zero!")
        }
        expression = `${n1}/${n2}`
        break
      default:
        throw new Error("Invalid operation")
    }

    return eval(expression)
  }

  // Route handler
  const handleCalculation = async (req, res, reqUrl, operation) => {
    let numbers
    try {
      numbers = await getNumbers(req, reqUrl)

      if (!numbers || !numbers.num1 || !numbers.num2) {
        res.writeHead(400, { "Content-Type": "application/json" })
        res.end(JSON.stringify({ error: "Please provide num1 and num2" }))
        return
      }

      const result = calculate(numbers.num1, numbers.num2, operation)

      res.writeHead(200, { "Content-Type": "application/json" })
      res.end(
        JSON.stringify({
          opt: operation,
          num1: Number.parseFloat(numbers.num1),
          num2: Number.parseFloat(numbers.num2),
          result: result,
        }),
      )
    } catch (error) {
      res.writeHead(400, { "Content-Type": "application/json" })
      res.end(
        JSON.stringify({
          opt: operation,
          num1: Number.parseFloat(numbers?.num1 || 0),
          num2: Number.parseFloat(numbers?.num2 || 0),
          error: error.message,
        }),
      )
    }
  }

  if (reqUrl.pathname === "/" && req.method === "GET") {
    res.end("Calculator API Server - Use POST /api/add, /api/subtract, /api/multiply, /api/divide")
  } else if (reqUrl.pathname === "/api/add") {
    handleCalculation(req, res, reqUrl, "add")
  } else if (reqUrl.pathname === "/api/subtract") {
    handleCalculation(req, res, reqUrl, "subtract")
  } else if (reqUrl.pathname === "/api/multiply") {
    handleCalculation(req, res, reqUrl, "multiply")
  } else if (reqUrl.pathname === "/api/divide") {
    handleCalculation(req, res, reqUrl, "divide")
  } else {
    res.writeHead(404, { "Content-Type": "application/json" })
    res.end(JSON.stringify({ error: "Not Found" }))
  }
})

const PORT = process.env.PORT || 3000
server.listen(PORT, () => {
  console.log(`Calculator API Server running on port ${PORT}`)
})

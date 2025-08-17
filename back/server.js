// backend/server.js
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const calculate = (op, num1, num2) => {
  switch (op) {
    case 'add': return num1 + num2;
    case 'subtract': return num1 - num2;
    case 'multiply': return num1 * num2;
    case 'divide': return num2 !== 0 ? num1 / num2 : 'Error: Divide by zero';
    default: return 'Invalid operation';
  }
};

['add', 'subtract', 'multiply', 'divide'].forEach(op => {
  app.post(`/api/${op}`, (req, res) => {
    const { num1, num2 } = req.body;
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
      return res.status(400).json({ error: 'Inputs must be numbers' });
    }
    const result = calculate(op, num1, num2);
    res.json({ result });
  });
});

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
